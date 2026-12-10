# 0004 — Cadastros separados, menu e ciclo do orçamento

## Contexto

O app precisava separar cadastro de produtos e serviços da montagem do orçamento, ter menu, relatórios e um ciclo completo até virar pedido/OC.

## Decisão

1. Páginas `/produtos` e `/servicos` com CRUD próprio (`CatalogStore` em localStorage).
2. Menu global: Orçamentos, Produtos, Serviços, Relatórios.
3. Status do orçamento: `draft` → `saved` → `sent` → `accepted` → `order` | `purchase_order`.
4. Enquanto não convertido: visualizar, enviar, alterar, excluir e imprimir.
5. Após pedido/OC: bloqueia edição e exclusão; conversão é o próximo passo pós-aceitação.
6. Relatórios agregam contagens e valores por status e cadastros.

## Consequências

- Catálogo do editor lê só itens ativos dos cadastros.
- Storage de orçamentos sobe para `orcamento.budgets.v2` (migra v1).
