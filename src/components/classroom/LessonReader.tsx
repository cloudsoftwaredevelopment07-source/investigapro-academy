import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import type { Lesson } from '../../data/curriculum'
import type { LessonProgressStatus } from '../../core/db'

interface LessonReaderProps {
  lesson: Lesson
  status: LessonProgressStatus
  onBack: () => void
  onComplete: () => void
  backLabel?: string
}

export function LessonReader({ lesson, status, onBack, onComplete, backLabel = 'Volver al módulo' }: LessonReaderProps) {
  return (
    <article className="space-y-6">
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
          Lección {lesson.code} · {lesson.durationMinutes} min
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{lesson.title}</h2>
        <p className="mt-3 text-sm text-slate-400">
          Estado:{' '}
          <span className={status === 'completed' ? 'text-emerald-400' : 'text-amber-400'}>
            {status === 'completed' ? 'Completada' : status === 'in_progress' ? 'En curso' : 'Sin iniciar'}
          </span>
        </p>
      </header>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h3 className="text-lg font-semibold text-white">Objetivos de aprendizaje</h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          {lesson.objectives.map((objective) => (
            <li key={objective} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h3 className="text-lg font-semibold text-white">Contenido</h3>
        <div className="mt-4 space-y-4 text-base leading-7 text-slate-300">
          {lesson.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h3 className="text-lg font-semibold text-white">Ejemplos</h3>
        <div className="mt-4 grid gap-4">
          {lesson.examples.map((example) => (
            <div key={example.title} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <h4 className="font-medium text-amber-400">{example.title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-300">{example.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h3 className="text-lg font-semibold text-white">Términos clave</h3>
        <dl className="mt-4 space-y-3">
          {lesson.keyTerms.map((item) => (
            <div key={item.term} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <dt className="font-medium text-white">{item.term}</dt>
              <dd className="mt-1 text-sm leading-6 text-slate-300">{item.definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h3 className="text-lg font-semibold text-white">Criterio de dominio</h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          {lesson.masteryCriteria.map((criterion) => (
            <li key={criterion} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span>{criterion}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onComplete}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {status === 'completed' ? 'Lección ya completada' : 'Marcar lección como completada'}
        </button>
      </section>
    </article>
  )
}
