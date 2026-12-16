import { beforeEach, describe, expect, it } from "vitest";
import {
  clearProgress,
  pruneAnswers,
  questionPrompt,
  readSavedProgress,
  saveProgress,
  visibleQuestions,
  type Answers,
} from "../lib/questionnaire";

describe("Fluxo dinâmico do questionário", () => {
  beforeEach(() => clearProgress());

  it("mostra Q14 e Q15 quando Q5 indica aquisição pela internet", () => {
    const ids = visibleQuestions({ Q5: 1 } as Answers).map((question) => question.id);
    expect(ids).toContain("Q14");
    expect(ids).toContain("Q15");
  });

  it("remove perguntas que não se aplicam conforme as respostas de contexto", () => {
    const ids = visibleQuestions({ Q4: 4, Q5: 3, Q10a: 1 } as Answers).map(
      (question) => question.id,
    );
    expect(ids).not.toContain("Q14");
    expect(ids).not.toContain("Q15");
    expect(ids).not.toContain("Q16");
    expect(ids).not.toContain("Q20");
    expect(ids).not.toContain("Q10");
  });

  it("atualiza o período da pergunta de origem para ciclos longos", () => {
    expect(questionPrompt("Q10", { Q3: 3 } as Answers)).toContain("últimos seis meses");
    expect(questionPrompt("Q10a", { Q3: 3 } as Answers)).toContain("últimos seis meses");
  });

  it("apaga as respostas condicionais quando deixam de ser aplicáveis", () => {
    const answers = pruneAnswers({ Q5: 3, Q14: 2, Q15: 1, Q4: 4, Q16: 3, Q20: 4 } as Answers);
    expect(answers).not.toHaveProperty("Q14");
    expect(answers).not.toHaveProperty("Q15");
    expect(answers).not.toHaveProperty("Q16");
    expect(answers).not.toHaveProperty("Q20");
  });

  it("salva, restaura e apaga o progresso neste navegador", () => {
    saveProgress({ Q1: 2, Q2: 5 });
    expect(readSavedProgress()).toEqual({ Q1: 2, Q2: 5 });
    clearProgress();
    expect(readSavedProgress()).toEqual({});
  });
});
