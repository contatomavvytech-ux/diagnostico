import questionsData from "../data/questions.json";
import { getQuestionPrompt, getQuestionnaireRoute } from "./diagnostico-engine";

export type Answers = Record<string, number>;
export type Question = (typeof questionsData.questions)[number];

export const questions = questionsData.questions as Question[];
export const STORAGE_KEY = "diagnostico-aquisicao-digital:v1";

export function visibleQuestions(answers: Answers): Question[] {
  return getQuestionnaireRoute(answers) as Question[];
}

export function questionPrompt(questionId: string, answers: Answers): string {
  return getQuestionPrompt(questionId, answers);
}

export function pruneAnswers(answers: Answers): Answers {
  const visible = new Set(visibleQuestions(answers).map((question) => question.id));
  return Object.fromEntries(
    Object.entries(answers).filter(([questionId]) => visible.has(questionId)),
  );
}

export function readSavedProgress(): Answers {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return {};
    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const answers = (parsed as { answers?: unknown }).answers;
    if (!answers || typeof answers !== "object" || Array.isArray(answers)) return {};
    return pruneAnswers(answers as Answers);
  } catch {
    return {};
  }
}

export function saveProgress(answers: Answers): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, savedAt: Date.now() }));
  } catch {
    // The questionnaire remains usable if browser storage is unavailable.
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions; clearing is still reflected in the current page.
  }
}
