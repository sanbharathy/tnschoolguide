#!/usr/bin/env node
// A small control room for the notes tool, in the browser.
//   node pipeline/ui.mjs            then open http://127.0.0.1:4180
// Runs only on this computer. It starts notes-tool.mjs for you and shows what it is doing.

import { execFile, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const WORK = path.join(HERE, ".work");
const DRAFTS = path.join(HERE, "drafts");
const PORT = Number(process.env.PORT || 4180);
const SETTINGS = path.join(WORK, "ui-settings.json");
const PICTURES = fs.mkdtempSync(path.join(os.tmpdir(), "notes-ui-"));
const safe = (s) => String(s).replace(/[^A-Za-z0-9._-]+/g, "_");

function settings() {
  try {
    return JSON.parse(fs.readFileSync(SETTINGS, "utf8"));
  } catch {
    return { bookFolder: path.join(ROOT, "..", "11th-Tamil-Medium-Textbooks") };
  }
}

function books() {
  const folder = settings().bookFolder;
  try {
    return fs.readdirSync(folder).filter((f) => f.toLowerCase().endsWith(".pdf")).sort();
  } catch {
    return [];
  }
}

function bookPath(name) {
  return books().includes(name) ? path.join(settings().bookFolder, name) : null;
}

// ---------- the one running job ----------

const job = { running: false, title: "", lines: [], started: 0, ended: 0, code: null, child: null };

function start(title, args) {
  if (job.running) return false;
  Object.assign(job, { running: true, title, lines: [], started: Date.now(), ended: 0, code: null });
  const child = spawn(process.execPath, [path.join(HERE, "notes-tool.mjs"), ...args], { cwd: ROOT });
  job.child = child;
  const take = (chunk) => {
    for (const line of String(chunk).split("\n")) if (line.trim()) job.lines.push(line);
    if (job.lines.length > 2000) job.lines.splice(0, job.lines.length - 2000);
  };
  child.stdout.on("data", take);
  child.stderr.on("data", take);
  child.on("close", (code) => Object.assign(job, { running: false, ended: Date.now(), code, child: null }));
  return true;
}

// ---------- what is on disk ----------

let priceCache = { at: 0, data: null };
async function prices() {
  if (priceCache.data && Date.now() - priceCache.at < 3600e3) return priceCache.data;
  try {
    const res = await fetch("https://openrouter.ai/api/v1/models", { signal: AbortSignal.timeout(20000) });
    const map = {};
    for (const m of (await res.json()).data) {
      map[m.id] = {
        inPerM: Number(m.pricing?.prompt || 0) * 1e6,
        outPerM: Number(m.pricing?.completion || 0) * 1e6,
        vision: (m.architecture?.input_modalities || []).includes("image"),
      };
    }
    priceCache = { at: Date.now(), data: map };
  } catch {
    priceCache = { at: Date.now() - 3540e3, data: priceCache.data || {} };
  }
  return priceCache.data;
}

function readings() {
  // { "<pdf>": { "<page>": ["model", ...] } }
  const out = {};
  const base = path.join(WORK, "text");
  if (!fs.existsSync(base)) return out;
  for (const pdf of fs.readdirSync(base)) {
    for (const model of fs.readdirSync(path.join(base, pdf))) {
      const folder = path.join(base, pdf, model);
      if (!fs.statSync(folder).isDirectory()) continue;
      for (const f of fs.readdirSync(folder)) {
        const page = f.match(/^p(\d+)\.txt$/)?.[1];
        if (!page) continue;
        ((out[pdf] ??= {})[page] ??= []).push(model);
      }
    }
  }
  return out;
}

function drafts() {
  const out = [];
  const walk = (folder) => {
    if (!fs.existsSync(folder)) return;
    for (const f of fs.readdirSync(folder)) {
      const full = path.join(folder, f);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (f.endsWith(".md") && !f.endsWith(".review.md")) {
        const review = full.replace(/\.md$/, ".review.md");
        const reviewText = fs.existsSync(review) ? fs.readFileSync(review, "utf8") : "";
        out.push({
          file: path.relative(DRAFTS, full),
          lines: fs.readFileSync(full, "utf8").split("\n").length,
          cost: reviewText.match(/^Cost: (\S+)/m)?.[1] || "",
          mismatches: reviewText.match(/Mismatches found by the checker: (\d+)/)?.[1] || "",
          when: fs.statSync(full).mtimeMs,
        });
      }
    }
  };
  walk(DRAFTS);
  return out.sort((a, b) => b.when - a.when);
}

// ---------- web ----------

function send(res, code, body, type = "application/json") {
  res.writeHead(code, { "Content-Type": type + "; charset=utf-8", "Cache-Control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function body(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => {
      try {
        resolve(JSON.parse(data || "{}"));
      } catch {
        resolve({});
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const q = url.searchParams;

  // Only this computer's own page may start or stop jobs.
  if (req.method === "POST") {
    const origin = req.headers.origin || "";
    if (![`http://127.0.0.1:${PORT}`, `http://localhost:${PORT}`].includes(origin)) return send(res, 403, { error: "not allowed" });
  }

  if (url.pathname === "/") return send(res, 200, fs.readFileSync(path.join(HERE, "ui.html")), "text/html");

  if (url.pathname === "/api/state") {
    const models = JSON.parse(fs.readFileSync(path.join(HERE, "models.json"), "utf8"));
    const keyFile = path.join(ROOT, ".env.local");
    return send(res, 200, {
      job: { running: job.running, title: job.title, lines: job.lines.slice(-400), started: job.started, ended: job.ended, code: job.code },
      models,
      prices: await prices(),
      books: books(),
      bookFolder: settings().bookFolder,
      readings: readings(),
      drafts: drafts(),
      batch: (() => {
        try {
          return JSON.parse(fs.readFileSync(path.join(HERE, "batch.json"), "utf8")).chapters || [];
        } catch {
          return [];
        }
      })(),
      hasKey: !!process.env.OPENROUTER_API_KEY || (fs.existsSync(keyFile) && /^\s*OPENROUTER_API_KEY\s*=\s*\S+/m.test(fs.readFileSync(keyFile, "utf8"))),
    });
  }

  if (url.pathname === "/api/text") {
    const file = path.join(WORK, "text", safe(q.get("pdf")), safe(q.get("model")), `p${Number(q.get("page"))}.txt`);
    return fs.existsSync(file) ? send(res, 200, fs.readFileSync(file), "text/plain") : send(res, 404, "not found", "text/plain");
  }

  if (url.pathname === "/api/page.jpg") {
    const pdf = bookPath(q.get("pdf"));
    const page = Number(q.get("page"));
    if (!pdf || !(page >= 1)) return send(res, 404, "not found", "text/plain");
    const folder = path.join(PICTURES, safe(q.get("pdf")));
    const file = path.join(folder, `p${page}.jpg`);
    const done = () => (fs.existsSync(file) ? send(res, 200, fs.readFileSync(file), "image/jpeg") : send(res, 404, "not found", "text/plain"));
    if (fs.existsSync(file)) return done();
    fs.mkdirSync(folder, { recursive: true });
    return execFile("swift", [path.join(HERE, "render.swift"), pdf, String(page), String(page), folder], done);
  }

  if (url.pathname === "/api/draft") {
    const file = path.resolve(DRAFTS, q.get("file") || "");
    if (!file.startsWith(DRAFTS + path.sep) || !fs.existsSync(file)) return send(res, 404, { error: "not found" });
    const review = file.replace(/\.md$/, ".review.md");
    return send(res, 200, { notes: fs.readFileSync(file, "utf8"), review: fs.existsSync(review) ? fs.readFileSync(review, "utf8") : "" });
  }

  if (req.method === "POST" && url.pathname === "/api/stop") {
    job.child?.kill();
    return send(res, 200, { ok: true });
  }

  if (req.method === "POST" && url.pathname === "/api/folder") {
    const b = await body(req);
    if (!b.folder || !fs.existsSync(b.folder)) return send(res, 400, { error: "folder not found" });
    fs.mkdirSync(WORK, { recursive: true });
    fs.writeFileSync(SETTINGS, JSON.stringify({ bookFolder: b.folder }));
    return send(res, 200, { ok: true });
  }

  if (req.method === "POST" && url.pathname === "/api/run") {
    const b = await body(req);
    const pdf = b.type === "batch" ? "-" : bookPath(b.pdf);
    if (!pdf) return send(res, 400, { error: "choose a textbook" });
    const limit = String(Math.min(Math.max(Number(b.maxUsd) || 1, 0.05), 20));
    let args;
    let title;
    if (b.type === "compare") {
      const pages = String(b.pages || "").split(/[\s,]+/).map(Number).filter((n) => n >= 1).slice(0, 6);
      if (!pages.length) return send(res, 400, { error: "give page numbers" });
      args = ["compare", "--pdf", pdf, "--pages", pages.join(","), "--max-usd", limit];
      title = `Compare readers on pages ${pages.join(", ")} of ${b.pdf}`;
    } else if (b.type === "chapter") {
      const need = ["from", "to", "cls", "medium", "subject", "number", "slug"];
      for (const n of need) if (!String(b[n] || "").trim()) return send(res, 400, { error: "fill in every box" });
      args = [
        "chapter", "--pdf", pdf, "--from", String(Number(b.from)), "--to", String(Number(b.to)),
        "--class", safe(b.cls), "--medium", safe(b.medium), "--subject", safe(b.subject),
        "--number", String(Number(b.number)), "--slug", safe(b.slug), "--max-usd", limit,
      ];
      if (b.dryRun) args.push("--dry-run");
      title = `${b.dryRun ? "Cost guess" : "Chapter"}: ${b.subject} ${b.number} (${b.slug}), pages ${b.from} to ${b.to}`;
    } else if (b.type === "batch") {
      args = ["batch", "--together", String(Math.min(Math.max(Number(b.together) || 3, 1), 6)), "--max-usd", limit];
      title = "Batch: every chapter in pipeline/batch.json";
    } else return send(res, 400, { error: "unknown job" });
    return start(title, args) ? send(res, 200, { ok: true }) : send(res, 409, { error: "a job is already running" });
  }

  send(res, 404, { error: "not found" });
});

server.listen(PORT, "127.0.0.1", () => console.log(`Notes control room: http://127.0.0.1:${PORT}`));
process.on("exit", () => fs.rmSync(PICTURES, { recursive: true, force: true }));
process.on("SIGINT", () => process.exit(0));
process.on("SIGTERM", () => process.exit(0));
