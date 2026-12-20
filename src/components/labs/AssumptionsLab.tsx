import { ArrowLeft } from 'lucide-react'
import { ASSUMPTION_HINTS } from '../../data/analysis'
import {
  IMPACT_LABELS,
  SOLIDITY_LABELS,
  ASSUMPTION_IMPACT,
  ASSUMPTION_SOLIDITY,
  completedBreakIndicators,
  updateAssumption,
  watchList,
  type AssumptionCheck,
  type AssumptionImpact,
  type AssumptionSolidity,
} from '../../core/assumptions'

interface AssumptionsLabProps {
  check: AssumptionCheck
  onBack: () => void
  onChange: (check: AssumptionCheck) => Promise<void>
}

export function AssumptionsLab({ check, onBack, onChange }: AssumptionsLabProps) {
  const watch = watchList(check)
  const completed = completedBreakIndicators(check)

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a análisis
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Key Assumptions Check</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{check.judgment}</p>
        <p className="mt-3 text-sm text-emerald-400">
          Indicadores de ruptura redactados: {completed}/{check.items.length} · En vigilancia:{' '}
          {watch.length}
        </p>
      </header>

      <div className="space-y-4">
        {check.items.map((item) => {
          const hint = ASSUMPTION_HINTS[item.id]
          return (
            <article key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
              <h3 className="text-lg font-semibold text-white">{item.statement}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                <span className="text-amber-400">Por qué importa: </span>
                {item.whyItMatters}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.currentSupport}</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <label className="text-sm text-slate-300">
                  Solidez
                  <select
                    aria-label={`Solidez de ${item.statement}`}
                    value={item.solidity}
                    onChange={(event) =>
                      void onChange(
                        updateAssumption(check, item.id, {
                          solidity: event.target.value as AssumptionSolidity,
                        }),
                      )
                    }
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                  >
                    {ASSUMPTION_SOLIDITY.map((value) => (
                      <option key={value} value={value}>
                        {SOLIDITY_LABELS[value]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm text-slate-300">
                  Impacto si es falsa
                  <select
                    aria-label={`Impacto de ${item.statement}`}
                    value={item.impact}
                    onChange={(event) =>
                      void onChange(
                        updateAssumption(check, item.id, {
                          impact: event.target.value as AssumptionImpact,
                        }),
                      )
                    }
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                  >
                    {ASSUMPTION_IMPACT.map((value) => (
                      <option key={value} value={value}>
                        {IMPACT_LABELS[value]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mt-3 block text-sm text-slate-300">
                Indicador de ruptura
                <textarea
                  aria-label={`Indicador de ruptura de ${item.statement}`}
                  value={item.breakIndicator}
                  onChange={(event) =>
                    void onChange(updateAssumption(check, item.id, { breakIndicator: event.target.value }))
                  }
                  rows={3}
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                />
              </label>
              {hint ? <p className="mt-1 text-xs leading-5 text-slate-400">Pista: {hint.breakIndicator}</p> : null}
              <label className="mt-3 block text-sm text-slate-300">
                Acción de recolección si se rompe
                <textarea
                  aria-label={`Acción de recolección de ${item.statement}`}
                  value={item.collectionAction}
                  onChange={(event) =>
                    void onChange(updateAssumption(check, item.id, { collectionAction: event.target.value }))
                  }
                  rows={3}
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                />
              </label>
              {hint ? <p className="mt-1 text-xs leading-5 text-slate-400">Pista: {hint.collectionAction}</p> : null}
            </article>
          )
        })}
      </div>

      <article className="rounded-2xl border border-rose-500/30 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Prioridades de vigilancia</h3>
        {watch.length === 0 ? (
          <p className="mt-3 text-sm text-slate-300">
            No hay asunciones de alto impacto y baja solidez. Revisa si alguna quedó demasiado cómoda.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm leading-6 text-rose-500">
            {watch.map((item) => (
              <li key={item.id}>{item.statement}</li>
            ))}
          </ul>
        )}
      </article>
    </section>
  )
}
