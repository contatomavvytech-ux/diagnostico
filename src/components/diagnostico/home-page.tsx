import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleHelp,
  Compass,
  Layers3,
  Search,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Brand, PrimaryLink } from "./brand";
import { CheckoutModal } from "./checkout-modal";

const problems = [
  "Você investe em divulgação, mas não sabe o que transforma isso em clientes.",
  "Os contatos chegam, mas muitos não avançam até a compra.",
  "Você não consegue enxergar onde as oportunidades se perdem.",
  "A operação digital cresceu sem processos claros para acompanhar os resultados.",
  "Há vários problemas ao mesmo tempo e falta clareza sobre o que corrigir primeiro.",
];

const steps = [
  {
    number: "01",
    icon: CircleHelp,
    title: "Responda ao questionário",
    text: "Conte como sua empresa atrai, atende e acompanha clientes hoje.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "A análise organiza os sinais",
    text: "O motor compara suas respostas com critérios estruturados de aquisição.",
  },
  {
    number: "03",
    icon: Compass,
    title: "Receba prioridades claras",
    text: "Veja o gargalo principal, os riscos e por onde começar.",
  },
];

const results = [
  "Principal gargalo identificado",
  "Problemas secundários",
  "Causas, sintomas e consequências",
  "Riscos estruturais e pontos de atenção",
  "Recomendações e próximos passos",
];

export function HomePage() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const openCheckout = () => setCheckoutOpen(true);
  return (
    <main className="home-page">
      <header className="site-header container">
        <Brand />
        <nav aria-label="Navegação principal">
          <a href="#como-funciona">Como funciona</a>
          <a href="#o-que-voce-recebe">O que você recebe</a>
        </nav>
        <PrimaryLink onClick={openCheckout}>Começar diagnóstico</PrimaryLink>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> INTELIGÊNCIA PARA SUA OPERAÇÃO DIGITAL
          </span>
          <h1>
            Descubra o que está impedindo sua empresa de <em>conquistar mais clientes.</em>
          </h1>
          <p>
            Uma análise estruturada da sua operação digital para identificar gargalos, compreender
            problemas e descobrir o que precisa ser corrigido primeiro.
          </p>
          <div className="hero-actions">
            <PrimaryLink onClick={openCheckout}>Começar meu diagnóstico</PrimaryLink>
            <span className="privacy-note">
              <ShieldCheck size={16} /> Suas respostas ficam neste dispositivo
            </span>
          </div>
          <div className="hero-proof">
            <div className="proof-icon">
              <Target size={19} />
            </div>
            <div>
              <strong>Clareza para decidir</strong>
              <span>Uma visão organizada do que acontece entre atrair e conquistar clientes.</span>
            </div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Ilustração abstrata de análise da operação">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core">
            <div className="core-grid">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="core-label">
              OPERAÇÃO
              <br />
              <b>EM ANÁLISE</b>
            </div>
          </div>
          <div className="signal-card signal-top">
            <span className="signal-icon signal-blue">
              <Search size={16} />
            </span>
            <div>
              <small>CAPTAÇÃO</small>
              <b>Fontes de demanda</b>
            </div>
            <span className="signal-line" />
          </div>
          <div className="signal-card signal-right">
            <span className="signal-icon signal-green">
              <CheckCircle2 size={16} />
            </span>
            <div>
              <small>CONVERSÃO</small>
              <b>Jornada de compra</b>
            </div>
          </div>
          <div className="signal-card signal-bottom">
            <span className="signal-icon signal-amber">
              <Layers3 size={16} />
            </span>
            <div>
              <small>GESTÃO</small>
              <b>Visibilidade e decisões</b>
            </div>
          </div>
          <div className="visual-caption">
            <span className="caption-rule" /> Diagnóstico baseado em respostas e critérios
            estruturados
          </div>
        </div>
        <a className="scroll-cue" href="#desafios">
          <ArrowDown size={15} /> EXPLORE O DIAGNÓSTICO
        </a>
      </section>

      <section className="problem-section" id="desafios">
        <div className="container problem-layout">
          <div className="section-intro">
            <span className="eyebrow">OS SINAIS DA OPERAÇÃO</span>
            <h2>
              Quando falta clareza, <em>o crescimento custa mais.</em>
            </h2>
            <p>
              Problemas de aquisição raramente aparecem isolados. Entender como as etapas se
              conectam ajuda a encontrar o ponto que merece atenção primeiro.
            </p>
          </div>
          <div className="problem-list">
            {problems.map((item, index) => (
              <div className="problem-item" key={item}>
                <span className="problem-index">0{index + 1}</span>
                <p>{item}</p>
                <ArrowRight size={16} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="steps-section container" id="como-funciona">
        <div className="section-heading">
          <span className="eyebrow">UM PROCESSO SIMPLES E ESTRUTURADO</span>
          <h2>
            Da dúvida a uma <em>direção mais clara.</em>
          </h2>
        </div>
        <div className="steps-grid">
          {steps.map(({ number, icon: Icon, title, text }) => (
            <article className="step-card" key={number}>
              <div className="step-top">
                <span>{number}</span>
                <Icon size={21} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="deliver-section" id="o-que-voce-recebe">
        <div className="container deliver-layout">
          <div>
            <span className="eyebrow">SEU RELATÓRIO</span>
            <h2>
              Uma leitura que ajuda a <em>escolher o próximo passo.</em>
            </h2>
            <p>
              O resultado organiza evidências das suas respostas e separa o que já prejudica a
              operação do que representa um risco futuro.
            </p>
            <PrimaryLink onClick={openCheckout}>Iniciar diagnóstico</PrimaryLink>
          </div>
          <div className="deliver-card">
            <div className="deliver-card-head">
              <span className="deliver-symbol">
                <BarChart3 size={18} />
              </span>
              <div>
                <small>ANÁLISE PERSONALIZADA</small>
                <b>O que você vai encontrar</b>
              </div>
              <span className="live-indicator" />
            </div>
            {results.map((item, i) => (
              <div className="deliver-row" key={item}>
                <span className="deliver-check">
                  <CheckCircle2 size={16} />
                </span>
                <span>{item}</span>
                <span className="deliver-row-num">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta container">
        <div className="cta-mark">
          <Target size={23} />
        </div>
        <div>
          <span className="eyebrow">COMECE PELO QUE VOCÊ JÁ SABE</span>
          <h2>Enxergue sua operação com mais clareza.</h2>
          <p>Responda sobre as práticas atuais da sua empresa e receba prioridades organizadas.</p>
        </div>
        <PrimaryLink onClick={openCheckout}>Começar meu diagnóstico</PrimaryLink>
      </section>
      <footer className="site-footer container">
        <Brand compact />
        <span>Diagnóstico de Aquisição Digital</span>
        <span>Resultado baseado em respostas autodeclaradas e parâmetros em calibração.</span>
      </footer>
      {checkoutOpen && <CheckoutModal onClose={() => setCheckoutOpen(false)} />}
    </main>
  );
}
