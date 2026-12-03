export type QuizSource = { label: string; url: string };
export type QuizQuestion = {
  id: string; kind: "vocabulary" | "concept"; term?: string;
  prompt: string; options: string[]; answer: number; hint: string; explanation: string;
  chapter: string; chapterTitle: string; source: QuizSource;
};
export type WorkedExample = {
  id: string; title: string; steps: string[]; answer: string;
  chapter: string; chapterTitle: string; source: QuizSource;
};
export type QuizBank = {
  id: string; reviewStatus: "published-source" | "approved" | "ai-checked";
  coverage?: "starter"; questions: QuizQuestion[]; examples: WorkedExample[];
};
export type PlaySubject = {
  id: string; cls: string; subject: string; ta: string; en: string;
  officialBooks: { label: string; url: string }[];
};
export type PlayListing = PlaySubject & { questionCount: number; exampleCount: number; draft: boolean };
