import { ArrowLeft, Lock } from 'lucide-react'
import { STUDY_PATHS, getStudyPath, type StudyPathId } from '../../data/paths'
import {
  CLASSROOM_LABS,
  classroomModules,
  isModuleUnlockedInPath,
  pathProgress,
  unlockReason,
  type ClassroomDestination,
} from '../../core/paths'
import { statusForLesson, summarizeModuleProgress } from '../../core/progress'
import type { LessonProgressRecord, QuizAttemptRecord } from '../../core/db'

interface ClassroomProps {
  pathId: StudyPathId
  records: LessonProgressRecord[]
  attempts: QuizAttemptRecord[]
  onBack: () => void
  onSelectPath: (pathId: StudyPathId) => void
  onOpenLesson: (moduleId: string, lessonId: string) => void
  onOpenQuiz: (moduleId: string) => void
  onOpenLab: (destination: ClassroomDestination) => void
}

export function Classroom({
  pathId,
  records,
  attempts,
  onBack,
  onSelectPath,
  onOpenLesson,
  onOpenQuiz,
  onOpenLab,
}: ClassroomProps) {
  const progress = pathProgress(pathId, records, attempts)
  const modules = classroomModules(pathId)
  const path = getStudyPath(pathId)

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
        <h2 className="text-2xl font-semibold text-white">Aula virtual</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Elige una ruta. Las lecciones, quizzes y laboratorios son los mismos en las tres: cambia el
          orden guiado y el desbloqueo. El progreso se comparte. El tablero sigue permitiendo consultar
          cualquier módulo; el aula es la secuencia.
        </p>
        <p className="mt-3 text-sm text-emerald-400">
          Ruta activa: {progress.cleared}/{progress.total} módulos cubiertos · {progress.unlocked}{' '}
          desbloqueados
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {STUDY_PATHS.map((path) => (
          <article
            key={path.id}
            className={`rounded-2xl border p-5 shadow-panel ${
              path.id === pathId
                ? 'border-amber-400/60 bg-slate-900'
                : 'border-slate-800 bg-slate-900'
            }`}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">{path.levelLabel}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{path.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{path.summary}</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">{path.audience}</p>
            <button
              type="button"
              onClick={() => onSelectPath(path.id)}
              aria-pressed={path.id === pathId}
              className={`mt-4 min-h-11 rounded-lg px-3 py-3 text-sm font-semibold ${
                path.id === pathId
                  ? 'border border-emerald-400/50 bg-emerald-400/10 text-emerald-400'
                  : 'bg-amber-400 text-slate-950'
              }`}
            >
              {path.id === pathId ? `Ruta ${path.title} activa` : `Elegir ${path.title}`}
            </button>
          </article>
        ))}
      </div>

      <div className="space-y-4">
        {modules.map((module) => {
          const unlocked = isModuleUnlockedInPath(module.id, pathId, records, attempts)
          const summary = summarizeModuleProgress(module.id, records)
          const lab = CLASSROOM_LABS[module.id]
          const reason = unlockReason(module.id, path, records, attempts)
          return (
            <article key={module.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
                    {module.code} · {module.level}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{module.title}</h3>
                </div>
                <span className={`text-sm ${unlocked ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {unlocked
                    ? `${summary.completedLessons}/${summary.totalLessons} lecciones`
                    : 'Bloqueado en esta ruta'}
                </span>
              </div>
              {!unlocked ? (
                <p className="mt-3 inline-flex items-start gap-2 text-sm leading-6 text-slate-400">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {reason}
                </p>
              ) : (
                <>
                  <ul className="mt-4 space-y-2">
                    {module.lessons.map((lesson) => {
                      const status = statusForLesson(lesson.id, records)
                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            onClick={() => onOpenLesson(module.id, lesson.id)}
                            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 text-left"
                          >
                            <span className="font-mono text-xs text-amber-400">{lesson.code}</span>
                            <span className="mt-1 block text-sm font-medium text-white">{lesson.title}</span>
                            <span
                              className={`mt-1 block text-xs ${
                                status === 'completed' ? 'text-emerald-400' : 'text-slate-400'
                              }`}
                            >
                              {status === 'completed' ? 'Completada' : status === 'in_progress' ? 'En curso' : 'Sin iniciar'}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenQuiz(module.id)}
                      className="rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
                    >
                      Rendir quiz de {module.code}
                    </button>
                    {lab ? (
                      <button
                        type="button"
                        onClick={() => onOpenLab(lab.destination)}
                        className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm text-amber-400"
                      >
                        {lab.label}
                      </button>
                    ) : null}
                  </div>
                </>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
