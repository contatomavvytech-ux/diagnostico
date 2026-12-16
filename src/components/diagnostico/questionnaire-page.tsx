import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, LockKeyhole, RotateCcw } from "lucide-react";
import { Brand } from "./brand";
import { QuestionCard } from "./question-card";
import {
  clearProgress,
  pruneAnswers,
  questionPrompt,
  readSavedProgress,
  saveProgress,
  visibleQuestions,
  type Answers,
} from "../../lib/questionnaire";

export function QuestionnairePage() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Answers>({});
  const [hydrated, setHydrated] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [showReset, setShowReset] = useState(false);
  const route = useMemo(() => visibleQuestions(answers), [answers]);
  const currentIndex = Math.max(
    0,
    route.findIndex((question) => question.id === currentId),
  );
  const current = route[currentIndex];
  const answeredCount = route.filter((question) => answers[question.id] !== undefined).length;
  const progress = route.length ? Math.round((answeredCount / route.length) * 100) : 0;

  useEffect(() => {
    const saved = readSavedProgress();
    setAnswers(saved);
    const savedRoute = visibleQuestions(saved);
    setCurrentId(
      savedRoute.find((question) => saved[question.id] === undefined)?.id ??
        savedRoute[0]?.id ??
        null,
    );
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveProgress(answers);
  }, [answers, hydrated]);

  const selectAnswer = (position: number) => {
    if (!current) return;
    const nextAnswers = pruneAnswers({ ...answers, [current.id]: position });
    const nextRoute = visibleQuestions(nextAnswers);
    setAnswers(nextAnswers);
    const nextQuestion = nextRoute
      .slice(nextRoute.findIndex((question) => question.id === current.id) + 1)
      .find((question) => nextAnswers[question.id] === undefined);
    if (nextQuestion) setCurrentId(nextQuestion.id);
    else if (nextRoute.every((question) => nextAnswers[question.id] !== undefined))
      setCurrentId(current.id);
  };

  const goNext = () => {
    if (!current || answers[current.id] === undefined) return;
    const next = route
      .slice(currentIndex + 1)
      .find((question) => answers[question.id] === undefined);
    if (next) setCurrentId(next.id);
    else if (route.every((question) => answers[question.id] !== undefined))
      void navigate({ to: "/relatorio" });
  };

  const finish = () => {
    if (route.some((question) => answers[question.id] === undefined)) {
      const firstMissing = route.find((question) => answers[question.id] === undefined);
      if (firstMissing) setCurrentId(firstMissing.id);
      return;
    }
    void navigate({ to: "/relatorio" });
  };

  const reset = () => {
    clearProgress();
    setAnswers({});
    setCurrentId("Q1");
    setShowReset(false);
  };

  if (!hydrated || !current)
    return (
      <main className="questionnaire-page">
        <div className="questionnaire-top container">
          <Brand />
        </div>
        <div className="loading-state">Preparando seu diagnóstico…</div>
      </main>
    );

  const isLast = currentIndex === route.length - 1;
  return (
    <main className="questionnaire-page">
      <header className="questionnaire-top container">
        <Brand />
        <Link to="/" className="exit-link">
          Salvar e sair
        </Link>
      </header>
      <div className="questionnaire-shell">
        <div className="questionnaire-heading">
          <div>
            <span className="eyebrow">AVALIAÇÃO DA OPERAÇÃO DIGITAL</span>
            <h2>Vamos entender como sua empresa conquista clientes.</h2>
          </div>
          <button type="button" className="reset-button" onClick={() => setShowReset(true)}>
            <RotateCcw size={15} />
            Recomeçar
          </button>
        </div>
        <div className="progress-panel">
          <div className="progress-labels">
            <span>
              Pergunta <strong>{currentIndex + 1}</strong> de <strong>{route.length}</strong>
            </span>
            <span>{progress}% respondido</span>
          </div>
          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-dots" aria-hidden="true">
            <i className="complete" />
            <i className={current.category.includes("Oferta") ? "active" : ""} />
            <i
              className={
                current.category.includes("Captação") || current.category.includes("Presença")
                  ? "active"
                  : ""
              }
            />
            <i className={current.category.includes("Conversão") ? "active" : ""} />
            <i className={current.category.includes("Gestão") ? "active" : ""} />
          </div>
          <div className="progress-stages">
            <span>Perfil</span>
            <span>Oferta</span>
            <span>Captação</span>
            <span>Conversão</span>
            <span>Gestão</span>
          </div>
        </div>
        <QuestionCard
          question={current}
          prompt={questionPrompt(current.id, answers)}
          value={answers[current.id] ?? null}
          onSelect={selectAnswer}
        />
        <div className="question-nav">
          <button
            type="button"
            className="back-button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentId(route[currentIndex - 1]?.id ?? null)}
          >
            <ArrowLeft size={17} />
            Anterior
          </button>
          <span className="local-save">
            <LockKeyhole size={14} />
            Progresso salvo neste dispositivo
          </span>
          <button
            type="button"
            className="button button-primary nav-next"
            disabled={answers[current.id] === undefined}
            onClick={isLast ? finish : goNext}
          >
            {isLast ? "Ver meu diagnóstico" : "Continuar"}
            <ArrowRight size={17} />
          </button>
        </div>
        {route.every((question) => answers[question.id] !== undefined) && !isLast && (
          <div className="finish-early">
            <button type="button" onClick={finish}>
              <Check size={15} /> Todas as perguntas respondidas. Ver diagnóstico
            </button>
          </div>
        )}
      </div>
      {showReset && (
        <div className="modal-backdrop" role="presentation">
          <section
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-title"
          >
            <span className="modal-icon">
              <RotateCcw size={20} />
            </span>
            <h2 id="reset-title">Recomeçar avaliação?</h2>
            <p>As respostas salvas neste dispositivo serão apagadas.</p>
            <div>
              <button className="button button-outline" onClick={() => setShowReset(false)}>
                Continuar respondendo
              </button>
              <button className="button button-danger" onClick={reset}>
                Apagar respostas
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
