import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import {
  BOARD_KIND_LABELS,
  BOARD_NODE_KINDS,
  LINK_STRENGTH_LABELS,
  LINK_STRENGTHS,
  addBoardLink,
  boardMastery,
  moveNode,
  nodesInZone,
  type BoardNode,
  type EvidenceBoard,
  type LinkStrength,
} from '../../core/organization'

interface EvidenceBoardLabProps {
  board: EvidenceBoard
  onBack: () => void
  onChange: (board: EvidenceBoard) => Promise<void>
}

export function EvidenceBoardLab({ board, onBack, onChange }: EvidenceBoardLabProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [fromId, setFromId] = useState(board.nodes[0]?.id ?? '')
  const [toId, setToId] = useState(board.nodes[1]?.id ?? '')
  const [linkLabel, setLinkLabel] = useState('aparece en')
  const [strength, setStrength] = useState<LinkStrength>('no_corroborado')
  const [error, setError] = useState<string | null>(null)
  const [errorNodeId, setErrorNodeId] = useState<string | null>(null)
  const mastery = useMemo(() => boardMastery(board), [board])
  const tray = nodesInZone(board, 'bandeja')

  async function placeNode(nodeId: string, zone: BoardNode['zone']) {
    try {
      setError(null)
      setErrorNodeId(null)
      await onChange(moveNode(board, nodeId, zone))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No se pudo mover el nodo')
      setErrorNodeId(nodeId)
    }
  }

  async function createLink() {
    try {
      setError(null)
      setErrorNodeId(null)
      await onChange(addBoardLink(board, { fromId, toId, label: linkLabel, strength }))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No se pudo crear el vínculo')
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
        Volver a organización
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Tablero de evidencias</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Arrastra cada nodo a su zona o usa el selector. Entidad, evidencia, evento e hipótesis no se
          mezclan. Cada tarjeta conserva su procedencia. Un vínculo sin etiqueta no entra al tablero.
        </p>
        <p className="mt-3 text-sm text-emerald-400">
          Colocados: {mastery.placed}/{mastery.total}
          {mastery.kindsSeparated ? ' · tipos separados' : ''}
        </p>
      </header>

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
              if (nodeId) void placeNode(nodeId, zone)
            }}
            className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-2 py-3 text-center text-xs text-amber-400"
          >
            Soltar en {zone === 'bandeja' ? 'bandeja' : BOARD_KIND_LABELS[zone]}
          </div>
        ))}
      </div>

      <DropZone
        title="Bandeja de material sin clasificar"
        zone="bandeja"
        nodes={tray}
        onDropNode={(nodeId) => void placeNode(nodeId, 'bandeja')}
        onDragStart={setDraggingId}
        onMove={placeNode}
        error={error}
        errorNodeId={errorNodeId}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {BOARD_NODE_KINDS.map((kind) => (
          <DropZone
            key={kind}
            title={BOARD_KIND_LABELS[kind]}
            zone={kind}
            nodes={nodesInZone(board, kind)}
            onDropNode={(nodeId) => void placeNode(nodeId, kind)}
            onDragStart={setDraggingId}
            onMove={placeNode}
            highlight={draggingId !== null}
            error={error}
            errorNodeId={errorNodeId}
          />
        ))}
      </div>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Vínculos etiquetados</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          {board.links.map((link) => {
            const from = board.nodes.find((node) => node.id === link.fromId)
            const to = board.nodes.find((node) => node.id === link.toId)
            return (
              <li key={link.id} className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2">
                {from?.label} → {to?.label}: {link.label} · {LINK_STRENGTH_LABELS[link.strength]}
              </li>
            )
          })}
        </ul>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="text-sm text-slate-300">
            Desde
            <select
              value={fromId}
              onChange={(event) => setFromId(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            >
              {board.nodes.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-slate-300">
            Hacia
            <select
              value={toId}
              onChange={(event) => setToId(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            >
              {board.nodes.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-slate-300">
            Etiqueta del vínculo
            <input
              value={linkLabel}
              onChange={(event) => setLinkLabel(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </label>
          <label className="text-sm text-slate-300">
            Grado de corroboración
            <select
              value={strength}
              onChange={(event) => setStrength(event.target.value as LinkStrength)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            >
              {LINK_STRENGTHS.map((item) => (
                <option key={item} value={item}>
                  {LINK_STRENGTH_LABELS[item]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          type="button"
          onClick={() => void createLink()}
          className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950"
        >
          Añadir vínculo
        </button>
      </article>
    </section>
  )
}

function DropZone({
  title,
  zone,
  nodes,
  onDropNode,
  onDragStart,
  onMove,
  highlight = false,
  error,
  errorNodeId,
}: {
  title: string
  zone: BoardNode['zone']
  nodes: BoardNode[]
  onDropNode: (nodeId: string) => void
  onDragStart: (nodeId: string | null) => void
  onMove: (nodeId: string, zone: BoardNode['zone']) => Promise<void>
  highlight?: boolean
  error: string | null
  errorNodeId: string | null
}) {
  return (
    <section
      aria-label={title}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        const nodeId = event.dataTransfer.getData('text/plain')
        if (nodeId) onDropNode(nodeId)
      }}
      className={`rounded-2xl border bg-slate-900 p-4 shadow-panel ${
        highlight ? 'border-amber-400/50' : 'border-slate-800'
      }`}
    >
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1 text-xs text-slate-400">Zona: {zone}</p>
      <ul className="mt-3 space-y-3">
        {nodes.map((node) => (
          <li key={node.id}>
            <article
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData('text/plain', node.id)
                onDragStart(node.id)
              }}
              onDragEnd={() => onDragStart(null)}
              className="rounded-xl border border-slate-800 bg-slate-950 p-3"
            >
              <p className="text-sm font-medium text-white">{node.label}</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">{node.provenance}</p>
              <label className="mt-2 block text-xs text-slate-300">
                Colocar {node.label}
                <select
                  value={node.zone}
                  onChange={(event) => void onMove(node.id, event.target.value as BoardNode['zone'])}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-sm text-white"
                >
                  <option value="bandeja">Bandeja</option>
                  {BOARD_NODE_KINDS.map((kind) => (
                    <option key={kind} value={kind}>
                      {BOARD_KIND_LABELS[kind]}
                    </option>
                  ))}
                </select>
              </label>
              {error && errorNodeId === node.id ? (
                <p role="alert" className="mt-2 text-xs leading-5 text-rose-500">
                  {error}
                </p>
              ) : null}
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
