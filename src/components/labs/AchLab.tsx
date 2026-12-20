import { ArrowLeft } from 'lucide-react'
import { ACH_CELL_GUIDE, ACH_EXPECTED } from '../../data/analysis'
import {
  ACH_RATING_LABELS,
  ACH_RATINGS,
  compareToExpected,
  diagnosticRows,
  filledCellCount,
  leadingHypothesis,
  rankHypotheses,
  sensitivityWithout,
  setRating,
  type AchMatrix,
  type AchRating,
} from '../../core/ach'

interface AchLabProps {
  matrix: AchMatrix
  onBack: () => void
  onChange: (matrix: AchMatrix) => Promise<void>
}

export function AchLab({ matrix, onBack, onChange }: AchLabProps) {
  const filled = filledCellCount(matrix)
  const ranked = rankHypotheses(matrix)
  const leader = leadingHypothesis(matrix)
  const diagnostics = diagnosticRows(matrix)
  const expected = compareToExpected(matrix, ACH_EXPECTED)
  const sensitivity = sensitivityWithout(matrix, 'e4')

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
        <h2 className="text-2xl font-semibold text-white">Matriz ACH</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{matrix.requirement}</p>
        <p className="mt-3 text-sm text-emerald-400">
          Celdas: {filled.filled}/{filled.total} · El ranking mira inconsistencias, no el número de confirmaciones.
        </p>
      </header>

      <div className="relative max-w-full overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-panel">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="border border-slate-800 px-2 py-2 text-slate-400">Evidencia</th>
              {matrix.hypotheses.map((hypothesis) => (
                <th key={hypothesis.id} className="border border-slate-800 px-2 py-2 text-white">
                  {hypothesis.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.evidences.map((evidence) => (
              <tr key={evidence.id}>
                <th className="border border-slate-800 px-2 py-2 text-left font-medium text-white">
                  {evidence.label}
                  <span className="mt-1 block text-xs font-normal text-slate-400">{evidence.provenance}</span>
                </th>
                {matrix.hypotheses.map((hypothesis) => {
                  const value = matrix.cells[`${evidence.id}|${hypothesis.id}`] ?? ''
                  return (
                    <td key={hypothesis.id} className="border border-slate-800 px-2 py-2">
                      <select
                        aria-label={`Juicio de ${evidence.label} para ${hypothesis.label}`}
                        value={value}
                        onChange={(event) =>
                          void onChange(
                            setRating(matrix, evidence.id, hypothesis.id, event.target.value as AchRating),
                          )
                        }
                        className="w-full min-w-[9rem] rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-white"
                      >
                        <option value="">Sin juzgar</option>
                        {ACH_RATINGS.map((rating) => (
                          <option key={rating} value={rating}>
                            {rating} · {ACH_RATING_LABELS[rating]}
                          </option>
                        ))}
                      </select>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Foco en inconsistencias</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          {ranked.map((item) => (
            <li key={item.hypothesisId} className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2">
              Rango {item.rank}
              {item.tied ? ' (empate)' : ''}: {item.label} · {item.inconsistencies} inconsistencias ·{' '}
              {item.consistencies} consistencias
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-6 text-emerald-400">
          {leader
            ? `Hipótesis con menos inconsistencias: ${leader.label}. No gana la que más confirmaciones acumula.`
            : 'Completa la matriz o resuelve empates: ACH no corona a la hipótesis más “apoyada”.'}
        </p>
      </article>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Diagnosticidad</h3>
        <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
          {diagnostics.map((row) => (
            <li key={row.evidenceId}>
              <span className={row.diagnostic ? 'text-emerald-400' : 'text-amber-400'}>
                {row.diagnostic ? 'Diagnóstica' : 'No diagnóstica'}
              </span>
              {': '}
              {row.label}. {row.reason}
            </li>
          ))}
        </ul>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-400">
          {ACH_CELL_GUIDE.map((item) => (
            <li key={item.evidenceId}>{item.text}</li>
          ))}
        </ul>
      </article>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Sensibilidad</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Si se retira E4 (ausencia de indicadores públicos, ítem dudoso), el líder
          {sensitivity.rankingChanged ? ' cambia' : ' no cambia'}. Un juicio que depende de un solo ítem débil se
          reporta como frágil.
        </p>
        {filled.filled === filled.total ? (
          <p className="mt-3 text-sm text-amber-400">
            Coincidencia con la matriz de referencia: {expected.correct}/{expected.total} celdas.
          </p>
        ) : null}
      </article>
    </section>
  )
}
