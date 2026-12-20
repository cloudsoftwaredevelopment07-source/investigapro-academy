import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import type { ModuleQuiz as ModuleQuizData } from '../../data/quizzes'
import type { QuizAttemptRecord } from '../../core/db'
import type { QuizAnswerMap } from '../../core/quiz'

interface ModuleQuizProps {
  quiz: ModuleQuizData
  lastAttempt: QuizAttemptRecord | null
  onBack: () => void
  onSubmit: (answers: QuizAnswerMap) => Promise<QuizAttemptRecord>
  backLabel?: string
}

export function ModuleQuiz({ quiz, lastAttempt, onBack, onSubmit, backLabel = 'Volver al módulo' }: ModuleQuizProps) {
  const [answers, setAnswers] = useState<QuizAnswerMap>({})
  const [result, setResult] = useState<QuizAttemptRecord | null>(lastAttempt)
  const [error, setError] = useState<string | null>(null)
  const unanswered = useMemo(
    () => quiz.questions.filter((question) => !answers[question.id]).length,
    [answers, quiz.questions],
  )

  async function handleSubmit() {
    setError(null)
    try {
      const record = await onSubmit(answers)
      setResult(record)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'No se pudo corregir el quiz')
    }
  }

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 hover:border-amber-400/50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {backLabel}
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">{quiz.title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Umbral de dominio del módulo: {quiz.passPercent} %.
          {result
            ? ' Puedes cambiar respuestas y volver a corregir; se conserva el mejor intento.'
            : ' Responde todas las preguntas antes de corregir.'}
        </p>
      </header>

      {quiz.questions.map((question, index) => {
        const detail = result?.details.find((item) => item.questionId === question.id)
        return (
          <section
            key={question.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel"
          >
            <h3 className="text-base font-semibold leading-6 text-white">
              {index + 1}. {question.prompt}
            </h3>
            <div className="mt-4 space-y-2">
              {question.options.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer gap-3 rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 text-sm text-slate-200"
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={option.id}
                    checked={answers[question.id] === option.id}
                    onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))}
                    className="mt-1"
                  />
                  <span>{option.text}</span>
                </label>
              ))}
            </div>
            {detail ? (
              <p className={`mt-3 text-sm leading-6 ${detail.correct ? 'text-emerald-400' : 'text-rose-500'}`}>
                {detail.correct ? 'Correcta. ' : 'Incorrecta. '}
                {detail.explanation}
              </p>
            ) : null}
          </section>
        )
      })}

      {error ? (
        <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-500">{error}</p>
      ) : null}

      {result ? (
        <div
          className={`rounded-2xl border p-5 ${
            result.passed
              ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-500'
          }`}
          role="status"
        >
          Resultado: {result.correct}/{result.total} · {result.percent} % ·{' '}
          {result.passed ? 'Dominio del módulo' : 'Aún no alcanza el umbral'}
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => void handleSubmit()}
        disabled={unanswered > 0}
        className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        Corregir quiz
      </button>
    </section>
  )
}
