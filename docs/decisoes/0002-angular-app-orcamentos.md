# 0002 — App Angular de orçamentos (MO + produtos)

## Contexto

O projeto Orçamento passa a ser um aplicativo público de geração de orçamentos, cobrindo mão de obra (ex.: pedreiro) e produtos/materiais. Stack escolhida: Angular.

## Decisão

1. Frontend em **Angular** (pasta `web/`).
2. Persistência inicial em **localStorage** (sem backend nesta fatia).
3. Catálogo de exemplo com serviços de obra e materiais.
4. Totais separados: mão de obra, produtos e geral.
5. Publicação no GitHub do usuário (`WilliamClown`) fica a cargo do usuário — autenticação GitHub MCP foi recusada nesta sessão.
6. Continua valendo: unitários obrigatórios e regressão em bugfix.

## Consequências

- A página Vite de roster foi substituída pelo app Angular.
- Decisões de domínio e preços de catálogo podem migrar para API depois sem mudar a UI de lista/edição/preview.
