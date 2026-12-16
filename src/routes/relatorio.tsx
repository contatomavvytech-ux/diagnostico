import { createFileRoute } from "@tanstack/react-router";
import { ReportPage } from "../components/diagnostico/report-page";

export const Route = createFileRoute("/relatorio")({
  head: () => ({
    meta: [
      { title: "Seu relatório | Diagnóstico de Aquisição Digital" },
      {
        name: "description",
        content: "Consulte seu diagnóstico personalizado da operação digital.",
      },
    ],
  }),
  component: ReportPage,
});
