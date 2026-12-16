# Diagnóstico de Aquisição Digital

Aplicação web com página inicial, questionário adaptativo e relatório produzido pelo motor determinístico incluído no projeto.

## Executar localmente

Com Bun:

```bash
bun install
bun run dev
```

Com Node.js e pnpm, caso Bun não esteja disponível:

```bash
pnpm install --lockfile=false
pnpm run dev
```

O servidor informa o endereço local após iniciar. Para validar a versão de produção:

```bash
bun run test
bun run build
bun run lint
```

As respostas do questionário são armazenadas no navegador. A página inicial coleta nome, e-mail e WhatsApp antes de encaminhar para o checkout. Configure `VITE_CHECKOUT_URL` com o link de pagamento do gateway no ambiente de implantação. Sem essa variável, o formulário avisa que o checkout ainda não está conectado. Os dados preenchidos ficam apenas na sessão do navegador; ainda não são enviados ao servidor nem pré-preenchidos no gateway.

O checkout ainda não confirma pagamentos nem libera o questionário com base em uma confirmação do gateway. Para produção, conecte a confirmação de pagamento no servidor e use essa confirmação para autorizar o acesso; um retorno visual do checkout no navegador não comprova pagamento.

O relatório `.lovable/reviews/implementation-audit.md` registra as divergências pré-existentes entre parte dos dados estruturados e a especificação v3.1 preservada no repositório.
