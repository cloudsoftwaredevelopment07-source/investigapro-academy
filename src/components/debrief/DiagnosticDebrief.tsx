import type { DiagnosticDebrief } from '../../core/debrief'

interface DiagnosticDebriefProps {
  debrief: DiagnosticDebrief
}

export function DiagnosticDebriefView({ debrief }: DiagnosticDebriefProps) {
  const verdictClass =
    debrief.verdict === 'fallo_etico'
      ? 'text-rose-500'
      : debrief.verdict === 'resuelto'
        ? 'text-emerald-400'
        : 'text-amber-400'

  return (
    <section className="space-y-4" aria-labelledby="debrief-heading">
      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">Debrief diagnóstico</p>
        <h2 id="debrief-heading" className="mt-2 text-2xl font-semibold text-white">
          Debrief: {debrief.title}
        </h2>
        <p className={`mt-3 text-sm font-medium ${verdictClass}`}>{debrief.verdictLabel}</p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{debrief.summary}</p>
        <p className="mt-3 text-sm text-slate-400">
          Tablero {debrief.score.board.percent} % · Bayes {debrief.score.bayes.percent} % · ACH{' '}
          {debrief.score.ach.percent} % · Entrevista {debrief.score.interview.percent} %
        </p>
      </header>

      <DebriefList heading="Fortalezas" items={debrief.strengths} tone="emerald" empty="Sin fortalezas registradas aún." />
      <DebriefList heading="Sesgos detectados" items={debrief.biases} tone="rose" empty="No se detectó un sesgo nombrable en este recorrido." />
      <DebriefList heading="Siguientes pasos" items={debrief.nextSteps} tone="amber" empty="No hay recolección pendiente en este debrief." />
    </section>
  )
}

function DebriefList({
  heading,
  items,
  tone,
  empty,
}: {
  heading: string
  items: DiagnosticDebrief['strengths']
  tone: 'emerald' | 'rose' | 'amber'
  empty: string
}) {
  const color =
    tone === 'emerald' ? 'text-emerald-400' : tone === 'rose' ? 'text-rose-500' : 'text-amber-400'
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
      <h3 className={`text-lg font-semibold ${color}`}>{heading}</h3>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-slate-400">{empty}</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {items.map((item) => (
            <li key={item.id}>
              <p className="text-sm font-medium text-white">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-300">{item.body}</p>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
