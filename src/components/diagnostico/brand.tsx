import { Link } from "@tanstack/react-router";
import { Activity, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label="Diagnóstico de Aquisição Digital — início">
      <span className="brand-mark">
        <Activity size={19} strokeWidth={2.4} />
      </span>
      {!compact && (
        <span className="brand-name">
          Diagnóstico de <strong>Aquisição Digital</strong>
        </span>
      )}
    </Link>
  );
}

export function PrimaryLink({
  to = "/diagnostico",
  children,
}: {
  to?: "/diagnostico" | "/relatorio";
  children: ReactNode;
}) {
  return (
    <Link to={to} className="button button-primary">
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
