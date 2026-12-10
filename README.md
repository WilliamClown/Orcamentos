# Orçamento

App Angular para gerar **orçamentos de mão de obra** (ex.: pedreiro) e **produtos/materiais**.

Equipe de agentes (Cursor rules) em [`.cursor/rules/`](.cursor/rules/). Texto de divulgação: [texto-agentes-ia.md](texto-agentes-ia.md).

## App (`web/`)

```bash
cd web
npm install
npm start
```

Abre em `http://127.0.0.1:3847`.

- Menu lateral: Início, Orçamentos, Produtos, Serviços, Relatórios
- Dashboard com KPIs, calendário e radar de construção/inovação
- Assistente local (insights do próprio pipeline, sem API externa)
- Cadastro separado de produtos e de serviços
- Orçamentos com salvar / ver / enviar / alterar / excluir / imprimir
- Após aceitar: converter em pedido ou ordem de compra (trava edição)
- Relatórios de volume e valores
- Dados no navegador (`localStorage`)


```bash
cd web && npm test -- --watch=false
cd web && npm run build
```

## Qualidade

- Todo código: testes unitários
- Todo bugfix: teste de regressão
- Runbook da equipe: [docs/equipe-orcamento.md](docs/equipe-orcamento.md)

## GitHub público

Passo a passo para publicar em `WilliamClown`: [docs/github-publico.md](docs/github-publico.md).

## AI Memory

[docs/ai-memory.md](docs/ai-memory.md)
