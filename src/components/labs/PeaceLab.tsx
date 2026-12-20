import { ArrowLeft } from 'lucide-react'
import { PEACE_SCENARIO } from '../../data/analysis'
import {
  PEACE_PHASE_LABELS,
  currentTurn,
  interviewComplete,
  isCorrectChoice,
  optionById,
  recordAnswer,
  scoreInterview,
  type PeaceSession,
} from '../../core/peace'

interface PeaceLabProps {
  session: PeaceSession
  onBack: () => void
  onChange: (session: PeaceSession) => Promise<void>
}

export function PeaceLab({ session, onBack, onChange }: PeaceLabProps) {
  const turn = currentTurn(PEACE_SCENARIO, session)
  const complete = interviewComplete(PEACE_SCENARIO, session)
  const score = scoreInterview(PEACE_SCENARIO, session)
  const answeredTurns = PEACE_SCENARIO.turns.filter((item) => session.answers[item.id])

  async function choose(optionId: string) {
    if (!turn) return
    let next = recordAnswer(session, turn.id, optionId)
    if (interviewComplete(PEACE_SCENARIO, next)) {
      next = { ...next, completedAt: new Date().toISOString() }
    }
    await onChange(next)
  }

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
        <h2 className="text-2xl font-semibold text-white">Simulador PEACE + Cognitive Interview</h2>
        <p className="mt-2 text-sm text-amber-400">{PEACE_SCENARIO.interviewee}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{PEACE_SCENARIO.context}</p>
        <p className="mt-3 text-sm text-emerald-400">
          Turnos: {answeredTurns.length}/{PEACE_SCENARIO.turns.length}
          {complete ? ` · ${score.percent} % de decisiones correctas` : ''}
        </p>
      </header>

      {answeredTurns.map((item) => {
        const chosenId = session.answers[item.id]
        const chosen = chosenId ? optionById(item, chosenId) : undefined
        const correct = chosenId ? isCorrectChoice(item, chosenId) : false
        return (
          <article key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
              {PEACE_PHASE_LABELS[item.phase]}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
            <p className={`mt-3 text-sm leading-6 ${correct ? 'text-emerald-400' : 'text-rose-500'}`}>
              {chosen?.feedback}
            </p>
          </article>
        )
      })}

      {turn ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
            {PEACE_PHASE_LABELS[turn.phase]}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">{turn.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{turn.prompt}</p>
          <div className="mt-4 space-y-2">
            {turn.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => void choose(option.id)}
                className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 text-left text-sm text-slate-200"
              >
                {option.text}
              </button>
            ))}
          </div>
        </article>
      ) : null}

      {complete ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <h3 className="text-lg font-semibold text-white">Evaluate de la simulación</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Decisiones correctas: {score.correct}/{score.total}. PEACE obtiene información; no arranca
            confesiones. Cognitive Interview pide contexto y recuerdo libre. El challenge justo llega
            después del relato y se apoya en una inconsistencia concreta, no en el tono ni en la cara.
          </p>
          {score.suggestiveChosen > 0 ? (
            <p className="mt-2 text-sm text-rose-500">
              Elegiste {score.suggestiveChosen} opción sugestiva o acusatoria. Rehaz mentalmente esas
              preguntas como abiertas.
            </p>
          ) : (
            <p className="mt-2 text-sm text-emerald-400">
              No elegiste preguntas sugestivas ni acusación prematura.
            </p>
          )}
        </article>
      ) : null}
    </section>
  )
}
