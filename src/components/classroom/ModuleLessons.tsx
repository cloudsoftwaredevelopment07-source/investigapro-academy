import { ArrowLeft } from 'lucide-react'
import type { CurriculumModule } from '../../data/curriculum'
import type { LessonProgressRecord } from '../../core/db'
import { statusForLesson, summarizeModuleProgress } from '../../core/progress'

interface ModuleLessonsProps {
  module: CurriculumModule
  records: LessonProgressRecord[]
  masteryLabel: string
  bestQuizPercent: number | null
  onBack: () => void
  onOpenLesson: (lessonId: string) => void
  onOpenQuiz: () => void
  onOpenLab?: () => void
  labButtonLabel?: string
  backLabel?: string
}

function statusLabel(status: ReturnType<typeof statusForLesson>): string {
  if (status === 'completed') return 'Completada'
  if (status === 'in_progress') return 'En curso'
  return 'Sin iniciar'
}

export function ModuleLessons({
  module,
  records,
  masteryLabel,
  bestQuizPercent,
  onBack,
  onOpenLesson,
  onOpenQuiz,
  onOpenLab,
  labButtonLabel,
  backLabel = 'Volver al tablero',
}: ModuleLessonsProps) {
  const summary = summarizeModuleProgress(module.id, records)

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
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
          {module.code} · {module.level}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{module.title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{module.summary}</p>
        <p className="mt-4 text-sm text-emerald-400">
          Progreso del módulo: {summary.completedLessons}/{summary.totalLessons} lecciones · {summary.percent} %
        </p>
        <p className="mt-2 text-sm text-slate-400">Laboratorio: {module.laboratory.title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-400">{module.laboratory.description}</p>
        <p className={`mt-3 text-sm ${masteryLabel === 'Dominio del módulo' ? 'text-emerald-400' : 'text-amber-400'}`}>
          Evaluación: {masteryLabel}
          {bestQuizPercent === null ? '' : ` · mejor quiz ${bestQuizPercent} %`}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenQuiz}
            className="rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
          >
            Rendir quiz del módulo
          </button>
          {onOpenLab && labButtonLabel ? (
            <button
              type="button"
              onClick={onOpenLab}
              className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm text-amber-400"
            >
              {labButtonLabel}
            </button>
          ) : null}
        </div>
      </header>

      <ul className="space-y-3">
        {module.lessons.map((lesson) => {
          const status = statusForLesson(lesson.id, records)
          return (
            <li key={lesson.id}>
              <button
                type="button"
                onClick={() => onOpenLesson(lesson.id)}
                className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-4 text-left shadow-panel hover:border-amber-400/40"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
                      {lesson.code} · {lesson.durationMinutes} min
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white">{lesson.title}</h3>
                  </div>
                  <span
                    className={`text-sm ${
                      status === 'completed' ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {statusLabel(status)}
                  </span>
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
