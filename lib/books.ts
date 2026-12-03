import raw from "@/data/tn-books.json";
import { classes, getClass, MEDIUM_EN, MEDIUM_TA } from "./catalog";

type RawBook = { subject: string; file_name: string; book_path: string; medium_name: string };
type RawClass = Record<string, Record<string, Record<string, RawBook>>>;

const result = (raw as unknown as { result: Record<string, RawClass> }).result;

// The official list has two English-medium entries that point at the wrong
// file (checked 2026-12-03). These are the correct files on the same official
// server. Remove an entry once the official list is fixed.
const LINK_FIXES: Record<string, string> = {
  "11|Chemistry (Vol I)|19":
    "https://d21mc000xink7q.cloudfront.net/scert/textbook/syllabuspdf/11th_Chemistry_Vol-1_English Medium_Text.pdf",
  "11|Business Mathematics and Statistics|19":
    "https://d21mc000xink7q.cloudfront.net/scert/textbook/syllabuspdf/11th_Bussiness Maths_EM_Text.pdf",
};

export type BookLink = { medium: string; mediumName: string; url: string };
export type BookEntry = { key: string; links: BookLink[] };

function entries(cls: string): BookEntry[] {
  const c = getClass(cls);
  if (!c) return [];
  const data = result[c.booksKey] ?? {};
  return Object.entries(data).map(([name, terms]) => {
    const key = name.trim();
    const links: BookLink[] = [];
    for (const mediums of Object.values(terms)) {
      for (const [medium, b] of Object.entries(mediums)) {
        const url = LINK_FIXES[`${cls}|${key}|${medium}`] ?? b.book_path;
        links.push({ medium, mediumName: b.medium_name, url: encodeURI(url) });
      }
    }
    return { key, links };
  });
}

export function bookUrl(cls: string, key: string, medium: string, page?: number | null) {
  const e = entries(cls).find((x) => x.key === key);
  const l = e?.links.find((x) => x.medium === medium);
  if (!l) return null;
  return page ? `${l.url}#page=${page}` : l.url;
}

/** Every book of the class that does not have notes on this site yet. */
export function otherBooks(cls: string) {
  const c = classes.find((x) => x.id === cls);
  const core = new Set(c?.subjects.flatMap((s) => s.books.map((b) => b.key)) ?? []);
  const main: BookEntry[] = [];
  const otherMediums: BookEntry[] = [];
  for (const e of entries(cls)) {
    if (core.has(e.key)) continue;
    const hasTaEn = e.links.some((l) => l.medium === MEDIUM_TA || l.medium === MEDIUM_EN);
    if (hasTaEn || /Reader$/.test(e.key)) main.push(e);
    else otherMediums.push(e);
  }
  return { main, otherMediums };
}

export const SUBJECT_TA: Record<string, string> = {
  "General Tamil": "பொதுத் தமிழ்",
  "Advanced Tamil": "சிறப்புத் தமிழ்",
  "General English": "பொது ஆங்கிலம்",
  "Communicative English": "தொடர்பு ஆங்கிலம்",
  "Bio-Botany": "உயிரி-தாவரவியல்",
  "Bio-Zoology": "உயிரி-விலங்கியல்",
  "Bio-Chemistry": "உயிர் வேதியியல்",
  "Micro Biology": "நுண்ணுயிரியல்",
  "Computer Science": "கணினி அறிவியல்",
  "Computer Application": "கணினிப் பயன்பாடுகள்",
  Commerce: "வணிகவியல்",
  Economics: "பொருளியல்",
  Statistics: "புள்ளியியல்",
  Geography: "புவியியல்",
  Accountancy: "கணக்குப்பதிவியல்",
  "Business Mathematics and Statistics": "வணிகக் கணிதம் மற்றும் புள்ளியியல்",
  History: "வரலாறு",
  "Political Science": "அரசியல் அறிவியல்",
  "Ethics and Indian Culture": "அறவியலும் இந்தியப் பண்பாடும்",
  "Nursing General": "செவிலியம் (பொது)",
  "Nutrition and Dietics": "சத்துணவியல்",
  "Home Science": "மனையியல்",
};

export const MEDIUM_NAME_TA: Record<string, string> = {
  Tamil: "தமிழ்", English: "ஆங்கிலம்", Telugu: "தெலுங்கு", Kannada: "கன்னடம்",
  Malayalam: "மலையாளம்", Urdu: "உருது", Hindi: "இந்தி", Sanskrit: "சமஸ்கிருதம்",
  Arabic: "அரபு", French: "பிரெஞ்சு", German: "ஜெர்மன்",
};
