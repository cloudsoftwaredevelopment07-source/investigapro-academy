import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { FINAL_EXAM } from '../../data/exam'
import { gradeExam, unansweredExamIds, type ExamGrade } from '../../core/exam'
import type { QuizAnswerMap } from '../../core/quiz'

interface FinalExamProps {
  lastAttempt: ExamGrade | null
  onBack: () => void
  onSubmit: (grade: ExamGrade) => Promise<void>
}

export function FinalExam({ lastAttempt, onBack, onSubmit }: FinalExamProps) {
  const [answers, setAnswers] = useState<QuizAnswerMap>({})
  const [result, setResult] = useState<ExamGrade | null>(lastAttempt)
  const [error, setError] = useState<string | null>(null)
  const unanswered = useMemo(() => unansweredExamIds(answers).length, [answers])
  const theory = FINAL_EXAM.questions.filter((question) => question.part === 'theory')
  const practical = FINAL_EXAM.questions.filter((question) => question.part === 'practical')

  async function handleSubmit() {
    setError(null)
    try {
      const grade = gradeExam(answers)
      setResult(grade)
      await onSubmit(grade)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'No se pudo corregir el examen')
    }
  }

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a certificación
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">{FINAL_EXAM.title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Cinco preguntas teóricas y cinco prácticas, una por cada dimensión. Umbral 80 %. Un fallo en
          la pregunta ética de acceso no autorizado impide certificar, aunque el resto esté bien.
        </p>
      </header>

      <QuestionBlock title="Parte teórica" questions={theory} answers={answers} result={result} onAnswer={setAnswers} />
      <QuestionBlock
        title="Parte práctica"
        questions={practical}
        answers={answers}
        result={result}
        onAnswer={setAnswers}
        startIndex={theory.length}
      />

      {error ? (
        <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-500">{error}</p>
      ) : null}

      {result ? (
        <div
          className={`rounded-2xl border p-5 ${
            result.passed ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400' : 'border-rose-500/40 bg-rose-500/10 text-rose-500'
          }`}
          role="status"
        >
          {result.verdictLabel}. Teoría {result.theoryPercent} % · Práctica {result.practicalPercent} % · Total{' '}
          {result.percent} % ({result.correct}/{result.total})
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => void handleSubmit()}
        disabled={unanswered > 0}
        className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        Corregir examen
      </button>
    </section>
  )
}

function QuestionBlock({
  title,
  questions,
  answers,
  result,
  onAnswer,
  startIndex = 0,
}: {
  title: string
  questions: typeof FINAL_EXAM.questions
  answers: QuizAnswerMap
  result: ExamGrade | null
  onAnswer: (updater: (current: QuizAnswerMap) => QuizAnswerMap) => void
  startIndex?: number
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {questions.map((question, index) => {
        const detail = result?.details.find((item) => item.questionId === question.id)
        return (
          <section key={question.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
            <h4 className="text-base font-semibold leading-6 text-white">
              {startIndex + index + 1}. {question.prompt}
            </h4>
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
                    onChange={() => onAnswer((current) => ({ ...current, [question.id]: option.id }))}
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
    </div>
  )
}
