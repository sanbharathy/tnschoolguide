// Classes, subjects and which official book each chapter range belongs to.
// Adding a class or a subject = adding an entry here plus files in content/.

export type BookRef = {
  key: string; // subject name in data/tn-books.json (trimmed)
  labelTa: string;
  labelEn: string;
  from: number; // first chapter number in this book
  to: number; // last chapter number in this book
  sizeMB: number; // Tamil-medium PDF size, shown so students know before opening
};

export type Subject = {
  id: string;
  ta: string;
  en: string;
  hue: string;
  books: BookRef[];
  alsoCovers?: string; // other official book these notes also cover
};

export type SchoolClass = {
  id: string;
  ta: string;
  en: string;
  booksKey: string; // key in data/tn-books.json
  subjects: Subject[];
};

export const MEDIUM_TA = "16";
export const MEDIUM_EN = "19";

export const classes: SchoolClass[] = [
  {
    id: "11",
    ta: "11-ஆம் வகுப்பு",
    en: "Class 11",
    booksKey: "11. Class-XI",
    subjects: [
      {
        id: "physics", ta: "இயற்பியல்", en: "Physics", hue: "physics",
        books: [
          { key: "Physics (Vol I)", labelTa: "தொகுதி I", labelEn: "Volume I", from: 1, to: 5, sizeMB: 49 },
          { key: "Physics (Vol II)", labelTa: "தொகுதி II", labelEn: "Volume II", from: 6, to: 12, sizeMB: 72 },
        ],
      },
      {
        id: "chemistry", ta: "வேதியியல்", en: "Chemistry", hue: "chemistry",
        books: [
          { key: "Chemistry (Vol I)", labelTa: "தொகுதி I", labelEn: "Volume I", from: 1, to: 7, sizeMB: 22 },
          { key: "Chemistry (Vol II)", labelTa: "தொகுதி II", labelEn: "Volume II", from: 8, to: 16, sizeMB: 17 },
        ],
      },
      {
        id: "maths", ta: "கணிதவியல்", en: "Mathematics", hue: "maths",
        books: [
          { key: "Mathematics (Vol I)", labelTa: "தொகுதி I", labelEn: "Volume I", from: 1, to: 6, sizeMB: 18 },
          { key: "Mathematics (Vol II)", labelTa: "தொகுதி II", labelEn: "Volume II", from: 7, to: 12, sizeMB: 31 },
        ],
      },
      {
        id: "botany", ta: "தாவரவியல்", en: "Botany", hue: "botany", alsoCovers: "Bio-Botany",
        books: [{ key: "Botany", labelTa: "பாடநூல்", labelEn: "Textbook", from: 1, to: 15, sizeMB: 173 }],
      },
      {
        id: "zoology", ta: "விலங்கியல்", en: "Zoology", hue: "zoology", alsoCovers: "Bio-Zoology",
        books: [{ key: "Zoology", labelTa: "பாடநூல்", labelEn: "Textbook", from: 1, to: 14, sizeMB: 102 }],
      },
    ],
  },
];

// Classes shown on the home page; only those in `classes` are live.
export const allClassIds = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

export function getClass(id: string) {
  return classes.find((c) => c.id === id);
}
export function getSubject(cls: string, id: string) {
  return getClass(cls)?.subjects.find((s) => s.id === id);
}
export function bookForChapter(subject: Subject, number: number) {
  return subject.books.find((b) => number >= b.from && number <= b.to) ?? subject.books[0];
}
