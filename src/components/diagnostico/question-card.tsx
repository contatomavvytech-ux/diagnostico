import { Check } from "lucide-react";
import type { Question } from "../../lib/questionnaire";

export function QuestionCard({
  question,
  prompt,
  value,
  onSelect,
}: {
  question: Question;
  prompt: string;
  value: number | null;
  onSelect: (position: number) => void;
}) {
  return (
    <section className="question-card" aria-labelledby="question-prompt">
      <div className="question-meta">
        <span>{question.category}</span>
        {question.scored && question.weight ? (
          <span className="weight-note">Pergunta estratégica</span>
        ) : (
          <span className="weight-note">Contexto da empresa</span>
        )}
      </div>
      <h1 id="question-prompt">{prompt}</h1>
      {question.id === "Q10a" && (
        <p className="question-hint">
          Considere o mesmo período usado para analisar a origem dos clientes.
        </p>
      )}
      {question.id === "Q22a" && (
        <p className="question-hint">Considere a média mensal de contatos novos.</p>
      )}
      <div className="options-list" role="radiogroup" aria-labelledby="question-prompt">
        {question.alternatives.map((alternative) => {
          const selected = value === alternative.position;
          return (
            <button
              type="button"
              role="radio"
              aria-checked={selected}
              className={`answer-option${selected ? " selected" : ""}`}
              key={alternative.position}
              onClick={() => onSelect(alternative.position)}
            >
              <span className="option-radio">{selected && <span />}</span>
              <span className="option-copy">{alternative.text}</span>
              {selected && <Check className="option-check" size={18} />}
            </button>
          );
        })}
      </div>
      <p className="question-footnote">
        Escolha a alternativa que melhor descreve a realidade atual da sua empresa.
      </p>
    </section>
  );
}
