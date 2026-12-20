import { ArrowLeft, Lock } from 'lucide-react'
import { PROGRESSIVE_CASES } from '../../data/cases'
import { isCaseUnlocked, type CaseRun } from '../../core/cases'

interface CasesHubProps {
  runs: CaseRun[]
  onBack: () => void
  onOpenCase: (caseId: string) => void
}

export function CasesHub({ runs, onBack, onOpenCase }: CasesHubProps) {
  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver al tablero
      </button>
      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Casos progresivos integrados</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Primero un caso simple con pocas fuentes. Después un caso multi-fuente con conflicto, ACH,
          Bayes y entrevista. Cada caso cierra con un debrief de fortalezas, sesgos y siguiente
          recolección. El trabajo se guarda en este dispositivo.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {PROGRESSIVE_CASES.map((item) => {
          const run = runs.find((entry) => entry.caseId === item.id)
          const unlocked = isCaseUnlocked(item, runs)
          const status = run?.completedAt
            ? 'Debrief disponible'
            : run && run.station !== 'briefing'
              ? 'En curso'
              : 'Sin iniciar'
          return (
            <article key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
                {item.complexity === 'simple' ? 'Caso simple' : 'Caso multi-fuente'}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{item.requirement}</p>
              <p className="mt-3 text-sm text-emerald-400">{status}</p>
              {unlocked ? (
                <button
                  type="button"
                  onClick={() => onOpenCase(item.id)}
                  className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
                >
                  {run?.completedAt ? 'Reabrir debrief' : `Abrir ${item.title}`}
                </button>
              ) : (
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-400">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Se desbloquea al cerrar el caso simple con su debrief.
                </p>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
