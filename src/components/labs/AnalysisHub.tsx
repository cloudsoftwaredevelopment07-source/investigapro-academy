import { ArrowLeft } from 'lucide-react'
import { ANALYSIS_CASE_TITLE, ANALYSIS_REQUIREMENT } from '../../data/analysis'

export type AnalysisTool = 'ach' | 'assumptions' | 'peace'

interface AnalysisHubProps {
  onBack: () => void
  onOpenTool: (tool: AnalysisTool) => void
}

const TOOLS: Array<{ id: AnalysisTool; title: string; summary: string }> = [
  {
    id: 'ach',
    title: 'Matriz ACH',
    summary: 'Compara hipótesis rivales, marca consistencias e inconsistencias y mira primero lo que refuta.',
  },
  {
    id: 'assumptions',
    title: 'Key Assumptions Check',
    summary: 'Saca a la luz las premisas de alto impacto y define el indicador que las rompería.',
  },
  {
    id: 'peace',
    title: 'Simulador PEACE',
    summary: 'Recorre Planning, Engage, Account, Closure y Evaluate con Cognitive Interview y un challenge justo.',
  },
]

export function AnalysisHub({ onBack, onOpenTool }: AnalysisHubProps) {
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
        <h2 className="text-2xl font-semibold text-white">Análisis estructurado y entrevista</h2>
        <p className="mt-2 text-sm text-amber-400">{ANALYSIS_CASE_TITLE}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{ANALYSIS_REQUIREMENT}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {TOOLS.map((tool) => (
          <article key={tool.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
            <h3 className="text-lg font-semibold text-white">{tool.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{tool.summary}</p>
            <button
              type="button"
              onClick={() => onOpenTool(tool.id)}
              className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
            >
              Abrir {tool.title}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
