import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../components/diagnostico/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diagnóstico de Aquisição Digital | Mais clareza para conquistar clientes" },
      {
        name: "description",
        content:
          "Entenda os gargalos da sua operação digital e descubra o que precisa ser corrigido primeiro.",
      },
    ],
  }),
  component: HomePage,
});
