import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { BAYES_CASES, BAYES_SEQUENTIAL } from '../../data/labs'
import { computeBayes, formatProbability, updateSequentially } from '../../core/bayes'

interface BayesLabProps {
  onBack: () => void
  onComplete: (scorePercent: number, summary: string) => Promise<void>
}

export function BayesLab({ onBack, onComplete }: BayesLabProps) {
  const [caseId, setCaseId] = useState(BAYES_CASES[0]?.id ?? '')
  const selected = BAYES_CASES.find((item) => item.id === caseId) ?? BAYES_CASES[0]
  const [prior, setPrior] = useState(selected?.input.prior ?? 0.1)
  const [likelihoodH, setLikelihoodH] = useState(selected?.input.likelihoodIfHypothesis ?? 0.9)
  const [likelihoodNotH, setLikelihoodNotH] = useState(selected?.input.likelihoodIfNotHypothesis ?? 0.2)
  const [guess, setGuess] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)

  const result = useMemo(() => {
    try {
      return computeBayes({
        prior,
        likelihoodIfHypothesis: likelihoodH,
        likelihoodIfNotHypothesis: likelihoodNotH,
      })
    } catch {
      return null
    }
  }, [likelihoodH, likelihoodNotH, prior])

  const sequential = useMemo(
    () =>
      updateSequentially(
        BAYES_SEQUENTIAL.prior,
        BAYES_SEQUENTIAL.steps.map((step) => ({
          likelihoodIfHypothesis: step.likelihoodIfHypothesis,
          likelihoodIfNotHypothesis: step.likelihoodIfNotHypothesis,
        })),
      ),
    [],
  )

  function loadCase(id: string) {
    const next = BAYES_CASES.find((item) => item.id === id)
    if (!next) return
    setCaseId(id)
    setPrior(next.input.prior)
    setLikelihoodH(next.input.likelihoodIfHypothesis)
    setLikelihoodNotH(next.input.likelihoodIfNotHypothesis)
    setGuess('')
    setFeedback(null)
    setError(null)
    setChecked(false)
  }

  async function checkGuess() {
    if (!result || !selected || checked) return
    const numeric = Number(guess)
    if (!Number.isFinite(numeric)) {
      setError('Introduce el posterior estimado en porcentaje, por ejemplo 33.')
      return
    }
    const expected = result.posterior * 100
    const correct = Math.abs(numeric - expected) <= 1.5
    setError(null)
    setChecked(true)
    setFeedback(
      correct
        ? `Correcto. El posterior es ${formatProbability(result.posterior)}. ${selected.teachingPoint}`
        : `Revisa el cálculo. El posterior es ${formatProbability(result.posterior)}. ${selected.teachingPoint}`,
    )
    await onComplete(correct ? 100 : 40, `Caso ${selected.title}: posterior ${formatProbability(result.posterior)}`)
  }

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a laboratorios
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Calculadora Bayesiana</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Introduce prior y verosimilitudes entre 0 y 1. El laboratorio calcula P(E), la razón de
          verosimilitud y el posterior. Los casos guiados muestran por qué la tasa base importa y cómo
          una segunda evidencia independiente vuelve a actualizar la creencia.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {BAYES_CASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => loadCase(item.id)}
            className={`rounded-lg border px-3 py-2 text-sm ${
              item.id === selected?.id
                ? 'border-amber-400 bg-amber-400/10 text-amber-400'
                : 'border-slate-700 bg-slate-900 text-slate-200'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      {selected ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <h3 className="text-lg font-semibold text-white">{selected.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{selected.narrative}</p>
          <p className="mt-2 text-sm text-amber-400">Hipótesis: {selected.hypothesis}</p>
        </article>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        <NumberField label="Prior P(H)" value={prior} onChange={setPrior} />
        <NumberField label="P(E|H)" value={likelihoodH} onChange={setLikelihoodH} />
        <NumberField label="P(E|¬H)" value={likelihoodNotH} onChange={setLikelihoodNotH} />
      </div>

      {!result ? (
        <p className="text-sm text-rose-500">Revisa que todos los valores estén entre 0 y 1.</p>
      ) : null}

      <label className="block text-sm text-slate-300">
        Estima el posterior en porcentaje
        <input
          type="number"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
        />
      </label>
      {error ? <p className="text-sm text-rose-500">{error}</p> : null}
      {feedback ? <p className="text-sm leading-6 text-emerald-400">{feedback}</p> : null}
      <button
        type="button"
        onClick={() => void checkGuess()}
        disabled={checked || !result}
        className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-60"
      >
        Comprobar estimación
      </button>

      {checked && result ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <p className="text-sm text-slate-300">P(E) = {formatProbability(result.evidenceProbability)}</p>
          <p className="mt-2 text-sm text-slate-300">
            Razón de verosimilitud = {Number.isFinite(result.likelihoodRatio) ? result.likelihoodRatio.toFixed(2) : '∞'}
          </p>
          <p className="mt-2 text-lg font-semibold text-emerald-400">
            Posterior P(H|E) = {formatProbability(result.posterior)}
          </p>
        </div>
      ) : (
        <p className="text-sm leading-6 text-slate-400">
          Calcula primero P(E) y el posterior. El laboratorio revela el resultado después de comprobar tu estimación.
        </p>
      )}

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">{BAYES_SEQUENTIAL.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{BAYES_SEQUENTIAL.narrative}</p>
        <p className="mt-2 text-sm text-amber-400">Hipótesis: {BAYES_SEQUENTIAL.hypothesis}</p>
        <p className="mt-3 text-sm text-slate-300">Prior inicial: {formatProbability(BAYES_SEQUENTIAL.prior)}</p>
        <ol className="mt-3 space-y-3">
          {sequential.map((step, index) => (
            <li key={BAYES_SEQUENTIAL.steps[index]?.label ?? index} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <p className="text-sm text-slate-200">{BAYES_SEQUENTIAL.steps[index]?.label}</p>
              <p className="mt-1 text-sm text-slate-400">
                P(E|H) = {step.likelihoodIfHypothesis} · P(E|¬H) = {step.likelihoodIfNotHypothesis}
              </p>
              {checked ? (
                <p className="mt-1 text-sm font-semibold text-emerald-400">
                  Prior usado: {formatProbability(step.prior)} · Posterior: {formatProbability(step.posterior)}
                </p>
              ) : (
                <p className="mt-1 text-sm text-slate-400">
                  Calcula esta ronda después de estimar el caso guiado. El posterior de la primera evidencia será el prior de la segunda.
                </p>
              )}
            </li>
          ))}
        </ol>
        {checked ? <p className="mt-3 text-sm leading-6 text-slate-300">{BAYES_SEQUENTIAL.teachingPoint}</p> : null}
      </article>
    </section>
  )
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (value: number) => void
}) {
  return (
    <label className="block text-sm text-slate-300">
      {label}
      <input
        type="number"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
      />
    </label>
  )
}
