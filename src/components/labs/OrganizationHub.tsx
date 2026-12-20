import { ArrowLeft } from 'lucide-react'
import { CASE_BRIEF, CASE_TITLE } from '../../data/organization'

export type OrganizationTool = 'board' | 'timeline' | 'matrix'

interface OrganizationHubProps {
  onBack: () => void
  onOpenTool: (tool: OrganizationTool) => void
}

const TOOLS: Array<{ id: OrganizationTool; title: string; summary: string }> = [
  {
    id: 'board',
    title: 'Tablero de evidencias',
    summary: 'Clasifica entidades, evidencias, eventos e hipótesis y etiqueta cada vínculo.',
  },
  {
    id: 'timeline',
    title: 'Timeline interactivo',
    summary: 'Separa los tres relojes, declara intervalos y convierte huecos en preguntas.',
  },
  {
    id: 'matrix',
    title: 'Matriz de asociación',
    summary: 'Marca vínculos corroborados, coincidencias y celdas vacías. Lee el grafo sin culpar al nodo central.',
  },
]

export function OrganizationHub({ onBack, onOpenTool }: OrganizationHubProps) {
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
        <h2 className="text-2xl font-semibold text-white">Organización de información</h2>
        <p className="mt-2 text-sm text-amber-400">{CASE_TITLE}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{CASE_BRIEF}</p>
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
