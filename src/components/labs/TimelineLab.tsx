import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { findTemporalGaps, sortTimeline, type TimelineBoard } from '../../core/organization'

interface TimelineLabProps {
  timeline: TimelineBoard
  onBack: () => void
  onChange: (timeline: TimelineBoard) => Promise<void>
}

function formatClock(value: string | null): string {
  if (!value) return 'no declarada'
  return new Intl.DateTimeFormat('es', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date(value))
}

export function TimelineLab({ timeline, onBack, onChange }: TimelineLabProps) {
  const ordered = useMemo(() => sortTimeline(timeline.events), [timeline.events])
  const gaps = useMemo(() => findTemporalGaps(timeline.events), [timeline.events])
  const [drafts, setDrafts] = useState<Record<string, string>>(timeline.gapNotes)

  async function saveGap(gapId: string) {
    const note = drafts[gapId]?.trim()
    if (!note) return
    await onChange({
      ...timeline,
      gapNotes: { ...timeline.gapNotes, [gapId]: note },
    })
  }

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a organización
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Timeline interactivo</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Ordena los eventos por hora del hecho. Distingue hora del hecho, de publicación y de
          recolección. Un hueco temporal es un hallazgo: se convierte en pregunta de recolección, no se
          rellena con una ruta imaginaria.
        </p>
      </header>

      <ol className="space-y-3">
        {ordered.map((event) => (
          <li key={event.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-panel">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
              Certeza: {event.certainty}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">{event.title}</h3>
            <p className="mt-2 text-sm text-slate-300">Hora del hecho: {formatClock(event.factAt)}</p>
            {event.factEndAt ? (
              <p className="text-sm text-slate-300">Fin del intervalo: {formatClock(event.factEndAt)}</p>
            ) : null}
            <p className="text-sm text-slate-300">Hora de publicación: {formatClock(event.publishedAt)}</p>
            <p className="text-sm text-slate-300">Hora de recolección: {formatClock(event.collectedAt)}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">{event.source}</p>
            <p className="mt-1 text-sm leading-6 text-slate-300">{event.notes}</p>
          </li>
        ))}
      </ol>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Huecos temporales</h3>
        {gaps.length === 0 ? (
          <p className="mt-3 text-sm text-slate-300">No hay huecos por encima del umbral de 90 minutos.</p>
        ) : (
          <ul className="mt-3 space-y-4">
            {gaps.map((gap) => (
              <li key={gap.id} className="rounded-xl border border-amber-400/30 bg-slate-950 p-3">
                <p className="text-sm text-amber-400">{gap.label}</p>
                <label className="mt-2 block text-sm text-slate-300">
                  Pregunta de recolección para este hueco
                  <textarea
                    value={drafts[gap.id] ?? timeline.gapNotes[gap.id] ?? ''}
                    onChange={(event) => setDrafts((current) => ({ ...current, [gap.id]: event.target.value }))}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white"
                    rows={3}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => void saveGap(gap.id)}
                  className="mt-2 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
                >
                  Guardar pregunta del hueco
                </button>
                {timeline.gapNotes[gap.id] ? (
                  <p className="mt-2 text-sm text-emerald-400">Registrada: {timeline.gapNotes[gap.id]}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </article>
    </section>
  )
}
