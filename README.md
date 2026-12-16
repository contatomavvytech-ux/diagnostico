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

As respostas são armazenadas temporariamente no navegador do usuário. Não há login, pagamento ou envio para serviços externos nesta entrega.

O relatório `.lovable/reviews/implementation-audit.md` registra as divergências pré-existentes entre parte dos dados estruturados e a especificação v3.1 preservada no repositório.
