# AI Memory — decisões do Orçamento

O [ai-memory](https://github.com/akitaonrails/ai-memory) guarda memória de longo prazo (wiki Markdown + busca) e facilita handoff entre sessões e ferramentas. No Orçamento, use para **não reexplicar** stack, padrões, schema e decisões de fluxo.

## Instalação (na sua máquina)

```bash
curl -fsSL https://github.com/akitaonrails/ai-memory/releases/latest/download/install.sh | sh
ai-memory setup --yes --agent cursor
```

Reinicie o Cursor (ou desligue/ligue o MCP em Settings → MCP).

### Só MCP + hooks no Cursor

```bash
ai-memory install-mcp --client cursor --apply
ai-memory install-hooks --agent cursor --apply
```

Exemplo de entrada MCP (HTTP local padrão):

```json
{
  "mcpServers": {
    "ai-memory": {
      "url": "http://127.0.0.1:49374/mcp"
    }
  }
}
```

Há um modelo em `.cursor/mcp.json.example`. Copie para `.cursor/mcp.json` só se o instalador não tiver escrito a configuração.

## Projeto

O arquivo `.ai-memory.toml` na raiz identifica o workspace/projeto **orcamento** para escopo de memória.

## O que gravar

- Decisões de arquitetura e stack
- Convenções de código e teste (unitário + regressão)
- Modelo de dados / migrations relevantes
- Fluxo git (quando existir)
- Handoffs no fim de sessão (“onde paramos”)

## O que perguntar no início de sessão

- “Onde paramos no Orçamento?”
- “Quais decisões de schema/testes já foram fechadas?”
- Busca: `memory_query` / briefing / handoff pendente

## Sem servidor local

Se o MCP não estiver rodando, registre decisões importantes em `docs/decisoes/` até o ai-memory estar ativo.
