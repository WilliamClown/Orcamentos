# Orçamento — equipe de agentes

Projeto Orçamento com uma **equipe fixa de desenvolvimento** baseada em [agency-agents](https://github.com/msitarzewski/agency-agents) e memória de decisões via [ai-memory](https://github.com/akitaonrails/ai-memory).

A página web da equipe fica em [`web/`](web/):

```bash
cd web && npm install && npm run dev
```

O texto de divulgação sobre os oito papéis continua em [texto-agentes-ia.md](texto-agentes-ia.md).

## Equipe

| Papel | Menção no Cursor |
| --- | --- |
| Arquiteto | `@software-architect` |
| Dev banco | `@database-optimizer` |
| Dev backend | `@backend-architect` |
| Dev frontend | `@frontend-developer` |
| QA / testes | `@test-automation-engineer` |
| Revisor de código | `@code-reviewer` |
| Segurança | `@application-security-engineer` |
| Git | `@git-workflow-master` |

Rules em `.cursor/rules/`. A rule `orcamento-equipe` aplica sempre papéis, ordem e qualidade.

## Qualidade

- Todo código: **testes unitários**
- Todo bugfix: **teste de regressão**
- Revisor bloqueia se faltar padrão, clareza futura ou testes

## Como usar

1. Abra o projeto no Cursor.
2. Siga o runbook: [docs/equipe-orcamento.md](docs/equipe-orcamento.md).
3. Instale o ai-memory na sua máquina: [docs/ai-memory.md](docs/ai-memory.md).
4. Decisões espelhadas no repo: [docs/decisoes/](docs/decisoes/).

Exemplo:

```
@software-architect Desenhe o cadastro de categorias do Orçamento.
```

## Git

O fluxo remoto ainda pode estar em definição. Use `@git-workflow-master` para branching, commits e PR quando for a hora.

## Origem das personas

Instaladas a partir do agency-agents (`install.sh --tool cursor`) e ajustadas para o Orçamento (QA, revisor e git).
