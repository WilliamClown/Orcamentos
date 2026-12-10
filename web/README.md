# Orçamento (Angular)

Gera orçamentos de **mão de obra** e **produtos**.

```bash
npm install
npm start          # http://127.0.0.1:3847
npm test -- --watch=false
npm run build
```

## Fluxo

1. Criar orçamento
2. Preencher cliente
3. Adicionar itens do catálogo ou em branco (labor / product)
4. Salvar e visualizar / imprimir

Dados ficam no `localStorage` do navegador nesta fatia.
