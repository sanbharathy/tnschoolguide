import { Marked } from "marked";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Notes are plain Markdown. Anything that looks like raw HTML is a formula
// such as "v<u and t>0", so it is shown as text, never run as HTML.
const md = new Marked({ gfm: true, renderer: { html: ({ text }) => esc(text) } });

export const CHECK_WORD = "சரிபார்க்க";
const BLOCK_END = /^<\/(p|li|td|th|h[1-6]|blockquote)>/;

/** Turn "[சரிபார்க்க: ...]" markers into a styled "check the textbook" note. */
function renderChecks(html: string) {
  const open = "[" + CHECK_WORD;
  let out = "";
  let i = 0;
  let count = 0;
  for (;;) {
    const start = html.indexOf(open, i);
    if (start < 0) break;
    let depth = 0;
    let end = -1;
    for (let j = start; j < html.length; j++) {
      const ch = html[j];
      if (ch === "[") depth++;
      else if (ch === "]") {
        depth--;
        if (depth === 0) { end = j; break; }
      } else if (ch === "<" && BLOCK_END.test(html.slice(j, j + 14))) break;
    }
    if (end < 0) {
      out += html.slice(i, start + open.length);
      i = start + open.length;
      continue;
    }
    const inner = html.slice(start + open.length, end).replace(/^\s*:\s*/, "").trim();
    count++;
    out +=
      html.slice(i, start) +
      `<span class="check"><span class="check-label">பாடநூலில் சரிபார்க்கவும்</span>` +
      (inner ? ` <span class="check-text">${inner}</span>` : "") +
      `</span>`;
    i = end + 1;
  }
  return { html: out + html.slice(i), count };
}

// The combining vector arrow (U+20D7) is missing from most phone fonts and
// shows as an empty box, so the arrow is drawn with CSS instead.
function vectors(html: string) {
  return html.replace(/([A-Za-z\u0370-\u03FF])\u20D7/g, '<span class="vec">$1</span>');
}

// Answers to practice questions become tap-to-reveal buttons, so a student
// can try first. Without JavaScript they simply show as normal text.
function answers(html: string) {
  const btn = (body: string) =>
    `<button type="button" class="ans" aria-expanded="false"><span class="ans-label">விடை</span><span class="ans-body">${body.trim()}</span></button>`;
  return html
    .replace(/<strong>விடை:\s*([^<]{1,80})<\/strong>/g, (_m, b: string) => btn(b))
    .replace(/\(விடை:\s*([^()<]{1,140})\)/g, (_m, b: string) => btn(b));
}

export type Term = { ta: string; en: string; meaning: string };

/** Glossary table rows (Tamil | English | meaning) for the flashcard game. */
export function glossary(source: string): Term[] {
  const at = source.indexOf("## கலைச்சொற்கள்");
  if (at < 0) return [];
  const clean = (c: string) => c.replace(/\*\*|`/g, "").trim();
  return source
    .slice(at)
    .split("\n")
    .slice(1)
    .filter((l) => l.startsWith("|") && !/^\|\s*:?-{2,}/.test(l))
    .slice(1) // header row
    .map((l) => l.split("|").slice(1, -1).map(clean))
    .filter((c) => c.length >= 3 && c[0] && c[1])
    .map((c) => ({ ta: c[0], en: c[1], meaning: c.slice(2).join(" | ") }));
}

export type Section = { id: string; title: string };

export function renderNotes(source: string) {
  let html = md.parse(source, { async: false }) as string;
  const sections: Section[] = [];
  let n = 0;
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const id = `sec-${++n}`;
    sections.push({ id, title: inner.replace(/<[^>]+>/g, "") });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  html = html
    .replace(/<table>/g, '<div class="table-wrap" tabindex="0" role="region" aria-label="அட்டவணை (table)"><table>')
    .replace(/<\/table>/g, "</table></div>");
  const checks = renderChecks(answers(vectors(html)));
  return { html: checks.html, sections, checkCount: checks.count };
}

export function renderInline(source: string) {
  return renderChecks(md.parseInline(source, { async: false }) as string).html;
}
