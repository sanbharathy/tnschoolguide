#!/usr/bin/env node
// Makes draft chapter notes from a textbook PDF with low-cost models on OpenRouter.
//
// Three jobs, three models (named in pipeline/models.json):
//   reader  : looks at each page picture and types out what the page says
//   writer  : turns that text into notes in the site's format
//   checker : compares the notes with the page text and lists what does not match
//
// Drafts land in pipeline/drafts/, never in content/. A person reads the draft and
// the review list, then moves the file into content/ by hand.
//
// The key is read from OPENROUTER_API_KEY, or from a line in .env.local:
//   OPENROUTER_API_KEY=...
//
// Commands (run from the project folder):
//   node pipeline/notes-tool.mjs models
//   node pipeline/notes-tool.mjs compare --pdf <file> --pages 23,24,60
//   node pipeline/notes-tool.mjs chapter --pdf <file> --from 50 --to 113 --class 11 \
//        --medium ta --subject physics --number 2 --slug kinematics [--max-usd 2] [--dry-run]

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const WORK = path.join(HERE, ".work");
const DRAFTS = path.join(HERE, "drafts");
const API = "https://openrouter.ai/api/v1";
const models = JSON.parse(fs.readFileSync(path.join(HERE, "models.json"), "utf8"));

// ---------- small helpers ----------

function parseArgs(list) {
  const out = { _: [] };
  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    if (!a.startsWith("--")) out._.push(a);
    else if (i + 1 < list.length && !list[i + 1].startsWith("--")) out[a.slice(2)] = list[++i];
    else out[a.slice(2)] = true;
  }
  return out;
}

function fail(message) {
  console.error("Stopped: " + message);
  process.exit(1);
}

function apiKey() {
  if (process.env.OPENROUTER_API_KEY) return process.env.OPENROUTER_API_KEY;
  for (const name of [".env.local", ".env"]) {
    const file = path.join(ROOT, name);
    if (!fs.existsSync(file)) continue;
    const hit = fs.readFileSync(file, "utf8").match(/^\s*OPENROUTER_API_KEY\s*=\s*["']?([^"'\s]+)/m);
    if (hit) return hit[1];
  }
  fail("no OpenRouter key. Put a line OPENROUTER_API_KEY=... in the file .env.local in the project folder.");
}

const safe = (s) => s.replace(/[^A-Za-z0-9._-]+/g, "_");
const usd = (n) => "$" + n.toFixed(n < 1 ? 4 : 2);

async function pool(items, size, work) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        try {
          results[i] = await work(items[i], i);
        } catch (e) {
          next = items.length;
          throw e;
        }
      }
    }),
  );
  return results;
}

// ---------- OpenRouter ----------

let priceList = null;
async function prices() {
  if (priceList) return priceList;
  const res = await fetch(API + "/models");
  if (!res.ok) fail("could not fetch the OpenRouter model list (" + res.status + ")");
  priceList = new Map();
  for (const m of (await res.json()).data) {
    priceList.set(m.id, {
      inPerM: Number(m.pricing?.prompt || 0) * 1e6,
      outPerM: Number(m.pricing?.completion || 0) * 1e6,
      vision: (m.architecture?.input_modalities || []).includes("image"),
      context: m.context_length,
    });
  }
  return priceList;
}

const spend = { total: 0, byModel: {}, limit: Infinity };

async function ask(model, messages, { maxTokens = 8000, json = false, thinking = "", tries = 3 } = {}) {
  if (spend.total >= spend.limit) fail(`spending limit ${usd(spend.limit)} reached (spent ${usd(spend.total)}).`);
  const body = { model, messages, max_tokens: maxTokens, temperature: 0.1, usage: { include: true } };
  if (json) body.response_format = { type: "json_object" };
  // Typing out a page needs little thinking; without this some models think the whole allowance away.
  if (thinking) body.reasoning = { effort: thinking };
  let lastError = "";
  for (let attempt = 0; attempt < tries; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
    let res;
    try {
      res = await fetch(API + "/chat/completions", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey(), "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(150000),
      });
    } catch (e) {
      lastError = String(e);
      continue;
    }
    if (res.status === 401 || res.status === 402 || res.status === 403) {
      fail(`OpenRouter refused the request (${res.status}): ${(await res.text()).slice(0, 200)}`);
    }
    if (!res.ok) {
      lastError = res.status + " " + (await res.text()).slice(0, 200);
      continue;
    }
    const data = await res.json();
    const choice = data.choices?.[0];
    const text = choice?.message?.content;
    if (!text) {
      // Ran out of room before answering: give it more room on the next try.
      if (choice?.finish_reason === "length") body.max_tokens = Math.min(body.max_tokens * 2, 32000);
      lastError = `empty answer (finish: ${choice?.finish_reason}, error: ${JSON.stringify(data.error || choice?.error || null)})`;
      continue;
    }
    let cost = Number(data.usage?.cost);
    if (!Number.isFinite(cost)) {
      const p = (await prices()).get(model) || { inPerM: 0, outPerM: 0 };
      cost = ((data.usage?.prompt_tokens || 0) * p.inPerM + (data.usage?.completion_tokens || 0) * p.outPerM) / 1e6;
    }
    spend.total += cost;
    spend.byModel[model] = (spend.byModel[model] || 0) + cost;
    return { text: typeof text === "string" ? text : JSON.stringify(text), cut: choice.finish_reason === "length", cost };
  }
  throw new Error(`model ${model} kept failing: ${lastError}`);
}

// ---------- pages ----------

function renderPages(pdf, from, to, folder) {
  fs.mkdirSync(folder, { recursive: true });
  execFileSync("swift", [path.join(HERE, "render.swift"), pdf, String(from), String(to), folder], { stdio: "inherit" });
}

function pageCount(pdf) {
  return Number(execFileSync("swift", [path.join(HERE, "render.swift"), pdf, "count"]).toString().trim());
}

const READ_PROMPT = `This picture is one page of a Tamil Nadu State Board school textbook.
Type out everything the page says, exactly, in reading order.
- Tamil stays Tamil, in correct Unicode. English stays English. Do not translate and do not summarise.
- Keep headings and their numbers (1.1, 1.2 ...) on their own lines.
- Equations: plain text or simple LaTeX-style that reads well as raw text.
- Tables: Markdown tables.
- Every figure, without exception: one or two lines in Tamil inside [படம்: ...] saying what it shows and its labels.
- Leave out the running page header and footer (page number, unit name at the foot of the page).
- Use only Tamil and English letters; no other script.
- A word you cannot read: write [தெளிவில்லை]. Never guess a number, name or formula.
Output only the page text.`;

const fallbackPages = [];

async function readPage(model, pdf, page, imageFolder) {
  const cacheFile = path.join(WORK, "text", safe(path.basename(pdf)), safe(model), `p${page}.txt`);
  if (fs.existsSync(cacheFile)) return fs.readFileSync(cacheFile, "utf8");
  const image = fs.readFileSync(path.join(imageFolder, `p${page}.jpg`)).toString("base64");
  const messages = [
    {
      role: "user",
      content: [
        { type: "text", text: READ_PROMPT },
        { type: "image_url", image_url: { url: "data:image/jpeg;base64," + image } },
      ],
    },
  ];
  let answer;
  let used = model;
  try {
    answer = await ask(model, messages, { maxTokens: 8000, thinking: "low", tries: 2 });
  } catch (e) {
    // Some pages make a model think in circles and return nothing. Hand that page to the stand-in reader.
    const standIn = models.readerFallback;
    if (!standIn || standIn === model) throw e;
    used = standIn;
    answer = await ask(standIn, messages, { maxTokens: 8000, tries: 2 });
    fallbackPages.push(page);
  }
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  fs.writeFileSync(cacheFile, answer.text);
  console.log(`  read page ${page} with ${used}  (spent so far ${usd(spend.total)})`);
  return answer.text;
}

// ---------- prompts for writing and checking ----------

const STYLE = `You write revision notes for Tamil Nadu State Board students, from the textbook text given to you.
Rules:
- Language: Tamil, in the textbook's own terms, with the English term in brackets at first use, like "உந்தம் (Momentum)".
- Use ONLY what the textbook text says. Do not add facts from memory. Do not change any number, unit, name or formula.
- Write in your own words; do not copy long passages. Definitions, laws and formulas may be stated as the book states them.
- Formulas in plain text or simple LaTeX-style that reads well as raw text.
- If the text is unclear or says [தெளிவில்லை], write what is certain and mark the gap as [சரிபார்க்க: what is unsure]. Never guess.
- Output Markdown only, with no remarks before or after.`;

const BODY_TASK = `Write the notes body for the textbook pages below (this is one part of a chapter).
Follow the textbook's own section numbers and headings as ### headings (### 1.1 ..., ### 1.2 ...).
Under each: every definition, law, classification, property, process and mechanism; every formula with the meaning
and unit of each symbol; derivations as numbered steps; important tables as Markdown tables; each important figure
described in words; named scientists, dates, constants and values the book gives; comparisons as tables.
Leave out worked examples and the end-of-chapter exercise: those are handled separately.
Do not write a chapter title and do not use ## headings.`;

const REST_TASK = `Below are (A) the notes body already written for this chapter and (B) the full textbook text of the chapter.
Write the remaining parts, in exactly this order and with exactly these headings:

TITLE: <Tamil chapter title> | <English chapter title>

## கற்றல் நோக்கங்கள்
4 to 8 bullets on what the chapter covers.

## தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்
3 to 8 representative worked examples from the textbook, worked in full. End each with a line **விடை: ...**

## பயிற்சி வினாக்கள்
Representative multiple-choice questions from the book's exercise, each followed by **விடை: ...** only if the book
gives the answer; then the short-answer and long-answer questions listed.

## நினைவில் கொள்க
Key points, formula sheet, common mistakes.

## கலைச்சொற்கள்
A Markdown table with exactly three columns: | தமிழ்ச் சொல் | English | பொருள் | for the chapter's important terms.

The TITLE line comes first, on one line, then the sections.`;

const CHECK_TASK = `You are checking study notes against the textbook text they were made from.
List every place where the notes disagree with the textbook: a wrong or changed number, unit, formula, name, date,
definition or classification, or a statement the textbook text does not support. Ignore wording and style.
Answer as JSON: {"problems":[{"notes":"<short quote from the notes>","textbook":"<what the textbook says>","why":"<one line>"}]}
If everything matches, answer {"problems":[]}.`;

// ---------- commands ----------

async function cmdModels() {
  const list = await prices();
  console.log("Jobs and models (pipeline/models.json). Prices in US dollars per million tokens.\n");
  for (const job of ["reader", "writer", "checker"]) {
    const p = list.get(models[job]);
    console.log(
      `${job.padEnd(8)} ${models[job].padEnd(34)} ` +
        (p ? `in ${usd(p.inPerM)}  out ${usd(p.outPerM)}  ${p.vision ? "sees pictures" : "TEXT ONLY"}` : "NOT FOUND on OpenRouter"),
    );
    if (job === "reader" && p && !p.vision) console.log("         ^ the reader must be a model that sees pictures");
  }
  console.log("\nReader candidates for `compare`:");
  for (const id of models.readerCandidates) {
    const p = list.get(id);
    console.log("  " + id.padEnd(34) + (p ? `in ${usd(p.inPerM)}  out ${usd(p.outPerM)}${p.vision ? "" : "  TEXT ONLY"}` : "NOT FOUND"));
  }
}

async function cmdCompare(a) {
  if (!a.pdf || !a.pages) fail("compare needs --pdf <file> --pages 23,24,60");
  const pages = String(a.pages).split(",").map(Number).filter(Boolean);
  const list = await prices();
  const candidates = models.readerCandidates.filter((id) => list.get(id)?.vision);
  const imageFolder = path.join(WORK, "images", safe(path.basename(a.pdf)));
  for (const p of pages) renderPages(a.pdf, p, p, imageFolder);
  const outFolder = path.join(WORK, "compare");
  fs.mkdirSync(outFolder, { recursive: true });
  spend.limit = Number(a["max-usd"] || 1);
  for (const model of candidates) {
    const before = spend.total;
    let texts;
    try {
      texts = await pool(pages, 3, (p) => readPage(model, a.pdf, p, imageFolder));
    } catch (e) {
      console.log(`${model.padEnd(34)} FAILED, skipped: ${String(e.message).slice(0, 160)}`);
      continue;
    }
    const file = path.join(outFolder, safe(model) + ".md");
    fs.writeFileSync(file, pages.map((p, i) => `# page ${p}\n\n${texts[i]}\n`).join("\n"));
    console.log(`${model.padEnd(34)} ${usd(spend.total - before)} for ${pages.length} page(s)  ->  ${path.relative(ROOT, file)}`);
  }
  fs.rmSync(imageFolder, { recursive: true, force: true });
  console.log(`\nTotal ${usd(spend.total)}. Open the files side by side with the textbook page and judge the Tamil.`);
}

async function cmdChapter(a) {
  for (const need of ["pdf", "from", "to", "class", "medium", "subject", "number", "slug"]) {
    if (!a[need]) fail(`chapter needs --${need}`);
  }
  const from = Number(a.from);
  const to = Number(a.to);
  if (!(from >= 1 && to >= from)) fail("--from and --to must be PDF page numbers, from <= to");
  if (!fs.existsSync(a.pdf)) fail("PDF not found: " + a.pdf);
  const total = pageCount(a.pdf);
  if (to > total) fail(`the PDF has ${total} pages; --to is ${to}`);
  const list = await prices();
  for (const job of ["reader", "writer", "checker"]) {
    if (!list.get(models[job])) fail(`${job} model "${models[job]}" is not on OpenRouter. Fix pipeline/models.json.`);
  }
  if (!list.get(models.reader).vision) fail("the reader model cannot see pictures. Fix pipeline/models.json.");

  const pages = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const price = (job, tokensIn, tokensOut) =>
    (tokensIn * list.get(models[job]).inPerM + tokensOut * list.get(models[job]).outPerM) / 1e6;
  // Rough guess only: a page picture ~2,000 tokens in, ~1,500 out; notes ~0.6x the page text.
  const guess =
    price("reader", pages.length * 2000, pages.length * 1500) +
    price("writer", pages.length * 1500 * 2.2, pages.length * 900 + 9000) +
    price("checker", pages.length * 2500, pages.length * 150);
  console.log(`${pages.length} pages. Rough cost guess: ${usd(guess)} (a guess, the real figure is printed at the end).`);
  if (a["dry-run"]) return console.log("Dry run: nothing sent, nothing spent.");
  spend.limit = Number(a["max-usd"] || 2);

  // 1. read
  const imageFolder = path.join(WORK, "images", safe(path.basename(a.pdf)));
  console.log("Reading pages with " + models.reader + " ...");
  renderPages(a.pdf, from, to, imageFolder);
  const texts = await pool(pages, 4, (p) => readPage(models.reader, a.pdf, p, imageFolder));
  fs.rmSync(imageFolder, { recursive: true, force: true });
  const marked = pages.map((p, i) => `[[PDF page ${p}]]\n${texts[i]}`);
  const unclear = texts.join("\n").split("[தெளிவில்லை]").length - 1;

  // 2. write the body, a few pages at a time
  console.log("Writing notes with " + models.writer + " ...");
  const groups = [];
  for (let i = 0; i < marked.length; i += 10) groups.push(marked.slice(i, i + 10).join("\n\n"));
  const bodies = [];
  const cutParts = [];
  for (let i = 0; i < groups.length; i++) {
    const tail = bodies.length ? "\n\nThe previous part ended like this (continue from it, do not repeat it):\n" + bodies.at(-1).slice(-600) : "";
    const part = await ask(
      models.writer,
      [
        { role: "system", content: STYLE },
        { role: "user", content: `${BODY_TASK}${tail}\n\nTEXTBOOK PAGES:\n${groups[i]}` },
      ],
      { maxTokens: 16000 },
    );
    if (part.cut) cutParts.push(i + 1);
    bodies.push(part.text.trim());
    console.log(`  wrote part ${i + 1} of ${groups.length}  (spent so far ${usd(spend.total)})`);
  }
  const body = bodies.join("\n\n");
  const rest = await ask(
    models.writer,
    [
      { role: "system", content: STYLE },
      { role: "user", content: `${REST_TASK}\n\n(A) NOTES BODY:\n${body}\n\n(B) TEXTBOOK TEXT:\n${marked.join("\n\n")}` },
    ],
    { maxTokens: 16000 },
  );
  if (rest.cut) cutParts.push("closing sections");
  const titleLine = rest.text.match(/^TITLE:\s*(.+?)\s*\|\s*(.+)$/m);
  const titleTa = titleLine ? titleLine[1].trim() : "[சரிபார்க்க: பாடத் தலைப்பு]";
  const titleEn = titleLine ? titleLine[2].trim() : String(a.slug);
  const sections = rest.text.replace(/^TITLE:.*$/m, "").trim();
  const goalsEnd = sections.indexOf("## தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்");
  const goals = goalsEnd > 0 ? sections.slice(0, goalsEnd).trim() : "";
  const closing = goalsEnd > 0 ? sections.slice(goalsEnd).trim() : sections;
  const source = a.book ? `${a.book}; ` : "";
  const notes =
    `# அலகு ${Number(a.number)}: ${titleTa} (${titleEn})\n\n` +
    `${source}PDF பக்கங்கள் ${from} முதல் ${to} வரை.\n\n` +
    `${goals}\n\n## பாடப்பொருள்\n\n${body}\n\n${closing}\n`;

  // 3. check
  console.log("Checking with " + models.checker + " ...");
  const problems = [];
  for (let i = 0; i < groups.length; i++) {
    const answer = await ask(
      models.checker,
      [
        { role: "system", content: CHECK_TASK },
        { role: "user", content: `TEXTBOOK TEXT:\n${groups[i]}\n\nNOTES:\n${bodies[i]}` },
      ],
      { maxTokens: 4000, json: true },
    );
    console.log(`  checked part ${i + 1} of ${groups.length}  (spent so far ${usd(spend.total)})`);
    try {
      const found = JSON.parse(answer.text.replace(/^```(?:json)?|```$/gm, "")).problems || [];
      for (const f of found) problems.push({ part: i + 1, ...f });
    } catch {
      problems.push({ part: i + 1, notes: "", textbook: "", why: "checker answer could not be read; check this part by hand" });
    }
  }

  // 4. save
  const folder = path.join(DRAFTS, String(a.class), String(a.medium), String(a.subject));
  fs.mkdirSync(folder, { recursive: true });
  const name = `${String(a.number).padStart(2, "0")}-${a.slug}`;
  fs.writeFileSync(path.join(folder, name + ".md"), notes);
  const review =
    `# Review list: ${name}\n\n` +
    `Models: reader ${models.reader}, writer ${models.writer}, checker ${models.checker}\n` +
    `Pages ${from} to ${to} of ${path.basename(a.pdf)}\n` +
    `Cost: ${usd(spend.total)} (${Object.entries(spend.byModel).map(([m, c]) => `${m} ${usd(c)}`).join(", ")})\n\n` +
    `- Places the reader could not read: ${unclear}\n` +
    `- Pages read by the stand-in reader (${models.readerFallback || "none"}): ${fallbackPages.length ? fallbackPages.sort((x, y) => x - y).join(", ") : "none"}\n` +
    `- [சரிபார்க்க] marks in the notes: ${notes.split("[சரிபார்க்க").length - 1}\n` +
    `- Parts cut short by the model's length limit: ${cutParts.length ? cutParts.join(", ") : "none"}\n` +
    `- Mismatches found by the checker: ${problems.length}\n\n` +
    problems.map((p, i) => `${i + 1}. (part ${p.part}) notes: "${p.notes}"\n   textbook: "${p.textbook}"\n   why: ${p.why}`).join("\n") +
    `\n\nA person must read the draft against the textbook before it goes into content/.\n`;
  fs.writeFileSync(path.join(folder, name + ".review.md"), review);
  console.log(`\nDraft:  ${path.relative(ROOT, path.join(folder, name + ".md"))}`);
  console.log(`Review: ${path.relative(ROOT, path.join(folder, name + ".review.md"))}`);
  console.log(`Spent ${usd(spend.total)}. Checker found ${problems.length} mismatch(es); ${unclear} unreadable spot(s).`);
}

const args = parseArgs(process.argv.slice(2));
const command = args._[0];
process.on("uncaughtException", (e) => fail(e.message));
if (command === "models") await cmdModels();
else if (command === "compare") await cmdCompare(args);
else if (command === "chapter") await cmdChapter(args).catch((e) => fail(e.message));
else {
  console.log("Commands: models | compare --pdf <file> --pages 23,24 | chapter --pdf <file> --from N --to N --class 11 --medium ta --subject physics --number 2 --slug kinematics [--book \"...\"] [--max-usd 2] [--dry-run]");
}
