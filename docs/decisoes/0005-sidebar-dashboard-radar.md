# 0005 — Sidebar, dashboard e radar

## Contexto

O app precisava de menu lateral, página inicial com dashboard, calendário e um painel de notícias/inteligência sobre construção e inovação.

## Decisão

1. Shell com sidebar esquerda (Início, Orçamentos, Produtos, Serviços, Relatórios).
2. `/` é o dashboard: KPIs, calendário de eventos dos orçamentos, assistente local e radar editorial.
3. Assistente local gera insights só com dados do app (sem API externa).
4. Radar usa briefing de amostra rotulado; integração com LLM/API fica para quando houver secret/backend.
5. Remover Google Fonts do CSS global (fontes do sistema) para não vazar IP a terceiros.

## Consequências

- Home deixa de redirecionar direto para a lista.
- Notícias de amostra aparecem até existir provedor de IA configurado.
