import fs from "node:fs";
import path from "node:path";
import pending from "@/data/pending-chapters.json";
import { bookForChapter, classes, getSubject, MEDIUM_EN, MEDIUM_TA, type BookRef } from "./catalog";
import { bookUrl } from "./books";

const CONTENT = path.join(process.cwd(), "content");

export type Chapter = {
  cls: string;
  medium: string;
  subject: string;
  number: number;
  slug: string;
  label: string; // "அலகு 2"
  titleTa: string;
  titleEn: string;
  source: string; // the note's own line about volume and pages
  pdfPage: number | null;
  book: BookRef;
  pdfUrl: string | null; // official Tamil-medium PDF, opened at the chapter
  pending: boolean;
  body: string;
};

function parseFile(cls: string, medium: string, subject: string, file: string): Chapter {
  const text = fs.readFileSync(path.join(CONTENT, cls, medium, subject, file), "utf8");
  const lines = text.split("\n");
  const m = /^(\d+)-(.+)\.md$/.exec(file);
  if (!m) throw new Error(`Bad note file name: ${file}`);
  const number = Number(m[1]);
  const slug = m[2];

  const h1 = lines[0].replace(/^#\s*/, "").trim();
  const en = /^(.*?)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$/.exec(h1);
  const taFull = (en ? en[1] : h1).trim();
  const titleEn = en ? en[2].trim() : "";
  const unit = /^(அலகு|பாடம்|அத்தியாயம்)\s*(\d+)\s*:\s*(.+)$/.exec(taFull);
  const label = unit ? `${unit[1]} ${unit[2]}` : "செய்முறை";
  const titleTa = unit ? unit[3] : taFull;

  let i = 1;
  while (i < lines.length && lines[i].trim() === "") i++;
  let source = "";
  if (i < lines.length && !lines[i].startsWith("#")) {
    source = lines[i].trim();
    i++;
  }
  const page = /PDF.{0,70}?பக்கங்கள்\s*(\d+)/.exec(source);
  const pdfPage = page ? Number(page[1]) : null;

  const subj = getSubject(cls, subject);
  if (!subj) throw new Error(`Subject not in catalog: ${subject}`);
  const book = bookForChapter(subj, number);
  return {
    cls, medium, subject, number, slug, label, titleTa, titleEn, source, pdfPage, book,
    pdfUrl: bookUrl(cls, book.key, medium === "ta" ? MEDIUM_TA : MEDIUM_EN, pdfPage),
    pending: false,
    body: lines.slice(i).join("\n"),
  };
}

const cache = new Map<string, Chapter[]>();

/** All chapters of a subject in order, written ones and "coming soon" ones. */
export function getChapters(cls: string, subject: string, medium = "ta"): Chapter[] {
  const key = `${cls}/${medium}/${subject}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const dir = path.join(CONTENT, cls, medium, subject);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")) : [];
  const list = files.map((f) => parseFile(cls, medium, subject, f));
  const subj = getSubject(cls, subject)!;
  for (const p of pending) {
    if (p.cls !== cls || p.medium !== medium || p.subject !== subject) continue;
    if (list.some((c) => c.slug === p.slug || c.number === p.number)) continue; // note now exists
    const book = bookForChapter(subj, p.number);
    list.push({
      cls, medium, subject, number: p.number, slug: p.slug, label: p.label,
      titleTa: p.titleTa, titleEn: p.titleEn, source: "", pdfPage: p.pdfPage, book,
      pdfUrl: bookUrl(cls, book.key, medium === "ta" ? MEDIUM_TA : MEDIUM_EN, p.pdfPage),
      pending: true, body: "",
    });
  }
  list.sort((a, b) => a.number - b.number);
  cache.set(key, list);
  return list;
}

export function chapterHref(c: Chapter) {
  return `/${c.cls}/${c.subject}/${c.slug}/`;
}

export type SearchItem = {
  ta: string; en: string; label: string; subjectTa: string; subjectEn: string;
  cls: string; href: string; pending: boolean; hue: string;
};

export function searchIndex(): SearchItem[] {
  return classes.flatMap((c) =>
    c.subjects.flatMap((s) =>
      getChapters(c.id, s.id).map((ch) => ({
        ta: ch.titleTa, en: ch.titleEn, label: ch.label, subjectTa: s.ta, subjectEn: s.en,
        cls: c.id, href: ch.pending ? (ch.pdfUrl ?? `/${c.id}/${s.id}/`) : chapterHref(ch),
        pending: ch.pending, hue: s.hue,
      })),
    ),
  );
}
