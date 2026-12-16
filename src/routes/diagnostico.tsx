import { createFileRoute } from "@tanstack/react-router";
import { QuestionnairePage } from "../components/diagnostico/questionnaire-page";

export const Route = createFileRoute("/diagnostico")({
  head: () => ({
    meta: [
      { title: "Questionário | Diagnóstico de Aquisição Digital" },
      { name: "description", content: "Responda sobre a operação digital da sua empresa." },
    ],
  }),
  component: QuestionnairePage,
});
