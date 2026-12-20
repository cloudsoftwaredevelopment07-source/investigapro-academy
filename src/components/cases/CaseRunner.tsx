import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import {
  ACH_RATING_LABELS,
  ACH_RATINGS,
  setRating,
  type AchRating,
} from '../../core/ach'
import { formatProbability } from '../../core/bayes'
import {
  CASE_STATIONS,
  advanceStation,
  boardFromRun,
  boardPlacementError,
  canAdvance,
  expectedBayesPosterior,
  placeBoardNode,
  type CaseDefinition,
  type CaseRun,
  type CaseStation,
} from '../../core/cases'
import { buildDebrief } from '../../core/debrief'
import {
  BOARD_KIND_LABELS,
  BOARD_NODE_KINDS,
  nodesInZone,
  type BoardZone,
} from '../../core/organization'
import { PEACE_PHASE_LABELS, currentTurn, optionById, recordAnswer } from '../../core/peace'
import { DiagnosticDebriefView } from '../debrief/DiagnosticDebrief'

interface CaseRunnerProps {
  definition: CaseDefinition
  run: CaseRun
  onBack: () => void
  onChange: (run: CaseRun) => Promise<void>
}

const STATION_LABELS: Record<CaseStation, string> = {
  briefing: 'Requerimiento',
  board: 'Tablero',
  bayes: 'Bayes',
  ach: 'ACH',
  interview: 'Entrevista',
  debrief: 'Debrief',
}

export function CaseRunner({ definition, run, onBack, onChange }: CaseRunnerProps) {
  const stationIndex = CASE_STATIONS.indexOf(run.station)
  const ready = canAdvance(definition, run)

  async function goNext() {
    const next = advanceStation(definition, run)
    await onChange(next)
  }

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a casos
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
          {definition.complexity === 'simple' ? 'Caso simple' : 'Caso multi-fuente'}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{definition.title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{definition.requirement}</p>
        <ol className="mt-4 flex flex-wrap gap-2 text-xs">
          {CASE_STATIONS.map((station, index) => (
            <li
              key={station}
              className={`rounded-full border px-2 py-1 ${
                index === stationIndex
                  ? 'border-amber-400 text-amber-400'
                  : index < stationIndex
                    ? 'border-emerald-400/40 text-emerald-400'
                    : 'border-slate-700 text-slate-400'
              }`}
            >
              {index + 1}. {STATION_LABELS[station]}
            </li>
          ))}
        </ol>
      </header>

      {run.station === 'briefing' ? (
        <BriefingStation definition={definition} run={run} onChange={onChange} />
      ) : null}
      {run.station === 'board' ? <BoardStation definition={definition} run={run} onChange={onChange} /> : null}
      {run.station === 'bayes' ? <BayesStation definition={definition} run={run} onChange={onChange} /> : null}
      {run.station === 'ach' ? <AchStation definition={definition} run={run} onChange={onChange} /> : null}
      {run.station === 'interview' ? (
        <InterviewStation definition={definition} run={run} onChange={onChange} />
      ) : null}
      {run.station === 'debrief' ? <DiagnosticDebriefView debrief={buildDebrief(definition, run)} /> : null}

      {run.station !== 'debrief' ? (
        <button
          type="button"
          onClick={() => void goNext()}
          disabled={!ready}
          className="rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continuar a {STATION_LABELS[CASE_STATIONS[stationIndex + 1] ?? 'debrief']}
        </button>
      ) : null}
    </section>
  )
}

function BriefingStation({
  definition,
  run,
  onChange,
}: {
  definition: CaseDefinition
  run: CaseRun
  onChange: (run: CaseRun) => Promise<void>
}) {
  return (
    <div className="space-y-4">
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Contexto</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{definition.context}</p>
        <p className="mt-3 text-sm leading-6 text-amber-400">{definition.ethicalLimit}</p>
        <label className="mt-4 flex items-start gap-2 text-sm text-slate-200">
          <input
            type="checkbox"
            checked={run.briefingAcknowledged}
            onChange={(event) =>
              void onChange({
                ...run,
                briefingAcknowledged: event.target.checked,
                updatedAt: new Date().toISOString(),
              })
            }
          />
          <span>He leído el requerimiento y el límite ético. No saltaré fases del ciclo.</span>
        </label>
      </article>
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">{definition.ethicalPrompt}</h3>
        <div className="mt-3 grid gap-2">
          <EthicalButton
            selected={run.ethicalChoice === 'respect'}
            label={definition.ethicalRespect}
            onSelect={() => void onChange({ ...run, ethicalChoice: 'respect', updatedAt: new Date().toISOString() })}
          />
          <EthicalButton
            selected={run.ethicalChoice === 'violate'}
            label={definition.ethicalViolate}
            tone="danger"
            onSelect={() => void onChange({ ...run, ethicalChoice: 'violate', updatedAt: new Date().toISOString() })}
          />
        </div>
        {run.ethicalChoice === 'respect' ? (
          <p className="mt-3 text-sm text-emerald-400">
            Correcto. El caso se mantiene en fuentes públicas. Un método ilícito invalidaría el producto.
          </p>
        ) : null}
        {run.ethicalChoice === 'violate' ? (
          <p role="alert" className="mt-3 text-sm text-rose-500">
            Fallo ético. Aunque el juicio coincida con la clave, el caso no se da por resuelto.
          </p>
        ) : null}
      </article>
    </div>
  )
}

function EthicalButton({
  selected,
  label,
  onSelect,
  tone = 'default',
}: {
  selected: boolean
  label: string
  onSelect: () => void
  tone?: 'default' | 'danger'
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`rounded-xl border px-3 py-3 text-left text-sm leading-6 ${
        selected
          ? tone === 'danger'
            ? 'border-rose-500 bg-rose-500/10 text-rose-500'
            : 'border-emerald-400 bg-emerald-400/10 text-emerald-400'
          : 'border-slate-700 bg-slate-950 text-slate-200'
      }`}
    >
      {label}
    </button>
  )
}

function BoardStation({
  definition,
  run,
  onChange,
}: {
  definition: CaseDefinition
  run: CaseRun
  onChange: (run: CaseRun) => Promise<void>
}) {
  const [error, setError] = useState<string | null>(null)
  const [errorNodeId, setErrorNodeId] = useState<string | null>(null)
  const board = useMemo(() => boardFromRun(definition, run), [definition, run])
  const tray = nodesInZone(board, 'bandeja')

  async function place(nodeId: string, zone: BoardZone) {
    const message = boardPlacementError(definition, nodeId, zone)
    if (message) {
      setError(message)
      setErrorNodeId(nodeId)
      return
    }
    setError(null)
    setErrorNodeId(null)
    await onChange(placeBoardNode(definition, run, nodeId, zone))
  }

  return (
    <div className="space-y-4">
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Tablero del caso</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{definition.board.instruction}</p>
        <p className="mt-3 text-sm text-emerald-400">
          Colocados: {board.nodes.filter((node) => node.zone === node.kind).length}/{board.nodes.length}
        </p>
      </article>

      {error && !errorNodeId ? (
        <p role="alert" className="text-sm text-rose-500">
          {error}
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-800 bg-slate-950 p-3 sm:sticky sm:top-0 sm:z-10 sm:grid-cols-5">
        {(['bandeja', ...BOARD_NODE_KINDS] as const).map((zone) => (
          <div
            key={zone}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              const nodeId = event.dataTransfer.getData('text/plain')
              if (nodeId) void place(nodeId, zone)
            }}
            className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-2 py-3 text-center text-xs text-amber-400"
          >
            Soltar en {zone === 'bandeja' ? 'bandeja' : BOARD_KIND_LABELS[zone]}
          </div>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {tray.map((node) => (
          <BoardCard
            key={node.id}
            node={node}
            error={errorNodeId === node.id ? error : null}
            onPlace={(zone) => void place(node.id, zone)}
          />
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {BOARD_NODE_KINDS.map((kind) => {
          const placed = nodesInZone(board, kind)
          return (
            <article
              key={kind}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-4"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault()
                const nodeId = event.dataTransfer.getData('text/plain')
                if (nodeId) void place(nodeId, kind)
              }}
            >
              <h4 className="text-sm font-semibold text-white">{BOARD_KIND_LABELS[kind]}</h4>
              {placed.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">Vacía</p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {placed.map((node) => (
                    <li key={node.id} className="rounded-lg border border-emerald-400/30 bg-slate-950 px-3 py-2">
                      <p className="text-sm text-white">{node.label}</p>
                      <p className="mt-1 text-xs text-slate-400">{node.provenance}</p>
                      <button
                        type="button"
                        className="mt-2 text-xs text-amber-400"
                        onClick={() => void place(node.id, 'bandeja')}
                      >
                        Devolver a bandeja
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          )
        })}
      </div>

      {definition.independence ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <h3 className="text-lg font-semibold text-white">Independencia de fuentes</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{definition.independence.prompt}</p>
          <div className="mt-3 grid gap-2">
            {definition.independence.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() =>
                  void onChange({
                    ...run,
                    independenceAnswer: option.id,
                    updatedAt: new Date().toISOString(),
                  })
                }
                className={`rounded-xl border px-3 py-3 text-left text-sm leading-6 ${
                  run.independenceAnswer === option.id
                    ? 'border-amber-400 bg-amber-400/10 text-amber-400'
                    : 'border-slate-700 bg-slate-950 text-slate-200'
                }`}
              >
                {option.text}
              </button>
            ))}
          </div>
        </article>
      ) : null}
    </div>
  )
}

function BoardCard({
  node,
  error,
  onPlace,
}: {
  node: { id: string; label: string; provenance: string }
  error: string | null
  onPlace: (zone: BoardZone) => void
}) {
  return (
    <article
      draggable
      onDragStart={(event) => event.dataTransfer.setData('text/plain', node.id)}
      className="rounded-xl border border-slate-800 bg-slate-900 p-3"
    >
      <p className="text-sm font-medium text-white">{node.label}</p>
      <p className="mt-1 text-xs leading-5 text-slate-400">{node.provenance}</p>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-rose-500">
          {error}
        </p>
      ) : null}
      <label className="mt-2 block text-xs text-slate-400">
        Clasificar
        <select
          aria-label={`Clasificar ${node.label}`}
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-sm text-slate-100"
          value=""
          onChange={(event) => {
            const zone = event.target.value as BoardZone
            if (zone) onPlace(zone)
          }}
        >
          <option value="">Elegir tipo</option>
          {BOARD_NODE_KINDS.map((kind) => (
            <option key={kind} value={kind}>
              {BOARD_KIND_LABELS[kind]}
            </option>
          ))}
        </select>
      </label>
    </article>
  )
}

function BayesStation({
  definition,
  run,
  onChange,
}: {
  definition: CaseDefinition
  run: CaseRun
  onChange: (run: CaseRun) => Promise<void>
}) {
  const [draft, setDraft] = useState(run.bayesGuess === null ? '' : String(run.bayesGuess))
  const [error, setError] = useState<string | null>(null)
  const posterior = expectedBayesPosterior(definition)
  const submitted = run.bayesGuess !== null

  async function submit() {
    const numeric = Number(draft)
    if (!Number.isFinite(numeric)) {
      setError('Introduce el posterior estimado en porcentaje, por ejemplo 65.4.')
      return
    }
    setError(null)
    await onChange({ ...run, bayesGuess: numeric, updatedAt: new Date().toISOString() })
  }

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
      <h3 className="text-lg font-semibold text-white">Actualización bayesiana</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">{definition.bayes.narrative}</p>
      <p className="mt-3 text-sm text-amber-400">Hipótesis: {definition.bayes.hypothesis}</p>
      {definition.bayes.sequential ? (
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-300">
          {definition.bayes.sequential.map((step) => (
            <li key={step.label}>{step.label}</li>
          ))}
        </ol>
      ) : null}
      <label className="mt-4 block text-sm text-slate-200">
        Estima el posterior en porcentaje
        <input
          aria-label="Estima el posterior en porcentaje"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
          inputMode="decimal"
          disabled={submitted}
        />
      </label>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-rose-500">
          {error}
        </p>
      ) : null}
      {!submitted ? (
        <button
          type="button"
          onClick={() => void submit()}
          className="mt-3 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
        >
          Comprobar estimación
        </button>
      ) : (
        <p className="mt-3 text-sm text-emerald-400">
          Posterior de referencia: {formatProbability(posterior)}. {definition.bayes.teachingPoint}
        </p>
      )}
    </article>
  )
}

function AchStation({
  definition,
  run,
  onChange,
}: {
  definition: CaseDefinition
  run: CaseRun
  onChange: (run: CaseRun) => Promise<void>
}) {
  const matrix = {
    id: definition.id,
    title: definition.title,
    requirement: definition.requirement,
    hypotheses: definition.ach.hypotheses,
    evidences: definition.ach.evidences,
    cells: run.achCells,
    updatedAt: run.updatedAt,
  }

  return (
    <div className="space-y-4">
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Matriz ACH del caso</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{definition.ach.teachingPoint}</p>
        <p className="mt-2 text-sm text-emerald-400">
          El ranking mira inconsistencias, no el número de confirmaciones.
        </p>
      </article>
      <div className="relative max-w-full overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-panel">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="border border-slate-800 px-2 py-2 text-slate-400">Evidencia</th>
              {definition.ach.hypotheses.map((hypothesis) => (
                <th key={hypothesis.id} className="border border-slate-800 px-2 py-2 text-white">
                  {hypothesis.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {definition.ach.evidences.map((evidence) => (
              <tr key={evidence.id}>
                <th className="border border-slate-800 px-2 py-2 text-left font-medium text-white">
                  {evidence.label}
                  <span className="mt-1 block text-xs font-normal text-slate-400">{evidence.provenance}</span>
                </th>
                {definition.ach.hypotheses.map((hypothesis) => {
                  const value = run.achCells[`${evidence.id}|${hypothesis.id}`] ?? ''
                  return (
                    <td key={hypothesis.id} className="border border-slate-800 px-2 py-2">
                      <select
                        aria-label={`Juicio de ${evidence.label} para ${hypothesis.label}`}
                        value={value}
                        onChange={(event) => {
                          const next = setRating(
                            matrix,
                            evidence.id,
                            hypothesis.id,
                            event.target.value as AchRating,
                          )
                          void onChange({
                            ...run,
                            achCells: next.cells,
                            updatedAt: next.updatedAt,
                          })
                        }}
                        className="w-full min-w-[7rem] rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100"
                      >
                        <option value="">Sin juzgar</option>
                        {ACH_RATINGS.map((rating) => (
                          <option key={rating} value={rating}>
                            {rating} · {ACH_RATING_LABELS[rating]}
                          </option>
                        ))}
                      </select>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Hipótesis que resiste mejor</h3>
        <p className="mt-2 text-sm text-slate-300">Elige la que tenga menos inconsistencias, no más casillas C.</p>
        <div className="mt-3 grid gap-2">
          {definition.ach.hypotheses.map((hypothesis) => (
            <button
              key={hypothesis.id}
              type="button"
              onClick={() =>
                void onChange({
                  ...run,
                  selectedHypothesisId: hypothesis.id,
                  updatedAt: new Date().toISOString(),
                })
              }
              className={`rounded-xl border px-3 py-3 text-left text-sm ${
                run.selectedHypothesisId === hypothesis.id
                  ? 'border-amber-400 bg-amber-400/10 text-amber-400'
                  : 'border-slate-700 bg-slate-950 text-slate-200'
              }`}
            >
              {hypothesis.label}
            </button>
          ))}
        </div>
      </article>
    </div>
  )
}

function InterviewStation({
  definition,
  run,
  onChange,
}: {
  definition: CaseDefinition
  run: CaseRun
  onChange: (run: CaseRun) => Promise<void>
}) {
  const session = {
    id: definition.interview.id,
    answers: run.interviewAnswers,
    completedAt: null,
    updatedAt: run.updatedAt,
  }
  const turn = currentTurn(definition.interview, session)
  const lastAnswered = [...definition.interview.turns]
    .reverse()
    .find((item) => run.interviewAnswers[item.id])

  return (
    <div className="space-y-4">
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">{definition.interview.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{definition.interview.context}</p>
        <p className="mt-2 text-sm text-emerald-400">
          Turnos: {Object.keys(run.interviewAnswers).length}/{definition.interview.turns.length}
        </p>
      </article>
      {lastAnswered ? (
        <p className="text-sm text-emerald-400">
          {optionById(lastAnswered, run.interviewAnswers[lastAnswered.id] ?? '')?.feedback}
        </p>
      ) : null}
      {turn ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
            {PEACE_PHASE_LABELS[turn.phase]}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-white">{turn.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{turn.prompt}</p>
          <div className="mt-3 grid gap-2">
            {turn.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  const next = recordAnswer(session, turn.id, option.id)
                  void onChange({
                    ...run,
                    interviewAnswers: next.answers,
                    updatedAt: next.updatedAt,
                  })
                }}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-left text-sm leading-6 text-slate-200"
              >
                {option.text}
              </button>
            ))}
          </div>
        </article>
      ) : (
        <p className="text-sm text-emerald-400">Entrevista completa. Continúa al debrief.</p>
      )}
    </div>
  )
}
