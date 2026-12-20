import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { ADMIRALTY_EXERCISES } from '../../data/labs'
import {
  CREDIBILITY_GRADES,
  CREDIBILITY_LABELS,
  RELIABILITY_GRADES,
  RELIABILITY_LABELS,
  gradeAdmiraltyExercise,
  type CredibilityGrade,
  type ReliabilityGrade,
} from '../../core/admiralty'

interface AdmiraltyLabProps {
  onBack: () => void
  onComplete: (scorePercent: number, summary: string) => Promise<void>
}

export function AdmiraltyLab({ onBack, onComplete }: AdmiraltyLabProps) {
  const [index, setIndex] = useState(0)
  const [reliability, setReliability] = useState<ReliabilityGrade>('A')
  const [credibility, setCredibility] = useState<CredibilityGrade>('1')
  const [feedback, setFeedback] = useState<string | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [answered, setAnswered] = useState(false)
  const exercise = ADMIRALTY_EXERCISES[index]

  async function submit() {
    if (!exercise || answered) return
    const result = gradeAdmiraltyExercise(exercise, { reliability, credibility })
    const nextCorrect = correctCount + (result.correct ? 1 : 0)
    setCorrectCount(nextCorrect)
    setAnswered(true)
    setFeedback(
      `${result.correct ? 'Correcto' : 'Incorrecto'}. Tu par: ${result.givenCode}. Esperado: ${result.expectedCode}. ${result.rationale}`,
    )
    if (index === ADMIRALTY_EXERCISES.length - 1) {
      const score = Math.round((nextCorrect / ADMIRALTY_EXERCISES.length) * 100)
      await onComplete(score, `Admiralty: ${nextCorrect}/${ADMIRALTY_EXERCISES.length} pares correctos`)
    }
  }

  function nextExercise() {
    setIndex((current) => Math.min(current + 1, ADMIRALTY_EXERCISES.length - 1))
    setFeedback(null)
    setAnswered(false)
    setReliability('A')
    setCredibility('1')
  }

  if (!exercise) return null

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
        <h2 className="text-2xl font-semibold text-white">Grading Admiralty/NATO</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Califica la fiabilidad de la fuente (A–F) y la credibilidad de este ítem (1–6) por separado.
          No se promedian. Una fuente A puede entregar un dato 3; una fuente F puede entregar un dato 1.
        </p>
      </header>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
          Ejercicio {index + 1} de {ADMIRALTY_EXERCISES.length}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-white">{exercise.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          <span className="text-amber-400">Fuente: </span>
          {exercise.sourceDescription}
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          <span className="text-amber-400">Información: </span>
          {exercise.informationDescription}
        </p>
      </article>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4" aria-labelledby="fiabilidad-heading">
          <h3 id="fiabilidad-heading" className="text-sm font-semibold text-white">
            Fiabilidad de la fuente
          </h3>
          <div className="mt-3 space-y-2">
            {RELIABILITY_GRADES.map((grade) => (
              <label key={grade} className="flex gap-2 text-sm text-slate-200">
                <input
                  type="radio"
                  name="reliability"
                  checked={reliability === grade}
                  disabled={answered}
                  onChange={() => setReliability(grade)}
                />
                <span>
                  {grade} · {RELIABILITY_LABELS[grade]}
                </span>
              </label>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4" aria-labelledby="credibilidad-heading">
          <h3 id="credibilidad-heading" className="text-sm font-semibold text-white">
            Credibilidad de la información
          </h3>
          <div className="mt-3 space-y-2">
            {CREDIBILITY_GRADES.map((grade) => (
              <label key={grade} className="flex gap-2 text-sm text-slate-200">
                <input
                  type="radio"
                  name="credibility"
                  checked={credibility === grade}
                  disabled={answered}
                  onChange={() => setCredibility(grade)}
                />
                <span>
                  {grade} · {CREDIBILITY_LABELS[grade]}
                </span>
              </label>
            ))}
          </div>
        </section>
      </div>

      {feedback ? <p className="text-sm leading-6 text-emerald-400">{feedback}</p> : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => void submit()}
          disabled={answered}
          className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-60"
        >
          Evaluar calificación
        </button>
        {feedback && index < ADMIRALTY_EXERCISES.length - 1 ? (
          <button
            type="button"
            onClick={nextExercise}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200"
          >
            Siguiente ejercicio
          </button>
        ) : null}
      </div>
    </section>
  )
}
