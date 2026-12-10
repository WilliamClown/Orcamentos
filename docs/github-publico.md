# Publicar no GitHub (WilliamClown)

A autenticação do GitHub neste agente foi recusada. Para deixar o projeto público em https://github.com/WilliamClown:

1. Crie um repositório vazio em https://github.com/new (ex.: `orcamento`), público.
2. No clone local deste projeto:

```bash
git remote add github https://github.com/WilliamClown/orcamento.git
git push -u github cursor/orcamento-agency-team-14dc:main
```

Ou, se preferir só o conteúdo de `web/` como raiz do repositório, use um subtree/split ou copie a pasta `web` para um repo novo.

3. Em Settings → Pages (opcional) ou continue usando o publish do Grok Build na pasta `web`.
