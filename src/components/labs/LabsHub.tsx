import { ArrowLeft } from 'lucide-react'
import type { LabId, LabResultRecord } from '../../core/db'
import { bestLabScore } from '../../core/labStore'

interface LabsHubProps {
  results: LabResultRecord[]
  onBack: () => void
  onOpenLab: (labId: LabId) => void
}

const LABS: Array<{ id: LabId; title: string; summary: string }> = [
  {
    id: 'cycle',
    title: 'Mapa del ciclo de inteligencia',
    summary: 'Seis fases en orden, producto de cada fase y checklist ético inicial.',
  },
  {
    id: 'bayes',
    title: 'Calculadora Bayesiana',
    summary: 'Prior, verosimilitud, posterior y casos guiados con tasa base.',
  },
  {
    id: 'admiralty',
    title: 'Grading Admiralty/NATO',
    summary: 'Evalúa A–F y 1–6 de forma independiente, sin promediar las escalas.',
  },
  {
    id: 'microexpressions',
    title: 'Entrenador de microexpresiones',
    summary: 'Rostros procedurales, clusters y limitaciones explícitas de la detección de engaño.',
  },
]

export function LabsHub({ results, onBack, onOpenLab }: LabsHubProps) {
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
        <h2 className="text-2xl font-semibold text-white">Laboratorios interactivos</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Practica el ciclo, Bayes, Admiralty y observación de clusters. Los resultados se guardan en este
          dispositivo.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {LABS.map((lab) => {
          const best = bestLabScore(results, lab.id)
          return (
            <article key={lab.id} className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
              <h3 className="text-lg font-semibold text-white">{lab.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{lab.summary}</p>
              <p className="mt-3 text-sm text-emerald-400">
                {best === null ? 'Sin intentos' : `Mejor resultado: ${best} %`}
              </p>
              <button
                type="button"
                onClick={() => onOpenLab(lab.id)}
                className="mt-auto pt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
              >
                Abrir {lab.title}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
