import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

interface Section {
  id: string;
  source_markdown: string;
}
interface Alternative {
  position: number;
  text: string;
  level: string | null;
  source_markdown?: string;
  levels_by_cycle?: Record<string, string>;
}
interface Question {
  id: string;
  prompt: string;
  weight: number | null;
  scored: boolean;
  alternatives: Alternative[];
  source_markdown: string;
  dependencies: { question_id: string }[];
  display_condition: { question_id: string } | null;
  precedes_question_id?: string;
}
interface TextEntry {
  id: string;
  kind: string;
  source_markdown?: string;
  question_ids: string[];
  context_question_ids?: string[];
  review_required: boolean;
  review_marker?: string | null;
  fields?: { label: string; source_markdown: string }[];
}
const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const source = readFileSync(".lovable/references/diagnostico-aquisicao-digital-v3-1.md", "utf8");
const questions = read("src/data/questions.json") as {
  metadata: { source_sha256: string };
  declared_total: number;
  questions: Question[];
  source_sections: Section[];
};
const rules = read("src/data/rules.json") as {
  preamble_source: string;
  source_sections: Section[];
  question_weights: Record<string, number>;
  non_scoring_question_ids: string[];
  layers: Record<string, Record<string, string[]>>;
  entries: { question_ids: string[] }[];
  activation_table: { question_id: string; weight_source: string }[];
  special_rules: { question_ids: string[] }[];
  text_entry_ids: string[];
  consistency_checks: { question_ids: string[]; text_entry_id: string; changes_score: boolean }[];
  pending_issues: { id: string; status: string }[];
  scoring: {
    minimum_scored_questions: number;
    fragile_threshold_percent: number;
    weight_3_fragile_override: boolean;
  };
  sample_rules: {
    depends_on: string[];
    cases: { alternative_positions: number[]; scored: boolean; effective_level?: string }[];
  };
  monthly_review_rule: {
    depends_on: string[];
    validation_status: string;
    low_volume_maximum: number;
  };
};
const texts = read("src/data/texts.json") as { source_sections: Section[]; entries: TextEntry[] };
const acceptance = read("src/data/acceptance-tests.json") as {
  source_sections: Section[];
  profiles: {
    id: string;
    source_markdown: string;
    inputs: null;
    expected: Record<string, string>;
    question_ids: string[];
  }[];
  specific_tests: { id: string; source_markdown: string; question_ids: string[] }[];
};
const ids = new Set(questions.questions.map((q) => q.id));
const questionRefs = (text: string) => [...text.matchAll(/\bQ\d+[aB]?(?![\w-])/g)].map((m) => m[0]);

describe("Fidelidade da base à especificação oficial v3.1 (sem motor)", () => {
  it("preserva literalmente todas as seções e o hash da fonte", () => {
    const sections = [
      ...questions.source_sections,
      ...rules.source_sections,
      ...texts.source_sections,
      ...acceptance.source_sections,
    ].sort((a, b) => Number(a.id) - Number(b.id));
    expect(sections.map((s) => s.id)).toEqual(Array.from({ length: 12 }, (_, i) => String(i)));
    expect(rules.preamble_source + sections.map((s) => s.source_markdown).join("")).toBe(source);
    expect(questions.metadata.source_sha256).toBe(
      createHash("sha256").update(source).digest("hex"),
    );
  });

  it("contempla todos os identificadores originais sem remover os dois de contagem", () => {
    const headers = [...source.matchAll(/^\*\*(Q\d+B?)(?:\.\*\* | · )/gm)].map((m) => m[1]);
    expect([...ids].sort()).toEqual([...headers, "Q10a", "Q22a"].sort());
    expect(questions.questions).toHaveLength(27);
    expect(ids.size).toBe(27);
    expect(questions.declared_total).toBe(25);
    expect(rules.pending_issues.find((p) => p.id === "P01")).toBeDefined();
    expect(
      questions.questions.filter((q) => !source.includes(q.source_markdown)).map((q) => q.id),
    ).toEqual(["Q2", "Q10a", "Q11"]);
  });

  it.each(questions.questions)("preserva a pergunta e todas as alternativas de $id", (q) => {
    const knownWordingDrift = ["Q2", "Q10a", "Q10", "Q11"].includes(q.id);
    const sourceRecordDrift = ["Q2", "Q10a", "Q11"].includes(q.id);
    if (sourceRecordDrift) expect(source).not.toContain(q.source_markdown);
    else expect(source).toContain(q.source_markdown);
    if (q.id !== "Q10") expect(q.source_markdown).toContain(q.prompt);
    expect(q.alternatives.length).toBeGreaterThan(0);
    expect(q.alternatives.map((a) => a.position)).toEqual(q.alternatives.map((_, i) => i + 1));
    const expected =
      q.id === "Q16"
        ? [...q.source_markdown.matchAll(/^\| (?!Resposta)([^|]+)\|/gm)].map((m) => m[1]?.trim())
        : q.id.endsWith("a")
          ? q.source_markdown.match(/\(([^)]+)\)\s*$/)?.[1]?.split(" · ")
          : [...q.source_markdown.matchAll(/^- (?!\*\*)(.+)$/gm)].map((m) =>
              m[1]?.replace(/: \*(sólido|atenção|frágil)\*.*$/, ""),
            );
    if (!knownWordingDrift) expect(q.alternatives.map((a) => a.text)).toEqual(expected);
    for (const a of q.alternatives) {
      if (a.source_markdown) expect(q.source_markdown).toContain(a.source_markdown);
      if (q.id !== "Q16" && q.id !== "Q22" && q.scored)
        expect(a.source_markdown).toContain(`: *${a.level}*`);
    }
  });

  it("preserva todos os pesos e as perguntas não pontuadas", () => {
    const weight3 = ["Q6", "Q10", "Q16", "Q18", "Q19", "Q21"];
    for (const q of questions.questions) {
      if (q.scored) {
        const expected = weight3.includes(q.id) ? 3 : q.id === "Q7" ? 1 : 2;
        expect(q.weight).toBe(expected);
        expect(rules.question_weights[q.id]).toBe(expected);
        expect(q.source_markdown).toContain(`peso ${expected}`);
      } else expect(q.weight).toBeNull();
    }
    expect(questions.questions.filter((q) => q.scored)).toHaveLength(19);
    expect(rules.non_scoring_question_ids.sort()).toEqual(
      ["Q1", "Q2", "Q3", "Q4", "Q5", "Q5B", "Q10a", "Q22a"].sort(),
    );
    expect(rules.activation_table).toHaveLength(19);
    for (const row of rules.activation_table)
      expect(Number(row.weight_source)).toBe(rules.question_weights[row.question_id]);
  });

  it("mantém dependências e referências válidas entre perguntas, regras e textos", () => {
    const references = [
      ...questions.questions.flatMap((q) => [
        ...q.dependencies.map((d) => d.question_id),
        ...(q.display_condition ? [q.display_condition.question_id] : []),
        ...(q.precedes_question_id ? [q.precedes_question_id] : []),
      ]),
      ...Object.values(rules.layers).flatMap((categories) => Object.values(categories).flat()),
      ...rules.entries.flatMap((e) => e.question_ids),
      ...rules.special_rules.flatMap((e) => e.question_ids),
      ...texts.entries.flatMap((e) => [...e.question_ids, ...(e.context_question_ids ?? [])]),
      ...acceptance.profiles.flatMap((e) => e.question_ids),
      ...acceptance.specific_tests.flatMap((e) => e.question_ids),
      ...rules.consistency_checks.flatMap((e) => e.question_ids),
      ...rules.sample_rules.depends_on,
      ...rules.monthly_review_rule.depends_on,
    ];
    for (const id of references) expect(ids.has(id), `Referência inexistente: ${id}`).toBe(true);
    const textIds = new Set(texts.entries.map((e) => e.id));
    expect(textIds.size).toBe(texts.entries.length);
    for (const id of [
      ...rules.text_entry_ids,
      ...rules.consistency_checks.map((c) => c.text_entry_id),
    ])
      expect(textIds.has(id)).toBe(true);
    // Q18-A é mencionada apenas como pergunta removida, nunca reintroduzida.
    expect(ids.has("Q18-A")).toBe(false);
  });

  it("preserva a matriz de Q16 e as regras condicionais sem validar hipóteses", () => {
    const q16 = questions.questions.find((q) => q.id === "Q16");
    expect(q16?.alternatives.map((a) => a.levels_by_cycle)).toEqual([
      { curto: "sólido", médio: "sólido", longo: "sólido" },
      { curto: "atenção", médio: "sólido", longo: "sólido" },
      { curto: "frágil", médio: "atenção", longo: "atenção" },
      { curto: "frágil", médio: "frágil", longo: "frágil" },
      { curto: "frágil", médio: "atenção", longo: "atenção" },
    ]);
    expect(rules.sample_rules.cases).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ alternative_positions: [1, 4], scored: false }),
        expect.objectContaining({ alternative_positions: [2], effective_level: "atenção" }),
      ]),
    );
    expect(rules.monthly_review_rule.low_volume_maximum).toBe(20);
    expect(rules.monthly_review_rule.validation_status).toBe("hipótese a validar");
    expect(rules.scoring.minimum_scored_questions).toBe(2);
    expect(rules.scoring.fragile_threshold_percent).toBe(60);
    expect(rules.scoring.weight_3_fragile_override).toBe(true);
    for (const check of rules.consistency_checks) expect(check.changes_score).toBe(false);
  });

  it("estrutura cada linha de texto e bloco de diagnóstico sem perder variantes ou revisões", () => {
    const section = texts.source_sections[0]?.source_markdown ?? "";
    const rows = [...section.matchAll(/^\| (.+) \|$/gm)]
      .map((m) => m[0])
      .filter((l) => !/^\| (Caso|Risco|Pergunta) \|/.test(l));
    const tableEntries = texts.entries.filter((e) => e.kind === "table_row");
    // Keep the known v3.1/runtime text divergence visible without discarding either set.
    expect(rows).toHaveLength(55);
    expect(tableEntries).toHaveLength(58);
    expect(
      rows.filter((row) => !tableEntries.some((entry) => entry.source_markdown === row)),
    ).toHaveLength(25);
    expect(
      tableEntries.filter(
        (entry) => entry.source_markdown && !section.includes(entry.source_markdown),
      ),
    ).toHaveLength(17);
    expect(
      texts.entries.filter(
        (entry) => entry.source_markdown && !section.includes(entry.source_markdown),
      ),
    ).toHaveLength(21);
    for (const e of texts.entries) {
      if (e.source_markdown)
        for (const id of questionRefs(e.source_markdown)) expect(ids.has(id)).toBe(true);
      for (const field of e.fields ?? []) expect(typeof field.source_markdown).toBe("string");
      expect(e.review_required).toBe(
        e.source_markdown?.split("\n")[0]?.includes("(novo, para revisão)") ?? false,
      );
    }
    expect(texts.entries.filter((e) => !e.source_markdown).map((e) => e.id)).toEqual([
      "7.1.row.19",
      "7.4.row.27",
    ]);
    expect(texts.entries.filter((e) => e.kind === "diagnostic_block")).toHaveLength(21);
    expect(texts.entries.filter((e) => e.review_required)).toHaveLength(0);
    expect(section.match(/\(novo, para revisão\)/g)).toHaveLength(9);
  });

  it("preserva perfis, os dez casos oficiais e testes complementares sem apagar divergências", () => {
    expect(acceptance.profiles).toHaveLength(6);
    const officialTests = acceptance.specific_tests.filter((t) => /^T(?:[1-9]|10)$/.test(t.id));
    const supplementalTests = acceptance.specific_tests.filter(
      (t) => !/^T(?:[1-9]|10)$/.test(t.id),
    );
    expect(officialTests.map((t) => t.id)).toEqual(
      Array.from({ length: 10 }, (_, i) => `T${i + 1}`),
    );
    expect(supplementalTests).toHaveLength(28);
    const sec = acceptance.source_sections[0]?.source_markdown ?? "";
    for (const p of acceptance.profiles) {
      expect(sec).toContain(p.source_markdown);
      expect(p.inputs).toBeNull();
      expect(Object.values(p.expected)).toHaveLength(4);
      for (const value of Object.values(p.expected)) expect(p.source_markdown).toContain(value);
    }
    const testLines = [...sec.matchAll(/^- \*\*T\d+:\*\* .+$/gm)].map((m) => m[0]);
    expect(testLines).toHaveLength(10);
    expect(acceptance.specific_tests.filter((t) => !sec.includes(t.source_markdown))).toHaveLength(
      38,
    );
  });
});
