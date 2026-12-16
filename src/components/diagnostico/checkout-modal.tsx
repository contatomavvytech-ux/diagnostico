import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, LockKeyhole, ShieldCheck, X } from "lucide-react";

type Lead = { name: string; email: string; whatsapp: string };

const LEAD_KEY = "diagnostico-aquisicao-digital:checkout-lead";
const checkoutUrl = import.meta.env.VITE_CHECKOUT_URL?.trim();

function formatWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function CheckoutModal({ onClose }: { onClose: () => void }) {
  const [lead, setLead] = useState<Lead>({ name: "", email: "", whatsapp: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const update = (field: keyof Lead, value: string) => {
    setError("");
    setLead((current) => ({ ...current, [field]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = lead.whatsapp.replace(/\D/g, "");
    if (lead.name.trim().split(/\s+/).length < 2) {
      setError("Informe seu nome e sobrenome para continuar.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email.trim())) {
      setError("Informe um e-mail válido para continuar.");
      return;
    }
    if (digits.length !== 10 && digits.length !== 11) {
      setError("Informe um WhatsApp com DDD e número válido.");
      return;
    }
    if (!checkoutUrl) {
      setError("O checkout ainda não está conectado. Tente novamente em breve.");
      return;
    }

    try {
      sessionStorage.setItem(
        LEAD_KEY,
        JSON.stringify({ ...lead, name: lead.name.trim(), whatsapp: digits, savedAt: Date.now() }),
      );
    } catch {
      // A pessoa ainda pode seguir para o checkout se o navegador bloquear o armazenamento.
    }
    window.location.assign(checkoutUrl);
  };

  return (
    <div
      className="checkout-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="checkout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        aria-describedby="checkout-description"
      >
        <aside className="checkout-summary">
          <div className="checkout-brand">
            <span className="brand-mark"><Check size={19} /></span>
            <b>Diagnóstico de<br />Aquisição Digital</b>
          </div>
          <div className="checkout-tags">
            <span>ANÁLISE PERSONALIZADA</span>
            <span>ACESSO INDIVIDUAL</span>
          </div>
          <h2>Diagnóstico da sua operação</h2>
          <p className="checkout-summary-copy">
            Entenda os gargalos e descubra o que merece sua atenção primeiro.
          </p>
          <ul>
            <li><Check size={16} /> Identificação dos principais gargalos</li>
            <li><Check size={16} /> Leitura de riscos e pontos de atenção</li>
            <li><Check size={16} /> Recomendações para os próximos passos</li>
          </ul>
          <div className="checkout-summary-foot">
            <ShieldCheck size={17} /> Seus dados são usados para identificar sua compra.
          </div>
        </aside>
        <div className="checkout-form-panel">
          <button
            type="button"
            className="checkout-close"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X size={18} />
          </button>
          <div className="checkout-form-content">
            <span className="checkout-step">ETAPA 1 DE 2 · SEUS DADOS</span>
            <h1 id="checkout-title">Comece seu diagnóstico</h1>
            <p className="checkout-intro" id="checkout-description">
              Preencha seus dados para seguir para o pagamento seguro.
            </p>
            <form onSubmit={submit} noValidate>
              <label htmlFor="checkout-name">Nome completo</label>
              <input
                id="checkout-name"
                name="name"
                autoComplete="name"
                placeholder="Seu nome e sobrenome"
                required
                value={lead.name}
                onChange={(event) => update("name", event.target.value)}
              />
              <label htmlFor="checkout-email">E-mail</label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@email.com"
                required
                value={lead.email}
                onChange={(event) => update("email", event.target.value)}
              />
              <label htmlFor="checkout-whatsapp">WhatsApp com DDD</label>
              <input
                id="checkout-whatsapp"
                name="whatsapp"
                type="tel"
                autoComplete="tel-national"
                inputMode="tel"
                placeholder="(11) 99999-9999"
                required
                value={lead.whatsapp}
                onChange={(event) => update("whatsapp", formatWhatsapp(event.target.value))}
              />
              <p className="checkout-consent">
                Usaremos estes dados para identificar sua compra. O gateway poderá pedir que você
                confirme seus dados ao pagar.
              </p>
              {error && (
                <p className="checkout-error" role="alert">
                  {error}
                </p>
              )}
              <button className="button button-primary checkout-submit" type="submit">
                Continuar para pagamento <ArrowRight size={17} />
              </button>
              <div className="checkout-security">
                <LockKeyhole size={14} /> Pagamento processado em ambiente seguro
              </div>
            </form>
          </div>
          <div className="checkout-bottom-note">
            Após a confirmação do pagamento, você poderá iniciar o questionário.
          </div>
        </div>
      </section>
    </div>
  );
}
