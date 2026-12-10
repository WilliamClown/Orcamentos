# 0003 — Artefato Angular na raiz de `dist/`

## Contexto

O publish do app falhou: a URL em `/` caía no 404 do host. O build Angular padrão gera `dist/web/browser/index.html`, e o host não serviu essa pasta como raiz.

## Decisão

1. Configurar `outputPath` com `base: "dist"` e `browser: ""` no `angular.json`.
2. Manter `baseHref: "/"`.
3. Guardar regressão em `web/src/app/core/deploy-output.spec.ts` para não voltar o subdiretório `browser/`.

## Consequências

- Após `npm run build`, o `index.html` fica em `web/dist/index.html`.
- O host consegue responder `/` com a SPA.
- Rotas profundas do Angular ainda podem precisar de fallback SPA no host; a home e a navegação client-side no primeiro load continuam ok.
