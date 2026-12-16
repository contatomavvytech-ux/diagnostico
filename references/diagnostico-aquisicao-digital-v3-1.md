# Diagnóstico de Aquisição Digital: versão 3.1 (especificação para implementação)

Consolida as 17 decisões aprovadas na auditoria final, sobre a versão 2. Itens marcados com **(novo, para revisão)** são textos redigidos nesta versão e precisam de aprovação antes da implementação.

---

## 0. O que mudou em relação à versão 2

**Versão 3.1, correções da verificação:** (1) frases próprias para respostas frágeis fora do gargalo (seção 7.4B); (2) linha "Hoje" com atenção operacional; (3) regra do passo 3 quando só há atenção; (4) ordem do passo 1 explicitada; (5) combinação de Gestão com Q21 em atenção; (6) risco de origem desconhecida (Q10, "não sei"); (7) frase de atenção de Q10 reescrita para ser acionável. A seção 11 traz os testes de aceitação.

**Decisões aplicadas (1 a 17):** todas, com os desvios explicados abaixo.

**Desvios em relação ao que foi aprovado (precisam de ciência):**

1. **Decisão 8 revertida (Q7 volta ao índice).** A decisão 2 exige pelo menos duas perguntas pontuadas por camada. Sem Q7, a camada Oferta operacional fica só com Q9, e uma resposta frágil a daria 100%. Mantive Q7 no índice e criei um bloco de gargalo próprio para ela, o que resolve o problema de texto apontado na decisão 8.
2. **Decisão 13 substituída (Q18-A removida).** Para aplicar Q18-A independentemente de Q4, seria preciso uma pergunta de roteamento a mais. Em vez disso, Q18 passou a cobrir conversas, propostas e compras não finalizadas. Assim, a mesma pergunta serve a modelos com e sem atendimento humano.
3. **Decisão 12 respondida pelo padrão.** Você não recebeu recomendação específica nessa decisão. Apliquei: "não sei" em Q21 é frágil em qualquer caso. Quem não tem cálculo pode informar uma estimativa, que é atenção.

**Ajustes de consistência que surgiram na consolidação:**

- Q10 ganhou uma pergunta de contagem (Q10a), para aplicar a amostra mínima sem depender de interpretação.
- Q22 ganhou uma pergunta de volume (Q22a), para aplicar a regra de frequência por volume.
- A Captação foi dividida em duas camadas de leitura: Captação (Q11 e Q13) e Presença digital (Q14 e Q15). A ordem causal fica Oferta → Captação → Presença → Conversão.

**Total:** 25 perguntas no fluxo completo. Duas delas (Q10a e Q22a) são de contagem, não pontuam.

---

## 1. Instrumento

- **Produto:** diagnóstico de aquisição digital, R$ 37. Entrada do ecossistema.
- **Público:** empresários e prestadores de serviço de qualquer segmento. Não pressupõe site, anúncios, redes sociais ou equipe comercial.
- **Formato:** alternativas fechadas, sobre comportamentos recentes (últimos três meses, salvo indicação).
- **Resultado:** duas camadas. O **gargalo operacional** é dano que já acontece. Os **riscos estruturais** são exposições futuras, como dependências e falta de informação.
- **Limite declarado:** diagnostica práticas e clareza. Não mede resultado financeiro nem o mercado.

---

## 2. Perguntas

Cada alternativa traz seu nível: sólido, atenção ou frágil. Os pesos são de 1 a 3.

### 2.1 Perfil (não pontuam)

**Q1.** Como sua empresa vende?
- Para outras empresas (B2B)
- Para o consumidor final (B2C)
- Para os dois

*Uso:* tom dos textos e tipo de público.

**Q2.** Qual é o ticket médio da sua venda?
- Até R$ 300
- De R$ 300 a R$ 3.000
- De R$ 3.000 a R$ 30.000
- Acima de R$ 30.000
- Varia tanto que não há média

*Uso:* interpretação do custo em Q21. Se a resposta for "varia tanto", a leitura do custo é feita venda a venda. As faixas são provisórias e serão calibradas na validação.

**Q3.** Quanto tempo leva, em média, do primeiro contato até o fechamento?
- Até uma semana (ciclo curto)
- De uma a quatro semanas (ciclo médio)
- Mais de um mês (ciclo longo)

*Uso:* janela de Q10 (seis meses no ciclo longo) e leitura de Q16 e Q22.

**Q4.** Quem atende e fecha as vendas hoje?
- Eu mesmo
- Eu e outras pessoas, sem função comercial definida
- Uma equipe comercial dedicada
- Ninguém faz o atendimento: o cliente compra sozinho, com ou sem atendimento automatizado

*Uso:* a quarta opção remove Q16 e Q20 do fluxo.

**Q5.** Seus clientes encontram sua empresa pela internet?
- Sim, a maior parte chega por busca, redes sociais ou anúncios
- Sim, uma parte relevante chega assim
- Não, chegam principalmente por outros caminhos

*Uso:* ativa o módulo de presença digital (Q14 e Q15) nas duas primeiras opções.

**Q5B.** Onde está a maior parte dos seus clientes?
- No bairro ou na cidade onde atuo
- Em uma região, com várias cidades
- Em todo o país, de forma remota ou por envio
- Em mais de um país

*Uso:* escopo esperado para Q8 e texto de risco de público.

### 2.2 Oferta e clareza

**Q6 · estrutural · peso 3.** Nos últimos três meses, por que os clientes que fecharam escolheram você?
- Citaram um motivo específico do que eu entrego, e os motivos se repetem: *sólido*
- Citaram motivos diferentes, sem um padrão: *atenção*
- Quase sempre foi preço, mesmo com diferenças claras no meu trabalho: *atenção*
- Quase sempre foi preço, e há pouca diferença que o cliente consiga perceber: *frágil*
- Não sei, porque não pergunto: *frágil*

**Q7 · operacional · peso 1.** Dos contatos novos do último mês, quantos conseguem dizer o que procuram?
- A maioria chega sabendo o que procura: *sólido*
- Muitos precisam de explicação, mas conseguem dizer o que procuram: *atenção*
- Muitos não conseguem dizer, mesmo depois da explicação: *frágil*
- Não tenho como avaliar: *frágil*

**Q8 · estrutural · peso 2.** Nos últimos três meses, você recusou ou deixou de atender algum contato por não ser o público que quer atender?
- Sim, com uma regra clara para recusar contatos fora do perfil: *sólido*
- Atendo dentro de um escopo definido e recuso o que está fora: *sólido*
- Sim, mas decido caso a caso, sem critério: *atenção*
- Não, atendo qualquer contato, sem recorte: *atenção*
- Não sei dizer: *frágil*

**Q9 · operacional · peso 2.** Quando um cliente pede proposta ou quer comprar, o que é combinado fica claro para os dois lados?
- Sim: a proposta tem escopo e preço claros, padrão ou sob medida: *sólido*
- Costumo ter dúvidas sobre escopo ou preço, e elas aparecem com frequência: *atenção*
- O combinado não fica registrado por escrito: *frágil*
- Não sei dizer: *frágil*

### 2.3 Captação de demanda

**Q10 · estrutural · peso 3.** Dos clientes que fecharam no período, qual parte veio da origem que mais trouxe clientes?

*Passo prévio, Q10a:* quantos clientes fecharam no período? (1 a 2 · 3 a 4 · 5 ou mais · não sei)

- Menos da metade: *sólido*
- De metade a menos de 80%: *atenção*
- 80% ou mais, inclusive quando todos vieram de uma origem só: *frágil*
- Não sei de onde vieram: *frágil*

*Regra de amostra:*
- **Q10a em 1 a 2, ou em "não sei":** Q10 não pontua. A camada Captação estrutural fica sem leitura, e o resultado diz que não há dados suficientes para avaliar a origem.
- **Q10a em 3 a 4:** o nível máximo é atenção. Frágil vira atenção, e sólido também vira atenção. O texto usa "nas suas últimas [n] vendas".
- **Q10a em 5 ou mais:** critério completo.
- **Indicações:** indicações de uma mesma pessoa ou empresa contam como uma origem. Isso é limitação declarada.

**Q11 · operacional · peso 2.** Nos últimos seis meses, como foi o volume de contatos novos?
- Estável ou crescente, sem quedas grandes: *sólido*
- Oscilou bastante, com meses quase sem contatos: *atenção*
- Caiu e não voltou ao nível anterior: *frágil*
- Não acompanho esse volume: *frágil*

*Caso especial:* se a queda foi reduzida de propósito, com critério escrito, para priorizar capacidade, margem ou qualidade, a resposta é sólida. Se Q20 estiver frágil, essa opção não é aceita como sólida e vira atenção.

**Q12 · estrutural · peso 2.** Como são planejadas as ações para atrair clientes (anúncios, conteúdo, parcerias, eventos, prospecção)?
- Ações planejadas para o período, com metas e acompanhamento: *sólido*
- Ações definidas, mas sem metas claras: *atenção*
- Não faço ações intencionais; a demanda aparece sozinha: *atenção*
- Ações pontuais, quando sobra tempo ou dinheiro: *frágil*

**Q13 · operacional · peso 2.** Quando sua principal fonte de contatos diminui, como você percebe e reage?
- Percebo rápido e já tenho alternativas testadas: *sólido*
- Percebo, mas leva semanas para reagir: *atenção*
- Só percebo quando a queda já pesa no caixa ou na agenda: *frágil*
- Não acompanho a entrada de contatos, então não consigo identificar a queda: *frágil*

### 2.4 Presença digital (subcategoria de Captação; ativa se Q5 for a primeira ou a segunda opção)

**Q14 · operacional · peso 2.** Quando alguém procura sua empresa no Google ou nas redes, o que encontra?
- Informações atualizadas: o que você faz, como contratar ou comprar e um caminho para falar com você: *sólido*
- Informações, mas incompletas ou desatualizadas: *atenção*
- Pouco material, sem deixar claro o que você faz: *frágil*
- Não sei o que aparece: *frágil*

**Q15 · operacional · peso 2.** Em quais canais em que sua empresa aparece há um caminho para falar com você?
- Todos os canais levam ao mesmo contato principal, claro e visível: *sólido*
- Na maioria dos canais há um caminho de contato, mas não em todos: *atenção*
- Em alguns canais; nos demais, o cliente precisa procurar: *frágil*
- Não sei quais canais têm contato: *frágil*

### 2.5 Conversão e relacionamento

**Q16 · operacional · peso 3.** Nos últimos três meses, em quanto tempo você costuma responder a um contato novo?

A leitura depende do ciclo (Q3):

| Resposta | Ciclo curto | Ciclo médio ou longo |
|---|---|---|
| No mesmo dia útil, em poucas horas | sólido | sólido |
| Em até dois dias úteis | atenção | sólido |
| De três dias úteis a uma semana | frágil | atenção |
| Mais de uma semana, ou quando sobra tempo | frágil | frágil |
| Não acompanho esse tempo | frágil | atenção |

**Q17 · operacional · peso 2.** Existe um caminho com etapas-chave definidas, do primeiro contato até o fechamento?
- Sim, há etapas-chave definidas, e o caminho pode variar conforme o caso: *sólido*
- Há etapas, mas as etapas-chave nem sempre são seguidas: *atenção*
- Não há etapas-chave: cada venda acontece de um jeito: *frágil*
- Não sei dizer: *frágil*

**Q18 · operacional · peso 3.** Nos últimos três meses, o que acontece com os interessados, propostas ou compras que não se concluíram?
- Têm um acompanhamento definido, com data ou gatilho de retorno: *sólido*
- Acompanho alguns, mas sem critério: *atenção*
- Não acompanho: o contato ou a compra se perde: *frágil*
- Não sei quantos ficaram sem retorno: *frágil*

*Substitui a antiga Q18-A.* Cobre conversas, propostas e carrinhos, para que a mesma pergunta sirva a modelos com e sem atendimento humano.

**Q19 · operacional · peso 3.** Quando uma venda ou proposta não se concretiza, você sabe o motivo?
- Sim, registro o motivo e reviso os casos: *sólido*
- Sei o motivo na maioria das vezes, mas não registro: *atenção*
- Descubro só quando o cliente comenta: *frágil*
- Não tenho como saber: *frágil*

**Q20 · operacional · peso 2.** Antes de montar uma proposta, você verifica se o pedido está dentro do que você atende?
- Sim, sempre, com critérios definidos para aceitar ou recusar: *sólido*
- Em cotações, acompanho as propostas enviadas e o motivo de cada perda: *sólido*
- Atendo todos os pedidos da mesma forma: *atenção*
- Raramente verifico, e acabo montando proposta para pedidos que não cabem: *frágil*
- Não tenho esse critério: *frágil*

### 2.6 Gestão e mensuração (todas estruturais)

**Q21 · estrutural · peso 3.** Você sabe quanto custa, em média, conquistar um cliente novo, incluindo o tempo de quem prospecta e faz propostas?
- Sim, calculo com base em registros de gastos e de tempo: *sólido*
- Tenho uma estimativa aproximada, sem cálculo: *atenção*
- Sei quanto gasto em captação, mas não considero o tempo nem relaciono com os clientes: *atenção*
- Não sei: *frágil*

*Uso:* a pontuação mede se a empresa conhece o custo, não se o custo é alto. A leitura do valor depende do ticket (Q2) e fica no texto. Quem não tem gasto direto de captação calcula pelo tempo, e a opção de estimativa cobre esse caso.

**Q22 · estrutural · peso 2.** Com que frequência você analisa os números de captação e vendas?
- Semanalmente ou mais: *sólido*
- Mensalmente: *sólido* se o volume for baixo (Q22a) ou o ciclo for longo (Q3); *atenção* nos demais casos
- Só quando algo muda ou aparece um problema: *frágil*
- Raramente ou nunca: *frágil*

*Passo prévio, Q22a:* quantos contatos novos chegam por mês, em média? (até 20 · mais de 20 · não sei)

*Limite de volume baixo:* até 20 contatos por mês. **(hipótese a validar)** Com "não sei", a regra usa apenas o ciclo.

**Q23 · estrutural · peso 2.** Se alguém pedisse agora os números do último mês (contatos, origens e vendas), você conseguiria responder sem montar nada na hora?
- Sim, com registro pronto: *sólido*
- Sim, mas preciso juntar informações de mais de um lugar: *atenção*
- Só em parte, com estimativas: *frágil*
- Não consigo responder: *frágil*

**Q24 · estrutural · peso 2.** Quando um canal ou uma ação para de dar resultado, o que você faz?
- Tenho um critério definido, com prazo e número, e aplico: *sólido*
- Tenho um critério, mas nem sempre aplico: *atenção*
- Não testo canais novos, mas revejo os atuais: *atenção*
- Decido pelo que sinto naquele momento: *frágil*
- Não reviso os atuais: *frágil*

---

## 3. Roteamento

- **Q4 = quarta opção:** Q16 e Q20 não se aplicam. A Conversão fica com Q17 (peso 2), Q18 (peso 3) e Q19 (peso 3), com peso total 8. Atende o mínimo de duas perguntas pontuadas.
- **Q5 = terceira opção:** o módulo de presença não se aplica. Captação fica com Q10, Q11, Q12 e Q13.
- **Q3 = ciclo longo:** Q10 usa janela de seis meses. Q22 aceita "mensalmente" como sólido.
- **Q10a em 1 a 2, ou "não sei":** Q10 não pontua. Captação estrutural fica sem leitura.
- **Q16:** usa a tabela por ciclo (Q3).
- **Q21:** a interpretação do valor usa Q2.
- **Q1, Q2, Q5B, Q10a e Q22a:** não pontuam. Afetam texto e regra de amostra ou volume.
- **"Não se aplica"** só existe por roteamento. Não é opção nas perguntas centrais.

---

## 4. Pontuação e classificação

### 4.1 Escala e índice

- **Níveis:** sólido = 0, atenção = 1, frágil = 2.
- **Índice de cada camada ou subcategoria:** soma de (peso × nível) das perguntas aplicáveis e respondidas, dividida por (2 × soma dos pesos), em porcentagem.
- **Cálculo em inteiros:** frágil pelo índice quando 5 × soma ≥ 3 × (2 × soma dos pesos). Equivale a 60%.
- **Pesos:** 3 em Q6, Q10, Q16, Q18, Q19 e Q21. Peso 1 em Q7. Peso 2 nas demais.

### 4.2 Nível de cada camada ou subcategoria

- **Frágil:** há pergunta de peso 3 frágil, ou o índice é de 60% ou mais.
- **Atenção:** não há frágil pelas regras anteriores, mas há ao menos uma resposta em atenção ou frágil.
- **Sólido:** todas as respostas são sólidas.
- **Sem leitura:** menos de duas perguntas pontuadas. Não gera diagnóstico. O resultado diz quais dados faltam.

### 4.3 Camadas e subcategorias

- **Operacional:** Oferta (Q7 e Q9), Captação (Q11 e Q13), Presença digital (Q14 e Q15), Conversão (Q16, Q17, Q18, Q19 e Q20).
- **Estrutural:** Oferta (Q6 e Q8), Captação (Q10 e Q12), Gestão (Q21 a Q24).

### 4.4 Gargalo operacional principal

- É a primeira camada ou subcategoria, na ordem **Oferta → Captação → Presença → Conversão**, com nível frágil operacional.
- Gestão não entra nessa camada.
- A **subcausa** é a pergunta frágil de maior prioridade dentro da camada, na ordem da seção 5.2.

### 4.5 Sintomas

- São frágeis operacionais de camadas a jusante do principal.
- Recebem a frase de sintoma (seção 7.6). Não têm bloco próprio.

### 4.6 Secundários operacionais

- Até dois frágeis de outra pergunta da mesma camada principal, na ordem de prioridade.
- Exemplo: se Conversão é o principal pela Q18, uma Q19 frágil aparece como secundário. Se a Q16 também for frágil, ela entra como o segundo secundário.

### 4.7 Riscos estruturais

- Aparecem só quando frágeis. Atenção estrutural nunca é risco.
- Até dois riscos, por **categoria** (Oferta, Captação ou Gestão).
- **Ordem:** (1) peso da pergunta frágil de maior peso; (2) índice da categoria; (3) ordem fixa: Oferta, Captação, Gestão.
- **Subcausa de cada categoria:** Oferta: Q6, depois Q8. Captação: Q10, depois Q12. Gestão: Q21, depois Q23, Q24 e Q22.

### 4.8 Linha "Hoje"

- Mostra só o gargalo operacional principal, com seus secundários.
- Se não houver gargalo operacional, mostra o ponto de atenção operacional mais relevante, com o rótulo "atenção".
- Se não houver nem um nem outro, mostra a frase padrão: "Não há gargalo operacional nem ponto de atenção operacional relevante nas respostas."

### 4.9 Atenção estrutural e lista de pontos de atenção

- **Linha "Atenção estrutural":** mostra a atenção estrutural mais relevante, ordenada pelo peso da pergunta e pelo índice.
- **Lista "Outros pontos de atenção":** até três itens, de qualquer camada, que não aparecem em outra linha. Ordem: operacional antes de estrutural; depois, peso da pergunta; depois, ordem de prioridade.
- Uma resposta frágil que não virou gargalo nem risco usa a frase de atenção da sua pergunta (seção 7.4). Não existe frase separada para frágil.

### 4.10 Inconclusivo

- Uma camada ou subcategoria sem leitura (menos de duas perguntas pontuadas) não gera diagnóstico. O resultado diz o que falta.
- "Não sei" não é inconclusivo. É um achado.

### 4.11 Checagens de consistência

Não alteram a pontuação. Mudam o texto.

- **Q10 com "não sei de onde vieram", e Q23 com registro pronto:** aviso de origem (seção 7.7).
- **Q21 sólido e Q23 com "não consigo responder":** aviso de custo e registro (seção 7.7).
- **Q23 frágil:** frase de conexão antes dos próximos passos (seção 7.7).

---

## 5. Acionamento: quando cada resposta vira atenção, gargalo ou risco

Regra geral: uma resposta frágil **sozinha** só vira gargalo ou risco se for de peso 3, ou se a camada chegar a 60%.

| Pergunta | Peso | Camada | Frágil sozinha | Vira gargalo ou risco quando |
|---|---|---|---|---|
| Q6 | 3 | Oferta estrutural | risco | sempre, inclusive com "não sei" |
| Q7 | 1 | Oferta operacional | atenção | com Q9 em atenção ou frágil e Q7 frágil: gargalo (67%) |
| Q8 | 2 | Oferta estrutural | atenção | com Q6 em atenção: risco (70%) |
| Q9 | 2 | Oferta operacional | gargalo (67%) | sempre |
| Q10 | 3 | Captação estrutural | risco | com 5 ou mais fechamentos. Com 3 a 4, no máximo atenção. Com 1 a 2, sem leitura |
| Q11 | 2 | Captação operacional | atenção | com Q13 em atenção ou frágil, e uma delas frágil: gargalo (75%) |
| Q12 | 2 | Captação estrutural | atenção | com Q10 em atenção: risco (70%) |
| Q13 | 2 | Captação operacional | atenção | com Q11 em atenção ou frágil, e uma delas frágil: gargalo (75%) |
| Q14 | 2 | Presença operacional | atenção | com Q15 em atenção ou frágil, e uma delas frágil: gargalo (75%) |
| Q15 | 2 | Presença operacional | atenção | igual a Q14 |
| Q16 | 3 | Conversão operacional | gargalo, em "mais de uma semana" (ciclo médio ou longo) ou em frágil de ciclo curto | sempre que frágil |
| Q17 | 2 | Conversão operacional | atenção | só como secundário |
| Q18 | 3 | Conversão operacional | gargalo | sempre |
| Q19 | 3 | Conversão operacional | gargalo | sempre |
| Q20 | 2 | Conversão operacional | atenção | só como secundário |
| Q21 | 3 | Gestão estrutural | risco | sempre |
| Q22 | 2 | Gestão estrutural | atenção | com Q21 frágil já há risco. Sem Q21 frágil: risco com três frágeis entre Q22 e Q24 (67%), ou com duas frágeis e Q21 em atenção (61%) |
| Q23 | 2 | Gestão estrutural | atenção | igual a Q22 |
| Q24 | 2 | Gestão estrutural | atenção | igual a Q22 |

**Resumo:** sete perguntas geram gargalo ou risco sozinhas: Q6, Q9, Q10, Q16, Q18, Q19 e Q21. As demais dependem de combinação.

---

## 6. Estrutura do resultado

### 6.1 Ordem fixa

1. **Visão geral**, em três linhas: **Hoje**, **Em risco** e **Atenção estrutural**.
2. **Principal gargalo operacional:** descrição, evidências, consequência, ações em ordem, o que não fazer ainda e limite da leitura.
3. **Gargalos secundários**, em versão resumida.
4. **Riscos estruturais**, com o formato de bloco de risco.
5. **Outros pontos de atenção**, até três.
6. **Próximos passos**, em três itens.
7. **Fechamento comum.**

### 6.2 Ordem de subcausas quando a camada é o gargalo principal

- **Oferta:** Q9. Se Q9 não estiver frágil, e Q7 estiver, usa o bloco de Q7.
- **Captação:** Q13, depois Q11.
- **Presença digital:** Q14, depois Q15.
- **Conversão:** Q18, depois Q16, Q19, Q17 e Q20.

---

## 7. Textos

### 7.1 Visão geral

**Linha "Hoje"** (apenas operacional)

| Caso | Frase |
|---|---|
| Oferta (Q9 ou Q7 frágil, conforme a regra) | "Hoje, o que é combinado com o cliente nem sempre fica claro, e isso gera dúvidas depois da venda." |
| Captação (Q13 ou Q11) | "Hoje, o ponto que mais pesa está na captação: [a queda não é percebida a tempo / o volume de contatos caiu e não recuperou]." |
| Presença digital (Q14 ou Q15) | "Hoje, o ponto que mais pesa está na presença digital: [quem procura a empresa não entende o que ela faz / falta um caminho claro para falar com a empresa]." |
| Conversão (Q18, Q16, Q19, Q17 ou Q20) | "Hoje, o ponto que mais pesa está depois do primeiro contato: [interessados, propostas ou compras que não se concluíram ficam sem retorno / o primeiro retorno demora / a empresa não sabe por que perde vendas / as vendas não seguem um caminho comum / propostas são montadas para pedidos que não cabem]." |
| Conversão, quando Q4 é a quarta opção e Q18 é frágil | "Hoje, o ponto que mais pesa está depois da escolha do cliente: quem começa a compra e não finaliza não é acompanhado." |
| Sem gargalo e sem atenção operacional | "Não há gargalo operacional nem ponto de atenção operacional relevante nas respostas." |
| Sem gargalo, com atenção operacional | "Não há gargalo operacional grave. Ponto de atenção: [frase de atenção operacional mais relevante, da seção 7.4]." |

**Linha "Em risco"** (apenas estrutural frágil; mostra o primeiro, e os demais estão na seção própria)

| Risco | Frase |
|---|---|
| Escolha baseada só no preço (Q6) | "A escolha dos clientes se apoia principalmente no preço." |
| Falta de informação sobre a escolha (Q6, "não sei") | "Você não tem informação sobre por que os clientes escolhem a empresa." **(novo, para revisão)** |
| Público sem definição (Q8) | "O público não está definido com clareza." |
| Dependência de uma origem (Q10) | "A captação depende de uma única origem." |
| Origem desconhecida (Q10, "não sei") | "Você não sabe de onde vêm os clientes que fecham." **(novo, para revisão)** |
| Captação sem planejamento (Q12) | "A captação não tem planejamento." |
| Custo não conhecido (Q21) | "Você não consegue ver, hoje, quanto custa conquistar um cliente." |
| Dados sem registro (Q23) | "As decisões podem se apoiar em memória, porque o registro ainda não está pronto." |
| Decisões sem critério (Q24) | "Canais podem estar sendo mantidos ou encerrados sem critério." |
| Revisão irregular (Q22) | "Os números só são analisados quando algo muda ou aparece um problema." |
| Nenhum | "Não há riscos estruturais relevantes nas respostas." |

**Linha "Atenção estrutural"**

Mostra a frase de atenção estrutural mais relevante (seção 7.4). Se não houver, mostra: "Não há pontos de atenção estruturais relevantes."

### 7.2 Gargalos operacionais principais

Cada bloco segue o mesmo formato: evidências, consequência, por onde começar, o que não fazer ainda e limite.

> **Oferta: o que é combinado com o cliente não fica claro (Q9)**
>
> **Evidências:** você indicou que [o combinado não fica registrado por escrito / não sabe dizer se fica claro para os dois lados].
>
> **Consequência:** quando escopo e preço não são registrados, a dúvida aparece depois da venda, porque cliente e empresa entendem coisas diferentes. Isso tende a gerar retrabalho e desgaste na relação.
>
> **Por onde começar:**
> 1. Escolher uma única forma de registrar o combinado (proposta, e-mail ou documento simples) e usar em todos os casos, inclusive nos sob medida.
> 2. Incluir em cada proposta três itens: o que está incluído, o que não está e o preço.
> 3. Pedir ao cliente que confirme por escrito o entendimento antes de começar.
>
> **O que não fazer ainda:** criar uma tabela de preços rígida antes de definir o que está incluído em cada caso. Padronizar o preço sem definir o escopo só aumenta as dúvidas.
>
> **Limite desta leitura:** depende de como você registra o combinado. Se existe um registro que a ferramenta não vê, o resultado pode subestimar o alinhamento.

> **Oferta: os contatos não conseguem dizer o que procuram (Q7)** **(novo, para revisão)**
>
> **Evidências:** você indicou que [muitos contatos não conseguem dizer o que procuram, mesmo depois de uma explicação / não tem como avaliar isso].
>
> **Consequência:** quando quem procura não sabe o que precisa, a conversa começa do zero e cada contato consome mais tempo, sem garantia de avanço.
>
> **Por onde começar:**
> 1. Escrever, para cada oferta, uma frase com o problema que ela resolve e para quem.
> 2. Usar essa frase na primeira mensagem de qualquer canal.
> 3. Perguntar a necessidade antes de apresentar a oferta.
>
> **O que não fazer ainda:** ampliar tráfego antes de a frase estar escrita e testada.
>
> **Limite desta leitura:** depende de quem responde perceber o que o contato já sabe. Pode haver uma diferença entre o que você acredita que é claro e o que o cliente entende.

> **Captação: a queda de um canal só é percebida tarde (Q13)**
>
> **Evidências:** você indicou que [só percebe a queda quando ela já pesa no caixa ou na agenda / não acompanha a entrada de contatos, então não consegue identificar a queda].
>
> **Consequência:** a reação chega quando o volume já foi afetado. Sem um sinal precoce, a empresa perde semanas que poderiam ser usadas para recompor a entrada de contatos.
>
> **Por onde começar:**
> 1. Definir um número de referência de contatos novos por semana, com base no que você já tem, e um limite que sinaliza queda.
> 2. Conferir esse número toda semana, no mesmo dia.
> 3. Quando o limite for atingido, decidir em até uma semana entre revisar o canal que caiu e ativar uma alternativa.
>
> **O que não fazer ainda:** criar um canal novo sem antes entender por que o atual caiu.
>
> **Limite desta leitura:** o sinal depende de você contar os contatos. Se a queda for sazonal, o limite precisa considerar isso.

> **Captação: o volume de contatos caiu e não recuperou (Q11)**
>
> **Evidências:** você indicou que o volume [caiu e não voltou ao nível anterior / não é acompanhado].
>
> **Consequência:** sem entrada de contatos, uma oferta boa e um atendimento rápido têm pouco o que trabalhar.
>
> **Por onde começar:**
> 1. Identificar quando a queda começou e o que mudou naquele período: canal, oferta, concorrência ou sazonalidade.
> 2. Verificar se algum canal que trazia contatos foi interrompido.
> 3. Se a causa for interna, recuperar esse canal antes de criar um novo.
>
> **O que não fazer ainda:** trocar de canal por impulso. Trocar uma dependência por outra não resolve.
>
> **Limite desta leitura:** a ferramenta não vê o mercado. Confirme com dados externos antes de concluir que a causa é interna.
>
> *Variante "não acompanho o volume":* a primeira ação vira contar os contatos novos por semana durante quatro semanas, para ter uma base.

> **Presença digital: quem procura a empresa não entende o que ela faz (Q14)**
>
> **Evidências:** quando alguém procura sua empresa, [encontra pouco material que mostre o que você faz / você não sabe o que aparece].
>
> **Consequência:** quem procura pela internet decide com base no que vê primeiro. Se não entende a oferta, tende a seguir para outra opção sem entrar em contato.
>
> **Por onde começar:**
> 1. Buscar o nome da empresa e os termos que um cliente usaria, e anotar o que aparece.
> 2. Escrever, em uma frase, o que você faz, para quem e como contratar. Colocar essa frase no lugar mais visível de cada canal.
> 3. Corrigir informações desatualizadas antes de criar qualquer material novo.
>
> **O que não fazer ainda:** investir em tráfego para levar pessoas a uma presença que não explica a oferta.
>
> **Limite desta leitura:** avalia o que você relatou ver, não a qualidade real de cada canal.
>
> *Variante "não sei o que aparece":* a primeira ação vira a tarefa principal, porque descobrir o que aparece é o passo inicial.

> **Presença digital: falta um caminho claro para falar com a empresa (Q15)**
>
> **Evidências:** você indicou que [o contato existe só em alguns canais / você não sabe quais canais têm contato].
>
> **Consequência:** quem decidiu procurar e não encontra um caminho claro costuma desistir antes de perguntar. Esses contatos perdidos normalmente não aparecem em nenhum número.
>
> **Por onde começar:**
> 1. Listar todos os canais em que a empresa aparece e marcar quais levam ao mesmo contato principal.
> 2. Escolher um contato principal, claro, e repeti-lo em todos os canais.
> 3. Durante uma semana, verificar se os contatos que chegam por cada canal recebem resposta.
>
> **O que não fazer ainda:** criar novos canais antes de garantir que os atuais levam a um contato claro.
>
> **Limite desta leitura:** aponta o risco de perda, não o volume de clientes perdidos.

> **Conversão: interessados, propostas ou compras não concluídas ficam sem retorno (Q18)**
>
> **Evidências:** você indicou que [não acompanha quem não concluiu, e o contato se perde / não sabe quantos ficaram sem retorno].
>
> **Consequência:** parte das oportunidades já conquistadas pode se perder por falta de retorno, e não por falta de interesse. São contatos que já custaram esforço para surgir.
>
> **Por onde começar:**
> 1. Listar os interessados, propostas ou compras das últimas quatro semanas que não se concluíram, com a data do último contato.
> 2. Definir um próximo passo e uma data de retorno para cada um, com um responsável.
> 3. Revisar essa lista uma vez por semana, por 30 minutos.
>
> **O que não fazer ainda:** criar um novo canal para gerar interessados antes de tratar os que já estão na lista.
>
> **Limite desta leitura:** não mede quantos desses retornos gerariam venda. Mede a falta de próximo passo, que é um problema de processo.
>
> *Variante para quem compra sozinho (Q4 na quarta opção):* a evidência vira "você não acompanha quem começou a compra e não finalizou". As ações passam a ser: identificar em qual etapa da compra as pessoas param; verificar se algum motivo aparece em mensagens ou avaliações recentes; corrigir a etapa de maior atrito antes de criar campanhas.

> **Conversão: o primeiro retorno demora mais do que o cliente espera (Q16)**
>
> **Evidências:** você indicou que [o primeiro retorno costuma levar mais de uma semana, ou quando sobra tempo / não acompanha esse tempo].
>
> **Consequência:** quem está comparando opções tende a seguir com quem responde primeiro. Com retorno lento, a empresa pode perder o contato antes da primeira conversa.
>
> **Por onde começar:**
> 1. Definir um prazo de primeiro retorno, em horas úteis, e deixá-lo visível para quem atende.
> 2. Criar uma mensagem padrão de primeiro contato, que confirme o recebimento e informe o próximo passo.
> 3. Medir por duas semanas o tempo real de resposta, para comparar com o prazo definido.
>
> **O que não fazer ainda:** contratar ou terceirizar atendimento antes de medir quanto tempo leva hoje. O problema pode ser de organização, não de volume.
>
> **Limite desta leitura:** mede o tempo, não a qualidade da resposta. Um retorno rápido, mas vago, também pode não converter.

> **Conversão: a empresa não sabe por que perde vendas (Q19)**
>
> **Evidências:** você indicou que [só descobre o motivo quando o cliente comenta / não tem como saber o motivo de uma venda que não se concretizou].
>
> **Consequência:** sem registrar o motivo, o mesmo problema pode se repetir sem ser percebido. A empresa perde oportunidades e pode não aprender com elas.
>
> **Por onde começar:**
> 1. Criar uma lista curta de motivos de perda, com cinco ou seis opções, como preço, prazo, escopo, desistência ou escolha de outro fornecedor.
> 2. Registrar um motivo em cada venda perdida, no momento da perda.
> 3. Revisar as perdas uma vez por mês e identificar o motivo mais frequente.
>
> **O que não fazer ainda:** mudar a proposta ou o preço com base em uma perda isolada. Espere o padrão aparecer nas revisões.
>
> **Limite desta leitura:** depende de o cliente dizer o motivo. Respostas educadas podem esconder a causa real.

> **Conversão: cada venda acontece de um jeito (Q17)**
>
> **Evidências:** você indicou que [cada venda acontece de um jeito / não sabe dizer se existem etapas-chave].
>
> **Consequência:** sem etapas-chave comuns, não é possível saber onde o cliente trava. O resultado depende da memória e da atenção de quem atende naquele dia.
>
> **Por onde começar:**
> 1. Desenhar as etapas-chave que as vendas mais frequentes seguem, em no máximo cinco etapas.
> 2. Para cada etapa, definir o que precisa acontecer para o cliente avançar.
> 3. Registrar, por um mês, em qual etapa cada oportunidade está.
>
> **O que não fazer ainda:** automatizar o processo antes de ter as etapas escritas e testadas em casos reais.
>
> **Limite desta leitura:** as etapas desenhadas são um ponto de partida. Os casos reais mostram se elas funcionam.
>
> *Variante "não sei dizer":* a primeira ação vira entender como foram as últimas cinco vendas, do primeiro contato ao fechamento.

> **Conversão: propostas são montadas para pedidos que não cabem no que você atende (Q20)**
>
> **Evidências:** você indicou que [raramente verifica se o pedido cabe no que atende, e acaba montando propostas para pedidos que não cabem / não tem um critério para essa verificação].
>
> **Consequência:** tempo de proposta é um recurso escasso. Gastá-lo com pedidos que não cabem reduz o tempo disponível para os que cabem.
>
> **Por onde começar:**
> 1. Escrever três critérios para aceitar um pedido: o que você atende, em que prazo e com que capacidade.
> 2. Fazer essas três perguntas no primeiro contato, antes de qualquer proposta.
> 3. Registrar, por um mês, quantos pedidos foram recusados pelo critério e por qual motivo.
>
> **O que não fazer ainda:** recusar pedidos por impressão. Use os critérios escritos e revise-os com base no registro.
>
> **Limite desta leitura:** não avalia se os pedidos recusados seriam bons negócios. Indica apenas que a triagem não existe ou não é usada.

### 7.3 Riscos estruturais

Todos os blocos de risco trazem a linha **"O que as respostas mostram / O que precisa ser confirmado"**, que separa o demonstrado da hipótese.

> **Risco estrutural: a escolha do cliente se apoia principalmente no preço (Q6)**
>
> **O que as respostas mostram:** os clientes que fecham escolhem sobretudo pelo preço, e você não identifica uma diferença que eles percebam.
>
> **O que precisa ser confirmado:** se a diferença existe e não chega ao cliente, ou se ela de fato não existe.
>
> **Por que importa:** a empresa fica dependente da comparação por preço, o que tende a pressionar a margem quando surge uma opção mais barata. Isso não significa que a operação esteja falhando hoje.
>
> **Como reduzir a exposição:**
> 1. Perguntar a três ou quatro clientes recentes por que escolheram você, e anotar as palavras que usaram.
> 2. Escrever uma frase que descreva a diferença como o cliente a percebe, não como você imagina.
> 3. Usar essa frase no primeiro contato e na proposta por um mês.
>
> **O que não fazer ainda:** reduzir o preço para ganhar volume antes de entender o que o cliente valoriza.
>
> **Limite desta leitura:** não avalia margem nem preço de mercado.

> **Risco estrutural: você não tem informação sobre por que os clientes escolhem a empresa (Q6, "não sei")** **(novo, para revisão)**
>
> **O que as respostas mostram:** você não pergunta aos clientes por que fecharam.
>
> **O que precisa ser confirmado:** se existe um motivo de escolha que a empresa já percebe, mas não registra.
>
> **Por que importa:** sem saber o motivo da escolha, a empresa não sabe o que proteger nem o que comunicar, e fica mais exposta à comparação por preço.
>
> **Como reduzir a exposição:**
> 1. Perguntar a três ou quatro clientes recentes por que escolheram você.
> 2. Anotar as palavras que usaram.
> 3. Repetir a pergunta no fechamento das próximas vendas.
>
> **O que não fazer ainda:** mudar preço ou posicionamento antes de ouvir clientes.
>
> **Limite desta leitura:** depende de os clientes responderem com franqueza.

> **Risco estrutural: o público não está definido com clareza (Q8)**
>
> **O que as respostas mostram:** você [atende qualquer contato, sem recorte / decide caso a caso, sem critério / não sabe dizer quem recusa]. Seus clientes estão [no bairro ou na cidade / em uma região / em todo o país / em mais de um país], e esse recorte não está definido na prática.
>
> **O que precisa ser confirmado:** se o público atual é o que você quer atender, e se ele é lucrativo.
>
> **Por que importa:** sem critério, a empresa pode gastar tempo com contatos fora do público que quer atender, e a comunicação tende a tentar agradar a todos.
>
> **Como reduzir a exposição:**
> 1. Escrever duas frases: quem você atende bem (porte, tipo de necessidade, região) e quem fica fora.
> 2. Usar essas duas frases para perguntar, no primeiro contato, o que a pessoa precisa antes de propor qualquer coisa.
> 3. Registrar por um mês os contatos fora do perfil, para ver o padrão.
>
> **O que não fazer ainda:** restringir o público por impressão. Defina pelo que está registrado e ajuste depois.
>
> **Limite desta leitura:** não indica se o público atual é lucrativo. Confirme com dados de margem e fechamento.

> **Risco estrutural: a captação depende de uma única origem (Q10)**
>
> **O que as respostas mostram:** a origem mais citada concentra a maior parte dos clientes que fecharam no período: [n] vendas, sendo [parte] da mesma origem.
>
> **O que precisa ser confirmado:** se a concentração se repete em outros períodos, ou se é pontual.
>
> **Por que importa:** mesmo funcionando hoje, essa dependência deixa a operação exposta. Uma mudança nessa origem tende a aparecer primeiro no caixa.
>
> **Como reduzir a exposição:** registrar a origem de cada contato por duas semanas, para ver o padrão real. Testar um segundo canal de baixo custo, com prazo e número de contatos definidos antes do teste. Definir o critério para manter, ajustar ou encerrar esse teste.
>
> **O que não fazer ainda:** ampliar investimento em canal novo antes de saber de onde vêm os clientes atuais.
>
> **Limite desta leitura:** com poucas vendas, a concentração pode ser acaso. Por isso, a leitura só existe com cinco ou mais fechamentos.

> **Risco estrutural: você não sabe de onde vêm os clientes que fecham (Q10, "não sei")** **(novo, para revisão)**
>
> **O que as respostas mostram:** você não consegue dizer de onde vieram os clientes que fecharam no período.
>
> **O que precisa ser confirmado:** se a informação existe em outro lugar, como mensagens, planilhas ou o sistema de vendas, mas não está reunida.
>
> **Por que importa:** sem a origem, não há como saber quais ações trazem clientes. Investimento e esforço podem estar indo para o lugar errado.
>
> **Como reduzir a exposição:**
> 1. Registrar a origem de cada novo contato, a partir de hoje, por duas semanas.
> 2. Perguntar aos próximos clientes como conheceram a empresa.
> 3. Ao fim das duas semanas, conferir se é possível dizer de onde vieram os últimos fechamentos.
>
> **O que não fazer ainda:** cortar um canal porque não se sabe se ele traz clientes.
>
> **Limite desta leitura:** depende de os registros e as respostas dos clientes refletirem a origem real. Indicações podem aparecer sem o nome de quem indicou.

> **Risco estrutural: a captação não tem planejamento (Q12)**
>
> **O que as respostas mostram:** você [faz ações pontuais, quando sobra tempo ou dinheiro] e [só percebe a queda quando ela pesa / não acompanha a entrada de contatos].
>
> **O que precisa ser confirmado:** se há ações que funcionam sem planejamento formal.
>
> **Por que importa:** sem planejamento, a captação depende de momentos favoráveis, e fica difícil saber o que funciona.
>
> **Como reduzir a exposição:** escolher duas ações para o próximo mês, com responsável, data e número de contatos esperado definido antes. No fim do mês, decidir quais continuam.
>
> **O que não fazer ainda:** multiplicar frentes antes de ter duas rodando com acompanhamento.
>
> **Limite desta leitura:** se o setor tem demanda sazonal, o planejamento deve considerar isso.

> **Risco estrutural: você não consegue ver, hoje, quanto custa conquistar um cliente (Q21)**
>
> **O que as respostas mostram:** você não tem um cálculo do custo de conquistar um cliente, incluindo o tempo de quem prospecta. Com um ticket na faixa [Q2], esse número é a base para decidir quanto investir em captação.
>
> **O que precisa ser confirmado:** se o custo atual é alto ou aceitável para o seu tipo de venda.
>
> **Por que importa:** sem o custo, não há como saber se uma ação de captação vale a pena. Uma ação pode trazer volume e, mesmo assim, consumir a margem.
>
> **Como reduzir a exposição:**
> 1. Somar, por um mês, tudo o que foi gasto para atrair contatos: anúncios, materiais, parcerias e o tempo de quem prospecta.
> 2. Dividir esse total pelo número de clientes novos no mesmo período.
> 3. Repetir o cálculo por mais dois meses, para ver se o número se sustenta.
>
> **O que não fazer ainda:** cortar ou ampliar investimentos com base em um cálculo de um único mês.
>
> **Limite desta leitura:** o resultado depende de registrar gastos e tempo. Estimativas grosseiras podem levar a conclusões erradas.

> **Risco estrutural: as decisões podem se apoiar em memória, porque o registro não está pronto (Q23)**
>
> **O que as respostas mostram:** você [só consegue responder em parte, com estimativas / não consegue responder sem montar nada na hora].
>
> **O que precisa ser confirmado:** se os dados existem em outro lugar e apenas não estão reunidos.
>
> **Por que importa:** sem registro, as decisões tendem a lembrar do que funcionou e esquecer do que não funcionou.
>
> **Como reduzir a exposição:**
> 1. Escolher um único lugar para registrar cada contato novo: origem, data e se virou venda.
> 2. Preencher esse registro por 30 dias, mesmo que de forma simples.
> 3. Ao fim do mês, conferir se é possível responder, sem montar nada, quantos contatos entraram, de onde vieram e quantos viraram venda.
>
> **O que não fazer ainda:** contratar um sistema complexo antes de existir um registro simples que funcione.
>
> **Limite desta leitura:** a ferramenta não vê o registro atual. Se você já tem dados organizados em outro lugar, o problema pode ser de acesso, não de registro.

> **Risco estrutural: canais podem estar sendo mantidos ou encerrados sem critério (Q24)**
>
> **O que as respostas mostram:** você [decide pelo que sente naquele momento / não reviso os canais atuais].
>
> **O que precisa ser confirmado:** se há decisões de canal que deram certo sem critério escrito.
>
> **Por que importa:** sem critério, um canal pode ser mantido por hábito e outro abandonado cedo demais. Os dois erros custam tempo e dinheiro.
>
> **Como reduzir a exposição:**
> 1. Definir, para cada canal ativo, um prazo de avaliação e um número mínimo de contatos ou vendas esperado.
> 2. Escrever as três decisões possíveis (manter, ajustar ou encerrar) e o que cada uma exige.
> 3. Aplicar esse critério na próxima revisão, mesmo que o resultado contrarie a percepção.
>
> **O que não fazer ainda:** encerrar um canal depois de um único mês. O critério precisa de tempo para gerar sinal.
>
> **Limite desta leitura:** o critério depende de dados. Sem registro, a decisão ainda será baseada em impressão, mesmo com regra escrita.

> **Risco estrutural: os números só são analisados quando algo muda ou aparece um problema (Q22)**
>
> **O que as respostas mostram:** você analisa os números [só quando algo muda ou aparece um problema / raramente ou nunca].
>
> **O que precisa ser confirmado:** se o ritmo atual basta para o seu volume e o seu ciclo de venda.
>
> **Por que importa:** quando a análise acontece só em crise, a reação chega tarde e as decisões saem com pressa. Uma revisão regular permite notar a tendência antes do problema.
>
> **Como reduzir a exposição:**
> 1. Marcar uma revisão recorrente, no ritmo do seu volume e do seu ciclo: semanal se o volume é alto, mensal se é baixo.
> 2. Usar sempre o mesmo roteiro de três perguntas: o que mudou, o que trouxe contatos e o que precisa de ajuste.
> 3. Guardar o resultado de cada revisão para comparar com a seguinte.
>
> **O que não fazer ainda:** criar painéis e relatórios elaborados antes de a revisão acontecer com regularidade.
>
> **Limite desta leitura:** não avalia se o ritmo escolhido basta para o seu setor.

### 7.4 Pontos de atenção

Cada pergunta tem uma frase. Ela é usada em atenção e, quando a resposta é frágil e não vira gargalo nem risco, também é usada. Quando a frase traz "vale...", essa parte é a primeira ação exibida.

| Pergunta | Frase de atenção |
|---|---|
| Q6, motivos diferentes | "Os clientes escolhem por motivos diferentes, sem um padrão. Vale identificar o que se repete." **(novo, para revisão)** |
| Q6, preço com diferenças claras | "Você tem diferenças claras, mas elas não chegam ao cliente como motivo de escolha. Vale incluí-las no primeiro contato e na proposta." |
| Q7 | "Muitos contatos precisam de explicação, mas conseguem dizer o que procuram. Vale revisar a primeira mensagem para antecipar essa explicação." |
| Q8, decide caso a caso | "Você decide caso a caso sobre contatos fora do perfil. Vale definir um critério escrito." **(novo, para revisão)** |
| Q8, atende qualquer contato | "Você atende qualquer contato, sem recorte. Vale definir o escopo que você atende de fato." **(novo, para revisão)** |
| Q9 | "Costuma haver dúvidas sobre escopo ou preço. Vale identificar as três perguntas mais comuns e colocar as respostas na proposta." |
| Q10 | "Uma origem concentra boa parte dos clientes que fecharam. Vale registrar a origem de cada novo contato por duas semanas." |
| Q11 | "O volume de contatos oscilou bastante, com meses quase sem entrada." |
| Q12, sem metas | "Há ações definidas, mas sem metas claras para acompanhar." |
| Q12, sem ações intencionais | "A demanda aparece sozinha. Vale definir ao menos uma ação intencional para o próximo período." |
| Q13 | "Você percebe a queda de um canal, mas leva semanas para reagir." |
| Q14 | "O que aparece sobre a empresa está incompleto ou desatualizado." |
| Q15 | "Há um caminho de contato na maioria dos canais, mas não em todos." |
| Q16, ciclo curto | "Você responde em até dois dias úteis. Em uma venda de ciclo curto, vale garantir que nenhum contato fique sem retorno." |
| Q16, ciclo médio ou longo | "Você responde de três dias úteis a uma semana. Vale definir um prazo de primeiro retorno e acompanhá-lo." |
| Q17 | "Há etapas, mas nem sempre as etapas-chave são seguidas. Vale identificar quais são comuns a quase todas as vendas." |
| Q18 | "Você acompanha alguns interessados, propostas ou compras, mas sem critério. Vale definir quais merecem retorno e quando." |
| Q19 | "Você sabe o motivo na maioria das vezes, mas não registra. Vale anotá-lo no momento da perda." |
| Q20 | "Você atende todos os pedidos da mesma forma. Vale definir critérios para os casos que não cabem." |
| Q21, estimativa | "Você tem uma estimativa do custo de aquisição, mas sem cálculo. Vale transformá-la em cálculo com os gastos do último mês." |
| Q21, gasto sem tempo | "Você sabe quanto gasta em captação, mas não considera o tempo de quem prospecta. Vale somar esse tempo ao cálculo." |
| Q22, volume ou ciclo | "Você analisa os números todo mês. Para o seu volume ou ciclo, vale considerar uma revisão semanal." |
| Q23 | "Você consegue responder, mas precisa juntar informações de mais de um lugar. Vale concentrar o registro em um único lugar." |
| Q24, não testo canais novos | "Você tem critério para decidir sobre canais atuais, e pode testar canais novos quando houver oportunidade." **(novo, para revisão)** |
| Q24, critério não aplicado | "Você tem critério para decidir, mas nem sempre o aplica. Vale registrar as decisões para conferir a consistência." |

### 7.4B Frases para respostas frágeis fora do gargalo

Usadas na lista de atenção quando uma resposta frágil não vira gargalo nem risco. Para Q10 com três ou quatro fechamentos, usa-se a frase de atenção, porque o nível máximo é atenção.

| Pergunta | Frase para resposta frágil |
|---|---|
| Q7 | "Muitos contatos não conseguem dizer o que procuram, mesmo depois da explicação. Vale escrever, para cada oferta, o problema que ela resolve e para quem." |
| Q8 | "Não está visível para você quem fica fora do perfil. Vale registrar, por um mês, os contatos que não atende e o motivo." |
| Q11 | "O volume de contatos caiu e não voltou ao nível anterior. Vale identificar quando a queda começou e o que mudou naquele período." |
| Q12 | "As ações para atrair clientes são pontuais, sem planejamento. Vale escolher duas ações para o próximo mês, com responsável e data." |
| Q13 | "Só percebe a queda de um canal quando ela já pesa no caixa ou na agenda. Vale definir um número de referência de contatos por semana." |
| Q14 | "Quem procura a empresa encontra pouco material que mostre o que ela faz. Vale escrever, em uma frase, o que você faz e para quem." |
| Q15 | "Em alguns canais, o cliente não encontra um caminho para falar com a empresa. Vale padronizar um contato principal em todos os lugares." |
| Q17 | "Não há etapas-chave definidas: cada venda acontece de um jeito. Vale desenhar as etapas que as vendas mais frequentes seguem." |
| Q20 | "Propostas são montadas para pedidos que não cabem no que você atende. Vale escrever três critérios para aceitar um pedido." |
| Q22 | "Os números só são analisados quando algo muda ou aparece um problema. Vale marcar uma revisão recorrente, no ritmo do seu volume e do seu ciclo." |
| Q23 | "Responder sobre o último mês exige estimativas. Vale escolher um único lugar para registrar cada contato novo." |
| Q24 | "Canais são mantidos ou encerrados sem critério. Vale definir, para cada canal ativo, um prazo de avaliação e um número esperado." |

### 7.5 Gargalos secundários (resumo)

- **Operacional:** "Em [camada], [evidência da subcausa]. O primeiro passo é [ação 1 da subcausa]. Detalhes no bloco principal."
- **Risco estrutural:** "Em [categoria], há um risco de exposição: [o que as respostas mostram]. Não é um problema hoje, mas vale reduzir a dependência: [ação 1]."

### 7.6 Sintoma

"Parte do que aparece em [camada] pode ser consequência de [o que é combinado / a origem dos contatos / o atendimento]: [evidência]. Antes de ajustar essa etapa, vale revisar a etapa anterior, porque o resultado depende do que chega."

### 7.7 Avisos e frases de conexão

- **Q10 com "não sei de onde vieram", e Q23 com registro pronto:** "Suas respostas sobre a origem dos clientes e sobre o registro não se encaixam. Vale conferir antes de decidir."
- **Q21 sólido e Q23 com "não consigo responder":** "Suas respostas sobre custo e registros não se encaixam. Vale revisar antes de decidir."
- **Q23 frágil, antes dos próximos passos:** "Sem um registro confiável, os demais achados precisam ser confirmados antes de virar decisão."
- **Q10 sem leitura:** "Não há fechamentos suficientes no período para avaliar a origem dos clientes. Esta parte do diagnóstico fica sem leitura."

### 7.8 Fechamento comum (fixo em todos os resultados)

"Este diagnóstico se baseia no que você relatou nas respostas. Ele aponta prioridades, não garante resultados, e as mudanças devem ser confirmadas com os dados da sua operação antes de decisões maiores."

### 7.9 Próximos passos (três itens, sempre nesta ordem)

1. **Esta semana:** a primeira ação de quem aparece primeiro nesta ordem: "Hoje", depois "Em risco", depois "Atenção estrutural", depois "Outros pontos de atenção". Se nenhum existir, usa: "Por um mês, registre cada contato novo: de onde veio e se virou venda."
2. **Antes de decidir:** o dado que as respostas indicaram como incerto, como um "não sei", uma estimativa ou um aviso de consistência. Se não houver nenhum, usa: "Confira o número de contatos e de vendas do último mês."
3. **Ainda não mude:** o "o que não fazer ainda" do gargalo que apareceu em "Hoje". Se "Hoje" só mostrar atenção, que não tem essa linha, usa o do risco exibido em "Em risco". Se nenhum existir: "Mantenha o que está funcionando e repita esta revisão em 30 dias."

Nenhum item cita produtos pagos.

---

## 8. Privacidade e LGPD: requisitos para implementação

**Nota:** este é um mapa de decisões e requisitos, não um parecer jurídico. A conformidade deve ser validada por advogado especializado em LGPD antes do lançamento comercial. Essa validação é obrigatória.

- **Papéis:** a empresa que opera a plataforma é a controladora. Hospedagem, pagamentos, e-mail e, se existir, um provedor de IA são operadores. Cada operador precisa de contrato com cláusulas de proteção de dados.
- **Dados coletados:** separar identificação (nome, e-mail, telefone, empresa, CPF ou CNPJ) das respostas. Respostas sobre o negócio de um empresário individual também são dados pessoais. Coletar só o necessário.
- **Finalidades e bases legais:** gerar o diagnóstico, comunicar produtos e melhorar o modelo. Cada finalidade precisa de base legal própria, e o uso das respostas para validação exige finalidade explícita.
- **Aviso de privacidade** antes do questionário: o que é coletado, para quê, com quem é compartilhado, por quanto tempo e como exercer direitos.
- **Armazenamento e segurança:** local de armazenamento, criptografia em trânsito e em repouso, controle de acesso, registro de acessos e backups.
- **Acesso:** quem vê as respostas. O titular, suporte com motivo registrado e a equipe do produto só em dados agregados. Se um provedor de IA receber respostas, é preciso definir onde elas ficam.
- **Retenção:** prazo para respostas, para dados de conta, para leads não convertidos e para backups, com o destino após o prazo: eliminação ou anonimização real.
- **Direitos do titular:** canal, prazo de resposta, verificação de identidade e o que a exclusão alcança, inclusive backups.
- **Uso das respostas para validação:** exige anonimização real, não apenas remoção do nome. Respostas de empresas específicas podem ser identificáveis pelo contexto.
- **Incidentes:** plano de resposta, com prazos de comunicação à autoridade e aos titulares conforme a LGPD. Verificar os detalhes com o jurídico.
- **Cookies e rastreamento:** consentimento e gestão de preferências.
- **Encarregado e canal de contato** publicados.
- **Relatório de impacto:** avaliar a necessidade, conforme o volume e o uso das respostas.

---

## 9. Histórico de decisões aprovadas

1. Duas camadas de resultado: gargalo operacional e riscos estruturais.
2. Escala de 0 a 2, pesos de 1 a 3, índice mostrado só internamente.
3. Frágil por pergunta de peso 3, ou índice de 60% ou mais. Qualquer resposta em atenção ou frágil leva a camada a pelo menos atenção.
4. Gargalo principal pela ordem Oferta → Captação → Presença → Conversão. Gestão não gera gargalo operacional.
5. Sintomas só a jusante do principal. Secundários operacionais de outra pergunta da mesma camada, até dois.
6. Riscos estruturais só quando frágeis, por categoria, até dois, pelo peso e depois pelo índice.
7. Q10 com amostra mínima: cinco fechamentos para leitura completa.
8. Q5B define o escopo esperado para Q8. *(Q7 voltou ao índice; ver seção 0.)*
9. "Não se aplica" só por roteamento.
10. Q19 com peso 3.
11. Linha "Hoje" só operacional. Atenção estrutural em linha própria.
12. "Não sei" em Q21 é frágil, em qualquer caso.
13. Q4 com nova quarta opção. Q18 cobre também compras não concluídas.
14. Ciclo com três faixas nomeadas: curto, médio e longo.
15. Blocos de risco com a linha "o que as respostas mostram / o que precisa ser confirmado".
16. Gestão estrutural, com texto de visibilidade.
17. Validação de LGPD por advogado especializado antes do lançamento.

---

## 10. O que a validação precisa testar

- **Concordância:** a classificação bate com a percepção do empresário ou de um consultor que conhece a operação?
- **Compreensão:** perguntas e alternativas são entendidas sem explicação?
- **Personalização:** o texto parece escrito para aquela empresa? É o risco principal, conforme a primeira validação manual.
- **Falsos sintomas:** a regra causal aponta sintomas sem relação com o gargalo?
- **Abandono:** em que pergunta as pessoas param?
- **Intenção e compra:** uma pré-venda ou compra real confirma a intenção declarada?
- **Calibração:** limite de 60%, pesos, faixas de ticket, limite de volume em Q22a e a amostra de Q10.
- **Textos de referência:** os resultados escritos manualmente na validação devem servir de padrão para os modelos.

**Limites declarados:** o diagnóstico não é cientificamente validado. Os pesos e limites são hipóteses. Ele aponta prioridades a partir de respostas autodeclaradas, e não substitui análise de dados da operação nem consultoria.


---

## 11. Testes de aceitação

Use estes seis casos para validar a implementação. Cada linha mostra o resultado esperado.

| Perfil | Hoje | Em risco | Atenção estrutural | Passo 1 |
|---|---|---|---|---|
| 1. Advocacia (5 vendas, 80% por indicação) | Sem gargalo e sem atenção operacional | Captação: dependência de origem | Gestão: custo estimado (Q21) | Registrar a origem de cada contato por duas semanas |
| 2. Clínica (Google e WhatsApp) | Conversão: interessados sem retorno | Gestão: custo não conhecido | Oferta: motivos sem padrão (Q6) | Listar os interessados das últimas quatro semanas |
| 3. Fábrica (cotações) | Atenção: prazo de primeiro retorno (Q16) | Oferta: escolha pelo preço | Captação: origem concentrada (Q10) | Definir prazo de primeiro retorno |
| 4. Loja (autoatendimento, anúncios) | Conversão: compras não concluídas sem acompanhamento. Secundário: Q19 | Captação: origem única; Gestão: custo não conhecido | Oferta: preço com diferenças claras | Descobrir em que etapa da compra as pessoas param |
| 5. Consultoria (60% de uma origem) | Sem gargalo e sem atenção operacional | Nenhum | Captação: origem concentrada (Q10) | Registrar a origem de cada novo contato por duas semanas |
| 6. Eletricista (Google e indicação) | Conversão: interessados sem retorno | Gestão: custo não conhecido | Oferta: motivos sem padrão (Q6) | Listar os interessados das últimas quatro semanas |

**Mudança em relação à v3:** o passo 1 da consultoria agora é registrar a origem, e não transformar a estimativa de custo em cálculo. A atenção de Q10 vem antes na ordem de exibição.

**Testes específicos:**

- **T1:** Q13 frágil sem gargalo mostra a frase frágil da seção 7.4B, não a de atenção.
- **T2:** Q10 com "não sei" e cinco ou mais fechamentos gera o risco "origem desconhecida", não o de dependência.
- **T3:** Q10 com três ou quatro fechamentos e 100% numa origem gera atenção, nunca risco.
- **T4:** Q21 em atenção, com Q22 e Q23 frágeis, gera Gestão frágil (61%).
- **T5:** Q4 na quarta opção remove Q16 e Q20 e mantém a Conversão com pelo menos duas perguntas pontuadas.
- **T6:** Q9 frágil sozinha gera gargalo de Oferta.
- **T7:** sem gargalo, mas com atenção operacional, a linha "Hoje" mostra o rótulo de atenção.
- **T8:** resultado só com atenção, sem risco, usa o fallback de "Ainda não mude".
- **T9:** Q23 em "não consigo responder" com Q21 sólido gera o aviso de consistência.
- **T10:** Q14 e Q15 frágeis, com Captação e Oferta sólidas, geram gargalo de Presença, não de Captação.

**Observação:** os perfis 2 e 6 chegam ao mesmo resultado. As evidências são diferentes, mas o diagnóstico é igual. Isso é hipótese a testar na validação, sem mudança de regra agora.
