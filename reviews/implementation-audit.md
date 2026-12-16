# Auditoria da implementação web

## Escopo implementado

- Página inicial, questionário dinâmico e relatório em `/`, `/diagnostico` e `/relatorio`.
- O questionário lê `questions.json` e usa `getQuestionnaireRoute()` e `getQuestionPrompt()` do motor.
- As respostas ficam no `localStorage` do navegador; nenhum serviço externo recebe as respostas.
- `buildReport()` e `diagnose()` seguem como fonte única para classificação, evidências, riscos e próximos passos.
- O documento v3.1 e os pesos/regras não foram alterados.

## Divergências existentes encontradas

Os arquivos estruturados e a referência v3.1 incluídos no ZIP não estão totalmente alinhados. As diferenças abaixo foram mantidas e agora são verificadas explicitamente pela suíte, sem reescrever dados de diagnóstico:

1. As redações/alternativas estruturadas de Q2, Q10a, Q10 e Q11 divergem do conteúdo correspondente na referência v3.1; no caso de Q10, o campo `prompt` também diverge do próprio `source_markdown`. Como as alternativas alimentam a interpretação do relatório, os registros foram preservados sem edição.
2. Há 58 entradas estruturadas de linhas de texto contra 55 linhas extraídas pela verificação na seção 7; 25 linhas da referência e 17 registros de linhas de execução não têm correspondência literal do outro lado. No total, 21 entradas de texto não têm correspondência literal na seção 7, cinco campos não coincidem com `source_markdown` e duas linhas (`7.1.row.19`, `7.4.row.27`) não têm `source_markdown`. A fonte tem nove marcadores de revisão, enquanto o JSON de execução não os contém e marca zero entradas para revisão. O teste do motor que mantém esses marcadores fora dos textos de execução foi preservado.
3. `acceptance-tests.json` contém 38 testes específicos: dez casos oficiais (T1–T10) e 28 adicionais (T11a–T33), enquanto a seção 11 da referência v3.1 descreve dez casos com redações diferentes. Nenhum teste adicional foi removido nem tratado como regra validada.

Essas divergências não foram resolvidas silenciosamente porque exigem decisão sobre a fonte oficial das redações e quais cenários são normativos. O motor e os vetores fornecidos foram mantidos como estavam.

## Validação

- Suíte completa: 92 verificações passaram em quatro arquivos, incluindo 50 casos do motor e renderização, rotas, roteamento condicional e persistência local.
- `tsc --noEmit`: passou.
- Build de produção: passou.
- Fluxo verificado no navegador em desktop e viewport de 390 px; sem rolagem horizontal.
- O lint dos componentes, rotas, camada de questionário e testes atualizados passou.
- O lint global reporta 358 problemas (352 erros e seis avisos), sobretudo formatação e `any` em arquivos legados; esses diagnósticos não são tratados como resolvidos.
