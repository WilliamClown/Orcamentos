const team = [
  {
    role: 'Arquiteto',
    mention: '@software-architect',
    focus: 'Desenho da solução, limites de módulo e decisões técnicas',
  },
  {
    role: 'Dev banco',
    mention: '@database-optimizer',
    focus: 'Schema, migrations e índices',
  },
  {
    role: 'Dev backend',
    mention: '@backend-architect',
    focus: 'API, regras de negócio e persistência',
  },
  {
    role: 'Dev frontend',
    mention: '@frontend-developer',
    focus: 'Telas e fluxos do Orçamento',
  },
  {
    role: 'QA / testes',
    mention: '@test-automation-engineer',
    focus: 'Unitários em todo código; regressão em todo bugfix',
  },
  {
    role: 'Revisor',
    mention: '@code-reviewer',
    focus: 'Padrões, legibilidade e manutenção futura',
  },
  {
    role: 'Segurança',
    mention: '@application-security-engineer',
    focus: 'Auth, dados sensíveis e superfície de ataque',
  },
  {
    role: 'Git',
    mention: '@git-workflow-master',
    focus: 'Branches, commits e PR quando o fluxo existir',
  },
] as const

const flow = [
  'Arquiteto',
  'Banco',
  'Backend ∥ Frontend',
  'QA',
  'Revisor',
  'Segurança',
  'Git',
] as const

export default function App() {
  return (
    <div className="relative overflow-x-hidden text-[var(--fog)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 ledger-grid opacity-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-24 h-56 w-56 rounded-full bg-[var(--mint)]/15 blur-3xl"
        style={{ animation: 'drift 12s ease-in-out infinite alternate' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-[var(--mint-deep)]/20 blur-3xl"
        style={{ animation: 'drift 16s ease-in-out infinite alternate-reverse' }}
      />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 pb-2 pt-8 md:px-10">
        <p className="font-[family-name:var(--display)] text-xl tracking-tight text-[var(--mint)] md:text-2xl">
          Orçamento
        </p>
        <nav className="flex gap-5 text-sm text-[var(--mist)]">
          <a href="#equipe" className="hover:text-[var(--mint)]">
            Equipe
          </a>
          <a href="#qualidade" className="hover:text-[var(--mint)]">
            Qualidade
          </a>
          <a href="#uso" className="hover:text-[var(--mint)]">
            Como usar
          </a>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto flex min-h-[calc(100vh-5.5rem)] max-w-6xl flex-col justify-center px-6 pb-20 pt-10 md:px-10">
          <p className="animate-rise mb-5 text-sm font-medium uppercase tracking-[0.22em] text-[var(--mint)]">
            Equipe de desenvolvimento
          </p>
          <h1 className="animate-rise-delay-1 max-w-4xl font-[family-name:var(--display)] text-5xl leading-[1.05] font-semibold tracking-tight text-[var(--paper)] md:text-7xl lg:text-8xl">
            Orçamento
          </h1>
          <p className="animate-rise-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-[var(--mist)] md:text-xl">
            Oito papéis fixos para desenhar, construir, testar e revisar — com
            memória de decisões entre sessões.
          </p>
          <div className="animate-rise-delay-2 mt-10 flex flex-wrap gap-3">
            <a
              href="#equipe"
              className="rounded-full bg-[var(--mint)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:brightness-105"
            >
              Ver a equipe
            </a>
            <a
              href="#qualidade"
              className="rounded-full border border-[var(--mist)]/40 px-6 py-3 text-sm font-medium text-[var(--fog)] transition hover:border-[var(--mint)] hover:text-[var(--mint)]"
            >
              Regras de qualidade
            </a>
          </div>
          <svg
            aria-hidden
            className="mt-16 h-10 w-40 text-[var(--mint)]/70"
            viewBox="0 0 160 40"
            fill="none"
          >
            <path
              d="M4 28 C40 4, 80 36, 156 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="120"
              style={{ animation: 'draw 1.4s ease forwards 0.4s' }}
            />
          </svg>
        </section>

        <section
          id="equipe"
          className="relative bg-[var(--paper)] px-6 py-20 text-[var(--ink)] md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--mint-deep)]">
              Roster
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--display)] text-4xl font-semibold tracking-tight md:text-5xl">
              Um especialista por frente
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]/80">
              Acione cada persona no Cursor com a menção. A rule{' '}
              <code className="rounded bg-[var(--fog)] px-1.5 py-0.5 text-sm">
                orcamento-equipe
              </code>{' '}
              mantém papéis e ordem sempre ativos.
            </p>

            <ol className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {team.map((member, index) => (
                <li
                  key={member.mention}
                  className="role-row grid gap-2 py-5 md:grid-cols-[4.5rem_11rem_1fr_auto] md:items-baseline md:gap-6"
                >
                  <span className="font-[family-name:var(--display)] text-2xl text-[var(--mint-deep)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg font-semibold">{member.role}</span>
                  <span className="text-[var(--ink-soft)]/85">{member.focus}</span>
                  <code className="justify-self-start rounded-md bg-[var(--ink)] px-2.5 py-1 text-sm text-[var(--mint)] md:justify-self-end">
                    {member.mention}
                  </code>
                </li>
              ))}
            </ol>

            <div className="mt-14">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--mint-deep)]">
                Fluxo
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm md:text-base">
                {flow.map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="rounded-full bg-[var(--ink)] px-3 py-1.5 font-medium text-[var(--fog)]">
                      {step}
                    </span>
                    {i < flow.length - 1 ? (
                      <span className="text-[var(--mist)]" aria-hidden>
                        →
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="qualidade"
          className="relative px-6 py-20 text-[var(--fog)] md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--mint)]">
              Gates
            </p>
            <h2 className="mt-3 max-w-3xl font-[family-name:var(--display)] text-4xl font-semibold tracking-tight text-[var(--paper)] md:text-5xl">
              Qualidade que não negociamos
            </h2>
            <ul className="mt-12 grid gap-8 md:grid-cols-3">
              <li>
                <h3 className="font-[family-name:var(--display)] text-2xl text-[var(--mint)]">
                  Unitários
                </h3>
                <p className="mt-3 leading-relaxed text-[var(--mist)]">
                  Todo código novo ou alterado chega com testes unitários —
                  regras, cálculos e adapters inclusos.
                </p>
              </li>
              <li>
                <h3 className="font-[family-name:var(--display)] text-2xl text-[var(--mint)]">
                  Regressão
                </h3>
                <p className="mt-3 leading-relaxed text-[var(--mist)]">
                  Todo bugfix exige um teste que falharia no comportamento
                  antigo e permanece no suite.
                </p>
              </li>
              <li>
                <h3 className="font-[family-name:var(--display)] text-2xl text-[var(--mint)]">
                  Revisão
                </h3>
                <p className="mt-3 leading-relaxed text-[var(--mist)]">
                  O revisor bloqueia se faltar padrão, clareza futura ou a
                  bateria de testes.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section
          id="uso"
          className="relative bg-[var(--fog)] px-6 py-20 text-[var(--ink)] md:px-10"
        >
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--mint-deep)]">
                Como usar
              </p>
              <h2 className="mt-3 font-[family-name:var(--display)] text-4xl font-semibold tracking-tight md:text-5xl">
                No Cursor, mencione o papel
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--ink-soft)]/80">
                Comece pelo arquiteto, implemente com os devs, feche testes com
                o QA e só então peça a revisão. Decisões estáveis vão para o
                AI Memory.
              </p>
              <pre className="mt-8 overflow-x-auto rounded-2xl bg-[var(--ink)] p-5 text-sm leading-relaxed text-[var(--mint)]">
                {`@software-architect Desenhe o cadastro de categorias.
@backend-architect Implemente a API com testes unitários.
@test-automation-engineer Complete unitários e regressões.
@code-reviewer Revise padrões, clareza e testes.`}
              </pre>
            </div>
            <aside className="flex flex-col justify-between rounded-3xl bg-[var(--ink)] p-8 text-[var(--fog)]">
              <div>
                <h3 className="font-[family-name:var(--display)] text-3xl text-[var(--mint)]">
                  AI Memory
                </h3>
                <p className="mt-4 leading-relaxed text-[var(--mist)]">
                  Stack, schema, padrões de teste e fluxo git ficam na memória
                  compartilhada — sem reexplicar o que já foi definido.
                </p>
              </div>
              <p className="mt-10 text-sm text-[var(--mist)]">
                Setup local em{' '}
                <span className="text-[var(--mint)]">docs/ai-memory.md</span>.
                Runbook em{' '}
                <span className="text-[var(--mint)]">docs/equipe-orcamento.md</span>.
              </p>
            </aside>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-10 text-sm text-[var(--mist)] md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="font-[family-name:var(--display)] text-lg text-[var(--mint)]">
            Orçamento
          </p>
          <p>Personas agency-agents · memória ai-memory · qualidade no gate</p>
        </div>
      </footer>
    </div>
  )
}
