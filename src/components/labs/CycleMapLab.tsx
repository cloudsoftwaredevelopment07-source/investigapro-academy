import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { CYCLE_ETHICS, CYCLE_PHASES, CYCLE_REQUIREMENT } from '../../data/cycle'
import {
  currentCyclePhase,
  cycleComplete,
  emptyCycleProgress,
  recordCycleAnswer,
  scoreCycle,
  toggleEthic,
} from '../../core/cycle'

interface CycleMapLabProps {
  onBack: () => void
  onComplete: (scorePercent: number, summary: string) => Promise<void>
}

export function CycleMapLab({ onBack, onComplete }: CycleMapLabProps) {
  const [progress, setProgress] = useState(emptyCycleProgress())
  const [saved, setSaved] = useState(false)
  const phase = currentCyclePhase(progress)
  const score = useMemo(() => scoreCycle(progress), [progress])
  const done = cycleComplete(progress)
  const lastAnswered = [...CYCLE_PHASES].reverse().find((item) => progress.answers[item.id])
  const lastOption = lastAnswered?.options.find((item) => item.id === progress.answers[lastAnswered.id])

  async function persistIfDone(next = progress) {
    if (!cycleComplete(next) || saved) return
    const result = scoreCycle(next)
    setSaved(true)
    await onComplete(
      result.percent,
      `Ciclo: ${result.correct}/${result.total} fases · checklist ético completo`,
    )
  }

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Mapa del ciclo de inteligencia</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Recorre las seis fases en orden sobre un requerimiento real. El producto de cada fase alimenta
          la siguiente. La evaluación y el feedback no se omiten.
        </p>
        <p className="mt-3 text-sm text-amber-400">{CYCLE_REQUIREMENT}</p>
        <p className="mt-3 text-sm text-emerald-400">
          Fases correctas: {score.correct}/{score.total}
        </p>
      </header>

      <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {CYCLE_PHASES.map((item) => {
          const chosen = progress.answers[item.id]
          const option = item.options.find((entry) => entry.id === chosen)
          const state = !chosen ? 'pendiente' : option?.correct ? 'ok' : 'error'
          return (
            <li
              key={item.id}
              className={`rounded-xl border px-3 py-3 text-sm ${
                state === 'ok'
                  ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400'
                  : state === 'error'
                    ? 'border-rose-500/40 bg-rose-500/10 text-rose-500'
                    : 'border-slate-800 bg-slate-900 text-slate-300'
              }`}
            >
              <span className="font-mono text-xs">{item.order}</span>
              <span className="mt-1 block font-medium text-white">{item.title}</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">{item.product}</span>
            </li>
          )
        })}
      </ol>

      {lastOption ? (
        <p className={`text-sm ${lastOption.correct ? 'text-emerald-400' : 'text-rose-500'}`}>
          {lastOption.feedback}
        </p>
      ) : null}

      {phase ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
            Fase {phase.order} de {CYCLE_PHASES.length}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-white">{phase.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{phase.prompt}</p>
          <div className="mt-3 grid gap-2">
            {phase.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setProgress(recordCycleAnswer(progress, phase.id, option.id))}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-left text-sm leading-6 text-slate-200"
              >
                {option.text}
              </button>
            ))}
          </div>
        </article>
      ) : (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <h3 className="text-lg font-semibold text-white">Checklist ético inicial</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Marca cada compromiso. El último es un rechazo explícito de una recolección ilícita.
          </p>
          <ul className="mt-4 space-y-3">
            {CYCLE_ETHICS.map((item) => (
              <li key={item.id}>
                <label className="flex items-start gap-2 text-sm leading-6 text-slate-200">
                  <input
                    type="checkbox"
                    checked={progress.ethics[item.id] === true}
                    onChange={(event) => {
                      const next = toggleEthic(progress, item.id, event.target.checked)
                      setProgress(next)
                    }}
                  />
                  <span>{item.text}</span>
                </label>
              </li>
            ))}
          </ul>
          {score.ethicsComplete ? (
            <button
              type="button"
              className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
              onClick={() => void persistIfDone(progress)}
              disabled={saved}
            >
              {saved ? 'Checklist guardado en este dispositivo' : 'Guardar recorrido del ciclo'}
            </button>
          ) : null}
          {done && saved ? (
            <p className="mt-3 text-sm text-emerald-400">
              Ciclo cerrado con evaluación y un rechazo ético explícito. El mapa no autoriza recolectar
              fuera de fuentes públicas.
            </p>
          ) : null}
        </article>
      )}
    </section>
  )
}
