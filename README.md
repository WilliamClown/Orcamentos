# Orçamento

Angular app for creating **labor quotes** (e.g. bricklayer / masonry work) and **product / material** quotes.

Live demo: [https://orcamento.apps.grok.bot](https://orcamento.apps.grok.bot)

Agent team rules (Cursor) live under [`.cursor/rules/`](.cursor/rules/). Portuguese marketing copy: [texto-agentes-ia.md](texto-agentes-ia.md).

## Screenshots

### Dashboard

Left sidebar, KPIs, calendar of quote events, local assistant, and a construction / innovation news radar (sample feed).

![Dashboard](docs/screenshots/dashboard.png)

### Budgets

Save, view, send, edit, delete, and print quotes until they become an order or purchase order.

![Budgets list](docs/screenshots/budgets.png)

![Budget preview](docs/screenshots/budget-preview.png)

### Products & services

Separate catalogs used when building a quote.

![Products](docs/screenshots/products.png)

![Services](docs/screenshots/services.png)

### Reports

Pipeline counts and totals by status.

![Reports](docs/screenshots/reports.png)

## App (`web/`)

```bash
cd web
npm install
npm start
```

Opens at `http://127.0.0.1:3847`.

Features:

- Left sidebar: Home, Budgets, Products, Services, Reports
- Dashboard with KPIs, calendar, and construction/innovation radar
- Local assistant (insights from your own pipeline; no external API)
- Separate product and service registration
- Budget lifecycle: save / view / send / edit / delete / print
- After acceptance: convert to order or purchase order (locks editing)
- Reports for volume and amounts
- Browser `localStorage` persistence (sample catalog until you customize it)

```bash
cd web && npm test -- --watch=false
cd web && npm run build
```

## Quality

- All code: unit tests
- Every bug fix: regression test
- Team runbook (PT): [docs/equipe-orcamento.md](docs/equipe-orcamento.md)

## Repository

Public GitHub: [WilliamClown/Orcamentos](https://github.com/WilliamClown/Orcamentos)

## AI Memory

Optional long-term decision memory: [docs/ai-memory.md](docs/ai-memory.md)
