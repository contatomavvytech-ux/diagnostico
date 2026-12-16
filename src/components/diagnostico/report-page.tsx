import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  Download,
  FileText,
  Info,
  Layers3,
  Printer,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import { buildReport } from "../../lib/diagnostico-engine";
import {
  clearProgress,
  readSavedProgress,
  visibleQuestions,
  type Answers,
} from "../../lib/questionnaire";
import { Brand } from "./brand";

type DiagnosticField = { label?: string; content_markdown?: string };
type DiagnosticBlock = { fields?: DiagnosticField[] } | null;
type LayerStatus = { status: string };
type ReportData = {
  profileIntro?: string;
  validationNote: string;
  layers: { operational: Record<string, LayerStatus>; structural: Record<string, LayerStatus> };
  today: { label: string; layer: string | null; evidence?: string | null };
  primaryBottleneck: { layer: string; questionId: string | null } | null;
  nextSteps: { step1?: string; step2?: string; step3?: string };
  rendered: {
    today: string;
    primaryBlock: DiagnosticBlock;
    operationalSecondaries: {
      questionId: string;
      layer: string;
      evidence?: string | null;
      firstAction?: string;
    }[];
    symptoms: { layer: string; text: string }[];
    structuralRisks: {
      category: string;
      questionId: string;
      block: DiagnosticBlock;
      textId: string;
    }[];
    structuralAttention: { layer: string; text: string } | null;
    otherAttention: { questionId: string; layer: string; text: string }[];
    consistencyWarnings: string[];
    connectionMessages: string[];
  };
};
type Report = ReportData;

type QuestionRecord = { id: string; alternatives: { position: number; text: string }[] };
type QuestionChoice = { id: string; category: string; position: number; text: string };
type SecondaryResult = ReportData["rendered"]["operationalSecondaries"][number];
type SymptomResult = ReportData["rendered"]["symptoms"][number];
type AttentionResult = ReportData["rendered"]["otherAttention"][number];

function displayText(value: unknown): string {
  return String(value ?? "")
    .replace(/\*\*/g, "")
    .replace(/(?<!\*)\*/g, "")
    .replace(/^>\s?/gm, "")
    .replace(/`/g, "")
    .trim();
}

const statusLabel: Record<string, string> = {
  sólido: "Estruturado",
  atenção: "Ponto de atenção",
  frágil: "Gargalo identificado",
  "sem leitura": "Sem dados suficientes",
  "não aplicável": "Não se aplica",
};
const levelClass: Record<string, string> = {
  sólido: "status-solid",
  atenção: "status-attention",
  frágil: "status-fragile",
  "sem leitura": "status-empty",
};

function Status({ status }: { status?: string }) {
  const level = status ?? "atenção";
  return (
    <span className={`status-pill ${levelClass[level] ?? "status-attention"}`}>
      <i />
      {statusLabel[level] ?? level}
    </span>
  );
}

function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="report-section-heading">
      <span>{number}</span>
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}

function DetailBlock({ block }: { block: DiagnosticBlock }) {
  if (!block) return null;
  return (
    <div className="detail-block">
      {block.fields?.map((field, index) => (
        <div className="detail-field" key={`${field.label}-${index}`}>
          <strong>{displayText(field.label)}</strong>
          <p>{displayText(field.content_markdown)}</p>
        </div>
      ))}
    </div>
  );
}

function QuestionEvidence({ questionId, answers }: { questionId: string; answers: Answers }) {
  const question = (questionData.questions as QuestionRecord[]).find(
    (item) => item.id === questionId,
  );
  const position = answers[questionId];
  const response = question?.alternatives.find(
    (alternative) => alternative.position === position,
  )?.text;
  if (!response) return null;
  return (
    <div className="evidence-quote">
      <span>RESPOSTA RELACIONADA</span>
      <p>“{response}”</p>
    </div>
  );
}

import questionData from "../../data/questions.json";

function prepareReport(answers: Answers): Report {
  return buildReport(answers) as Report;
}

export function ReportPage() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Answers>({});
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setAnswers(readSavedProgress());
    setHydrated(true);
  }, []);
  const questionList = visibleQuestions(answers);
  const complete =
    questionList.length > 0 && questionList.every((question) => answers[question.id] !== undefined);
  const report = useMemo(() => {
    if (!complete) return null;
    try {
      return prepareReport(answers);
    } catch {
      return null;
    }
  }, [answers, complete]);

  if (!hydrated)
    return (
      <main className="report-page">
        <div className="report-top container">
          <Brand />
        </div>
        <div className="loading-state">Preparando seu relatório…</div>
      </main>
    );
  if (!complete || !report)
    return (
      <main className="report-page">
        <div className="report-top container">
          <Brand />
        </div>
        <section className="report-empty">
          <span className="empty-icon">
            <FileText size={24} />
          </span>
          <h1>Seu relatório ainda não está pronto.</h1>
          <p>
            Conclua as perguntas para que o motor de diagnóstico possa organizar seus resultados.
          </p>
          <Link to="/diagnostico" className="button button-primary">
            Continuar diagnóstico
            <ArrowLeft size={17} />
          </Link>
        </section>
      </main>
    );

  const rendered = report.rendered;
  const primary = report.primaryBottleneck;
  const todayStatus = report.today.label;
  const categories = Object.entries(report.layers.operational) as [string, LayerStatus][];
  const answeredCount = questionList.length;

  const resetAndRestart = () => {
    clearProgress();
    void navigate({ to: "/diagnostico" });
  };
  return (
    <main className="report-page">
      <header className="report-top container">
        <Brand />
        <div className="report-actions">
          <Link to="/diagnostico" className="report-edit">
            <ArrowLeft size={15} />
            Editar respostas
          </Link>
          <button className="button button-outline print-button" onClick={() => window.print()}>
            <Printer size={16} />
            Salvar ou imprimir
          </button>
        </div>
      </header>
      <div className="report-container">
        <div className="report-overline">
          <span>
            <FileText size={15} /> RELATÓRIO DE DIAGNÓSTICO
          </span>
          <span>AVALIAÇÃO CONCLUÍDA · {answeredCount} RESPOSTAS</span>
        </div>
        <section className="report-cover">
          <div className="cover-main">
            <span className="eyebrow">SUA OPERAÇÃO DIGITAL</span>
            <h1>
              Um retrato de como sua empresa <em>conquista clientes.</em>
            </h1>
            <p>
              {String(
                report.profileIntro ??
                  "A análise abaixo organiza o que suas respostas mostram sobre atração, conversão e acompanhamento de clientes.",
              )}
            </p>
            <div className="cover-meta">
              <span>
                <CheckCircle2 size={16} /> Análise concluída
              </span>
              <span>
                <ShieldAlert size={16} /> Baseada em respostas autodeclaradas
              </span>
            </div>
          </div>
          <div className="cover-art">
            <div className="cover-ring ring-a" />
            <div className="cover-ring ring-b" />
            <div className="cover-ring ring-c" />
            <div className="cover-center">
              <Target size={30} />
              <span>
                VISÃO
                <br />
                ESTRUTURADA
              </span>
            </div>
            <span className="cover-point point-a" />
            <span className="cover-point point-b" />
            <span className="cover-point point-c" />
          </div>
        </section>

        <section className="report-section overview-section">
          <SectionHeading
            number="01"
            title="Visão geral"
            subtitle="Uma leitura inicial do que mais merece atenção na sua operação."
          />
          <div className="overview-grid">
            <div className="overview-focus">
              <span className="overview-icon">
                <Target size={19} />
              </span>
              <div>
                <small>PRIORIDADE DE HOJE</small>
                <h3>
                  {primary
                    ? primary.layer
                    : todayStatus === "atenção"
                      ? report.today.layer
                      : "Operação sem gargalo evidente"}
                </h3>
                <p>{rendered.today}</p>
              </div>
              <Status
                status={
                  todayStatus === "gargalo"
                    ? "frágil"
                    : todayStatus === "nenhum"
                      ? "sólido"
                      : "atenção"
                }
              />
            </div>
            <div className="overview-mini">
              <span className="overview-icon muted">
                <Layers3 size={18} />
              </span>
              <small>CAMADAS OPERACIONAIS</small>
              <div className="mini-statuses">
                {categories.map(([name, value]) => (
                  <span key={name}>
                    {name}
                    <Status status={value.status} />
                  </span>
                ))}
              </div>
            </div>
          </div>
          {rendered.connectionMessages?.length > 0 && (
            <div className="connection-note">
              <Info size={17} />
              <p>{rendered.connectionMessages.join(" ")}</p>
            </div>
          )}
        </section>

        {primary && (
          <section className="report-section">
            <SectionHeading
              number="02"
              title="Principal gargalo"
              subtitle="O motor identificou uma etapa operacional que já pode estar prejudicando a aquisição de clientes."
            />
            <article className="primary-card">
              <div className="primary-card-top">
                <div>
                  <span className="eyebrow">
                    GARGALO OPERACIONAL · {primary.layer.toUpperCase()}
                  </span>
                  <h3>{rendered.today}</h3>
                </div>
                <Status status="frágil" />
              </div>
              <QuestionEvidence questionId={String(primary.questionId)} answers={answers} />
              <DetailBlock block={rendered.primaryBlock} />
            </article>
          </section>
        )}

        {rendered.operationalSecondaries?.length > 0 && (
          <section className="report-section">
            <SectionHeading
              number={primary ? "03" : "02"}
              title="Problemas secundários"
              subtitle="Outras respostas frágeis na mesma camada prioritária, ordenadas pelo motor."
            />
            <div className="secondary-grid">
              {rendered.operationalSecondaries.map((item: SecondaryResult) => (
                <article className="secondary-card" key={item.questionId}>
                  <div>
                    <span className="secondary-tag">
                      {item.layer} · {item.questionId}
                    </span>
                    <Status status="frágil" />
                  </div>
                  <p>{item.evidence}</p>
                  <div className="action-hint">
                    <Sparkles size={15} />
                    <span>Primeiro passo: {item.firstAction}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {(rendered.symptoms?.length > 0 || primary) && (
          <section className="report-section">
            <SectionHeading
              number={primary ? "04" : "03"}
              title="Causas e sintomas"
              subtitle="O relatório preserva a distinção entre o ponto prioritário e sinais que podem aparecer depois dele."
            />
            <div className="cause-symptom-grid">
              <article className="cause-card">
                <span className="cause-label">
                  <Target size={15} /> PONTO PRIORITÁRIO
                </span>
                {primary ? (
                  <>
                    <h3>{primary.layer}</h3>
                    <p>
                      {report.today.evidence ??
                        "A resposta associada ao gargalo está destacada no bloco principal."}
                    </p>
                  </>
                ) : (
                  <>
                    <h3>Sem gargalo operacional identificado</h3>
                    <p>O motor não encontrou uma camada operacional classificada como frágil.</p>
                  </>
                )}
              </article>
              <div className="symptom-list">
                <span className="cause-label">
                  <CircleAlert size={15} /> SINTOMAS A JUSANTE
                </span>
                {rendered.symptoms?.length ? (
                  rendered.symptoms.map((item: SymptomResult) => (
                    <article key={item.layer}>
                      <b>{item.layer}</b>
                      <p>{item.text}</p>
                    </article>
                  ))
                ) : (
                  <p className="no-items">Nenhum sintoma a jusante foi identificado pelo motor.</p>
                )}
              </div>
            </div>
          </section>
        )}

        {rendered.structuralRisks?.length > 0 && (
          <section className="report-section">
            <SectionHeading
              number="05"
              title="Riscos estruturais"
              subtitle="Exposições futuras classificadas como frágeis nas respostas sobre a estrutura da operação."
            />
            <div className="risk-list">
              {rendered.structuralRisks.map((risk) => (
                <article className="risk-card" key={risk.category}>
                  <div className="risk-card-head">
                    <span className="risk-icon">
                      <ShieldAlert size={18} />
                    </span>
                    <div>
                      <span className="eyebrow">RISCO ESTRUTURAL</span>
                      <h3>{risk.category}</h3>
                    </div>
                    <Status status="frágil" />
                  </div>
                  <QuestionEvidence questionId={String(risk.questionId)} answers={answers} />
                  <DetailBlock block={risk.block} />
                </article>
              ))}
            </div>
          </section>
        )}

        {(rendered.structuralAttention ||
          rendered.otherAttention?.length > 0 ||
          rendered.consistencyWarnings?.length > 0) && (
          <section className="report-section">
            <SectionHeading
              number="06"
              title="Pontos de atenção"
              subtitle="Questões relevantes que não foram classificadas pelo motor como gargalo principal ou risco estrutural."
            />
            {rendered.structuralAttention && (
              <article className="attention-feature">
                <div>
                  <span className="eyebrow">
                    ATENÇÃO ESTRUTURAL · {rendered.structuralAttention.layer}
                  </span>
                  <p>{rendered.structuralAttention.text}</p>
                </div>
                <Status status="atenção" />
              </article>
            )}
            {rendered.otherAttention?.length > 0 && (
              <div className="attention-list">
                {rendered.otherAttention.map((item: AttentionResult) => (
                  <article key={item.questionId}>
                    <span className="attention-dot" />
                    <div>
                      <span>
                        {item.layer} · {item.questionId}
                      </span>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {rendered.consistencyWarnings?.map((warning: string, i: number) => (
              <div className="warning-note" key={i}>
                <Info size={17} />
                <p>{warning}</p>
              </div>
            ))}
          </section>
        )}

        {(rendered.primaryBlock || rendered.structuralRisks?.length > 0) && (
          <section className="report-section">
            <SectionHeading
              number="07"
              title="Recomendações"
              subtitle="Orientações selecionadas e personalizadas pelo motor a partir das respostas."
            />
            <div className="recommendation-list">
              {rendered.primaryBlock && <DetailBlock block={rendered.primaryBlock} />}
              {rendered.structuralRisks?.map((risk) => (
                <DetailBlock block={risk.block} key={`rec-${risk.category}`} />
              ))}
            </div>
          </section>
        )}

        <section className="report-section">
          <SectionHeading
            number="08"
            title="Próximos passos"
            subtitle="Uma sequência para começar a agir e revisar as informações da operação."
          />
          <div className="next-steps">
            {[report.nextSteps.step1, report.nextSteps.step2, report.nextSteps.step3]
              .filter((step): step is string => Boolean(step))
              .map((step, index) => (
                <article key={`${index}-${step}`}>
                  <span>0{index + 1}</span>
                  <p>{displayText(step)}</p>
                </article>
              ))}
          </div>
        </section>

        <section className="method-note">
          <Info size={17} />
          <p>
            {report.validationNote} Os parâmetros utilizados ainda estão em processo de calibração
            empírica.
          </p>
        </section>
        <div className="report-bottom-actions">
          <Link to="/diagnostico" className="button button-outline">
            <ArrowLeft size={16} />
            Revisar respostas
          </Link>
          <button type="button" className="button button-primary" onClick={resetAndRestart}>
            <RotateCcw size={16} />
            Fazer outra avaliação
          </button>
        </div>
      </div>
      <footer className="site-footer container">
        <Brand compact />
        <span>Diagnóstico de Aquisição Digital</span>
        <button className="text-button" onClick={() => window.print()}>
          <Download size={14} /> Imprimir relatório
        </button>
      </footer>
    </main>
  );
}
