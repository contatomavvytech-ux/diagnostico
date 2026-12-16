# Conferência da especificação v3.1

## Escopo
Somente dados estruturados. A interface, autenticação, serviços externos e motor permanecem inalterados.

## Inventário
- 27 identificadores de perguntas: 6 de perfil, 2 de contagem, 19 pontuadas.
- 110 alternativas, incluindo a tabela por ciclo de Q16.
- 88 entradas de textos, com variantes, placeholders e marcações de revisão.
- 6 perfis e 10 testes específicos, sem respostas fictícias.
- Todas as seções 0–11 preservadas literalmente nos respectivos JSON; cópia oficial e hash disponíveis para conferência.
- IDs técnicos de textos, alternativas e perfis são posicionais, não identificadores inventados de perguntas.

## Pendências
### P01 — Total divergente
Fonte: 0, 2. A especificação declara 25 perguntas; existem Q1–Q24, Q5B, Q10a e Q22a: 27 identificadores. Nenhuma pergunta foi excluída.

### P02 — Referência de prioridade
Fonte: 4.4, 6.2. A seção 4.4 remete à seção 5.2, que não existe. A ordem está na seção 6.2; ambas as redações foram preservadas.

### P03 — Frases frágeis fora do gargalo
Fonte: 4.9, 7.4, 7.4B, T1. 4.9 e 7.4 dizem usar a frase de atenção e que não existe frase separada; 7.4B e T1 exigem frases próprias. Não foi escolhida precedência.

### P04 — Redução deliberada
Fonte: 2/Q11. O caso especial não tem alternativa fechada nem pergunta para coletar a redução proposital e o critério escrito. Não foi inventada alternativa.

### P05 — Dependência não aplicável
Fonte: 2/Q11, 3/Q4. Não está definido como aplicar a exceção de Q11 quando Q20 é removida pelo autoatendimento.

### P06 — Valores não coletados
Fonte: 2/Q10, 7.3. Q10a coleta faixas, mas textos exigem [n] exato e Q10 exige [parte]. Não há coleta de contagem exata ou percentual exato; com 3 a 4 não se sabe [n].

### P07 — Valor do custo e ticket
Fonte: 2/Q2, 2/Q21. Não há pergunta para coletar o valor do custo citado na interpretação; limites das faixas de ticket se sobrepõem em R$ 300, R$ 3.000 e R$ 30.000. Faixas são provisórias.

### P08 — Hipóteses de calibração
Fonte: 2/Q22a, 10. Até 20 contatos é hipótese a validar. Seção 10 declara pesos e limites como hipóteses, apesar de serem parâmetros especificados. Preservados como especificados, não como validados.

### P09 — Visão geral de Oferta
Fonte: 7.1, 7.2/Q7. A linha Hoje de Oferta fala do combinado após a venda também para Q7, mas Q7 mede clareza dos contatos. Não foi reescrita.

### P10 — Evidência incompleta
Fonte: 2/Q16, 7.2/Q16. Q16 em ciclo curto admite três dias úteis a uma semana como frágil, mas o bloco de evidências só cita mais de uma semana ou não acompanhar.

### P11 — Evidência não garantida
Fonte: 7.3/Q12. O bloco de risco de Q12 também afirma queda percebida tarde ou entrada não acompanhada, mas risco estrutural depende de Q10 e Q12; Q13 pode ser sólido.

### P12 — Variantes de não sei
Fonte: 7.4B. Frases frágeis de Q7, Q11, Q14, Q15, Q17, Q20, Q22, Q23 e Q24 não distinguem todas as alternativas frágeis, podendo afirmar comportamento não relatado.

### P13 — Ordenação incompleta
Fonte: 4.9, 6.2, 7.9. Não há desempate final explícito da atenção estrutural, prioridade global entre camadas para Outros pontos de atenção, nem ordem para escolher múltiplos dados incertos no passo 2.

### P14 — Cenários incompletos
Fonte: 11. Seis perfis fornecem resultados esperados, não um vetor completo de respostas. T1–T10 também têm entradas parciais. Não podem ser executados contra um motor sem completar entradas; não foram inventadas respostas.

### P15 — Textos para revisão
Fonte: 7.1–7.4. Todas as marcações (novo, para revisão) permanecem identificadas; aprovação editorial pendente antes de implementar esses textos.

### P16 — Decisões de privacidade
Fonte: 8. Operadores, bases legais, prazos de retenção, canais, acesso, tratamento por IA, incidentes e avaliação de impacto precisam de definições e validação jurídica antes do lançamento.

### P17 — Subcausa por índice
Fonte: 4.2, 5. A classificação geral permite fragilidade por índice sem pergunta frágil (por exemplo, só atenção não alcança 60%, mas combinações com perguntas frágeis de peso 2 em Conversão podem alcançar). A tabela diz que Q17 e Q20 só são secundários, enquanto 6.2 os admite como subcausas principais; precedência não explicitada.

### P18 — Amostra de 3 a 4
Fonte: 2/Q10, 4.2, 5. Q10 tem nível ajustado atenção, inclusive sólido e frágil. Com Q12 frágil, o índice estrutural chega a 70%; falta confirmar se o teto de atenção limita apenas Q10 ou toda a categoria.

### P19 — Desvios e ciência
Fonte: 0, 9. Seção 0 registra decisões revertida/substituída/aplicada por padrão e necessidade de ciência, mas não contém evidência da ciência ou aprovação posterior.

### P20 — Secundários na visão geral
Fonte: 4.8, 7.1. A linha Hoje deve incluir secundários segundo 4.8; os templates 7.1 não especificam como anexá-los. Preservado sem inventar formato.

### P21 — Primeira ação de atenção
Fonte: 7.4, 7.9. Várias frases de atenção não têm trecho vale nem primeira ação própria. Passo 1 exige primeira ação; o fallback é previsto só quando nenhum achado existe.

### P22 — Atenção estrutural versus risco
Fonte: 4.9, 7.1. Não está explícito se uma pergunta em atenção numa categoria frágil pode ocupar Atenção estrutural, nem como excluir achados já usados em Em risco dessa linha.

### P23 — Personalização por perfil
Fonte: 2/Q1. Q1 define tom dos textos e tipo de público, mas a fonte não fornece variantes B2B/B2C nem um mapeamento de personalização. Nenhum texto foi inventado.

## Limites da validação
Os testes desta etapa validam a integridade da base e a fidelidade à fonte; não executam os cenários contra um motor inexistente. Nenhuma ambiguidade foi resolvida.
