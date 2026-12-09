# 0001 — Equipe Orçamento e qualidade

## Contexto

O projeto Orçamento precisa de papéis separados (não um único “dev genérico”), com revisão de padrões/clareza e testes obrigatórios. Decisões devem sobreviver entre sessões e, no futuro, entre projetos via ai-memory.

## Decisão

1. Usar oito personas do agency-agents como rules Cursor: arquiteto, banco, backend, frontend, QA, revisor, segurança, git.
2. Todo código exige testes unitários.
3. Todo bugfix exige teste de regressão.
4. O revisor bloqueia merge/aprovação se faltar padrão, clareza futura ou testes.
5. AI Memory guarda decisões compartilhadas; `docs/decisoes/` espelha o essencial no repo.

## Consequências

- Demandas seguem o runbook em `docs/equipe-orcamento.md`.
- O agente Git fica preparado mesmo antes do fluxo remoto final.
- Sem ai-memory rodando, use esta pasta até o MCP estar ativo.
