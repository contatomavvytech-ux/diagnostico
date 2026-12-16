# Integração do Diagnóstico de Aquisição Digital

O pacote completo (Grupos 1–3) foi analisado. A sequência abaixo segue `IMPLEMENTACAO_LOVABLE_SUPABASE.md` e `ENGINE_CONTRACT.md`, sem criar regras de pontuação: toda a lógica vem do motor e dos JSON fornecidos. O projeto hoje não tem questionário, relatório, login, banco nem pagamento; nada existente é apagado.

## Etapa 1 — Dados e motor
- Substituir os quatro JSON de `src/data/` pelos do pacote e adicionar `test-vectors.json`.
- Copiar o motor para `src/lib/diagnostico-engine.ts`, ajustando apenas os três imports para `../data/...` (conforme o documento de implementação).
- Criar `src/lib/diagnostico.ts` com tipos (respostas, resultado, relatório) sobre o motor, para que o restante da aplicação use tipos estritos.
- Converter `engine.test.ts` para Vitest em `src/test/engine.test.ts`, com os mesmos 49 casos.
- Reescrever `src/test/diagnostic-data.test.ts`: conferir os JSON revisados e listar as diferenças em relação à v3.1 preservada (Q2, Q10, Q10a, Q11, Q16).
- Atualizar `AGENTS.md`, a memória do projeto e `roadmap.md` (o motor deixa de ser proibido; pendências agora resolvidas pelo pacote, exceto P08 e P16).
- Critério: 49/49 no projeto e build sem erros.

## Etapa 2 — Questionário (sem salvar ainda)
- Rota `/diagnostico`: uma pergunta por vez, opções de resposta, voltar/avançar e progresso calculado pelas perguntas visíveis (`getQuestionnaireRoute`), enunciados de Q10/Q10a via `getQuestionPrompt`.
- Componentes novos em `src/components/diagnostico/`, usando os componentes visuais já existentes.
- Página inicial `/` com apresentação e entrada no diagnóstico; título, descrição e idioma `pt-BR` no layout raiz.
- Direção visual própria (o projeto está nos padrões do modelo).

## Etapa 3 — Relatório
- Rota de relatório renderizando `buildReport(answers)`: gargalo, subcausa, secundários, sintomas, riscos, atenção estrutural, outros pontos e próximos passos.
- Sem índice percentual e sem placeholders, conforme o contrato.
- Aviso de que os parâmetros ainda são provisórios.
- Teste no navegador em desktop e mobile com vetores do pacote.

## Etapa 4 — Lovable Cloud: login, salvamento e segurança
- Ativar o Lovable Cloud.
- Login com e-mail e senha.
- Tabelas únicas: `diagnosticos` (usuário, status, respostas parciais, versões do motor e das regras, datas) e `diagnostico_resultados` (saída versionada). Regras de acesso: cada usuário lê e altera só os próprios registros.
- O cálculo final roda no servidor, que salva resultado e versões.
- Salvamento parcial, retomada, conclusão e exclusão de dados.

## Etapa 5 — Pagamento (R$ 37)
- Escolha do provedor após verificação de elegibilidade.
- Liberação do questionário só após confirmação do pagamento pelo servidor (webhook), nunca pelo retorno do navegador.
- Testes: aprovado, recusado, webhook duplicado, reembolso e recuperação de acesso.

## Etapa 6 — Validação antes da venda
- Testes ponta a ponta e de isolamento entre usuários.
- Pendências externas que continuam bloqueando a venda: P16 (aprovação jurídica LGPD) e P08 (calibração empírica).

## Arquivos

| Situação | Arquivos |
|---|---|
| Criados | `src/lib/diagnostico-engine.ts`, `src/lib/diagnostico.ts`, `src/data/test-vectors.json`, `src/test/engine.test.ts`, `src/routes/diagnostico.tsx`, rota de relatório, `src/components/diagnostico/*`; depois, migrações e funções de servidor do Cloud |
| Modificados | `src/data/questions.json`, `rules.json`, `texts.json`, `acceptance-tests.json`, `src/test/diagnostic-data.test.ts`, `src/routes/index.tsx`, `src/routes/__root.tsx`, `src/styles.css`, `AGENTS.md`, `roadmap.md` |
| Preservados | `.lovable/references/diagnostico-aquisicao-digital-v3-1.md`, `.lovable/reviews/diagnostico-conferencia.md`, `src/components/ui/*`, configuração do servidor e roteador, `src/test/app-routing.test.tsx` |

## Detalhes técnicos
- O motor passa no `strict` simples, mas a configuração do projeto tem regras extras (acesso indexado e propriedades opcionais exatas) e gera 102 erros de tipo. Solução: `// @ts-nocheck` só no arquivo do motor, sem alterar lógica, e tipos estritos no arquivo de cima.
- Testes de dados e do motor rodam em ambiente Node (`// @vitest-environment node`) para evitar a falha de `window`.
- Cada etapa termina com testes, build e conferência no navegador antes da seguinte; Etapas 4 e 5 só começam com sua aprovação no momento.
