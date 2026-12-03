import fs from "node:fs";
import path from "node:path";
import catalog from "@/data/play-catalog.json";
import type { PlaySubject, QuizBank, PlayListing } from "./quiz-types";

export const playSubjects = catalog as PlaySubject[];
export const quizPreview = process.env.QUIZ_PREVIEW === "1";

export function getQuizBank(cls: string, subject: string): QuizBank | null {
  const id = `${cls}/${subject}`;
  // Only catalogued paths can be read; URL input never becomes an arbitrary file path.
  if (!playSubjects.some((s) => s.id === id)) return null;
  const publicFile = path.join(process.cwd(), "data/quizzes", `${cls}-${subject}.json`);
  let bank: QuizBank | null = null;
  if (fs.existsSync(publicFile)) {
    const candidate = JSON.parse(fs.readFileSync(publicFile, "utf8")) as QuizBank;
    if (candidate.reviewStatus === "approved" || candidate.reviewStatus === "published-source") bank = candidate;
  }
  if (quizPreview) {
    const draft = path.join(process.cwd(), "pipeline/quiz-drafts", cls, `${subject}.json`);
    if (fs.existsSync(draft)) {
      const candidate = JSON.parse(fs.readFileSync(draft, "utf8")) as QuizBank;
      if (candidate.id === id && candidate.reviewStatus === "ai-checked") {
        bank = bank ? { ...candidate, questions: [...bank.questions, ...candidate.questions], examples: bank.examples } : candidate;
      }
    }
  }
  return bank;
}

export function playListings(): PlayListing[] {
  return playSubjects.map((s) => {
    const bank = getQuizBank(s.cls, s.subject);
    return { ...s, questionCount: bank?.questions.length ?? 0, exampleCount: bank?.examples.length ?? 0,
      draft: bank?.reviewStatus === "ai-checked" };
  });
}
