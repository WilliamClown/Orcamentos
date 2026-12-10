# Orçamento (Angular)

Generate **labor** and **product** quotes.

```bash
npm install
npm start          # http://127.0.0.1:3847
npm test -- --watch=false
npm run build
```

## Flow

1. Register products and services
2. Create a budget and add catalog lines
3. Save → view / send / edit / delete / print
4. After acceptance → convert to order or purchase order

Data stays in browser `localStorage` in this slice.

See the root [README](../README.md) for screenshots and project overview.
