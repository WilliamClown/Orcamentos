# Runbook — equipe Orçamento

Como conduzir uma demanda com as oito personas instaladas em `.cursor/rules/`.

## Acionar no Cursor

No chat do Agent, mencione a persona:

```
@software-architect Desenhe a feature X no Orçamento.
@database-optimizer Modele as tabelas para X.
@backend-architect Implemente a API de X com testes unitários.
@frontend-developer Implemente a tela de X com testes unitários.
@test-automation-engineer Complete a bateria unitária e qualquer regressão necessária.
@code-reviewer Revise o diff: padrões, clareza futura e testes.
@application-security-engineer Revise auth e dados sensíveis de X.
@git-workflow-master Prepare branch, commits e checklist de PR.
```

A rule `orcamento-equipe` está sempre ativa e lembra papéis, ordem e qualidade.

## Fluxo por demanda

```text
Arquiteto
   ↓
Dev banco (se houver dado)
   ↓
Backend ∥ Frontend  (+ unitários em cada entrega)
   ↓
QA (fecha lacunas + regressões de bugs)
   ↓
Revisor (gate)
   ↓
Segurança
   ↓
Git (quando o remoto/fluxo existir)
```

## Qualidade

| Regra | Dono |
| --- | --- |
| Unitários em todo código | Devs + QA |
| Regressão em todo bugfix | QA (+ revisor bloqueia se faltar) |
| Padrões e legibilidade futura | Revisor |
| Superfície sensível | Segurança |
| Histórico limpo / PR | Git |

## Decisões

Decisões de stack, schema, testes e git devem ir para o **ai-memory** (quando instalado) e, se útil como referência no repo, para `docs/decisoes/`.
Ver `docs/ai-memory.md`.
