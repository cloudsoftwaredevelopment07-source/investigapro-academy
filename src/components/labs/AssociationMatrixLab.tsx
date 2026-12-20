import { ArrowLeft } from 'lucide-react'
import { MATRIX_GUIDE } from '../../data/organization'
import {
  ASSOCIATION_CELL_LABELS,
  ASSOCIATION_CELLS,
  analyzeLinks,
  emptyAssociationCount,
  getCell,
  setCell,
  type AssociationCell,
  type AssociationMatrix,
} from '../../core/organization'

interface AssociationMatrixLabProps {
  matrix: AssociationMatrix
  onBack: () => void
  onChange: (matrix: AssociationMatrix) => Promise<void>
}

export function AssociationMatrixLab({ matrix, onBack, onChange }: AssociationMatrixLabProps) {
  const analysis = analyzeLinks(matrix)
  const emptyCells = emptyAssociationCount(matrix)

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
        <h2 className="text-2xl font-semibold text-white">Matriz de asociación y link analysis</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Cada celda declara el tipo de vínculo. El vacío también informa. El nodo con más enlaces no es
          automáticamente el autor: la centralidad puede reflejar cobertura, republicación o un rol de
          intermediario.
        </p>
        <p className="mt-3 text-sm text-emerald-400">Celdas vacías explícitas: {emptyCells}</p>
      </header>

      <div className="relative max-w-full overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-panel">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="border border-slate-800 px-2 py-2 text-slate-400">Entidad</th>
              {matrix.entityIds.map((columnId) => (
                <th key={columnId} className="border border-slate-800 px-2 py-2 text-white">
                  {matrix.entityLabels[columnId]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.entityIds.map((rowId) => (
              <tr key={rowId}>
                <th className="border border-slate-800 px-2 py-2 text-white">{matrix.entityLabels[rowId]}</th>
                {matrix.entityIds.map((columnId) => {
                  const value = getCell(matrix, rowId, columnId)
                  if (rowId === columnId) {
                    return (
                      <td key={columnId} className="border border-slate-800 px-2 py-2 text-slate-500">
                        —
                      </td>
                    )
                  }
                  return (
                    <td key={columnId} className="border border-slate-800 px-2 py-2">
                      <select
                        aria-label={`Vínculo entre ${matrix.entityLabels[rowId]} y ${matrix.entityLabels[columnId]}`}
                        value={value}
                        onChange={(event) =>
                          void onChange(setCell(matrix, rowId, columnId, event.target.value as AssociationCell))
                        }
                        className="w-full min-w-[9rem] rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-white"
                      >
                        {ASSOCIATION_CELLS.map((cell) => (
                          <option key={cell} value={cell}>
                            {ASSOCIATION_CELL_LABELS[cell]}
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
        <h3 className="text-lg font-semibold text-white">Criterio de celdas</h3>
        <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
          {MATRIX_GUIDE.map((item) => (
            <li key={item.pair}>
              <span className="text-amber-400">{item.pair}: </span>
              {item.teaching}
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
        <h3 className="text-lg font-semibold text-white">Link analysis</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          {analysis.map((node) => (
            <li key={node.entityId} className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2">
              {node.label}: {node.degree} vínculos · {node.corroboratedDegree} corroborados
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-6 text-rose-500">
          Un grado alto no prueba autoría. El medio local puede quedar en el centro porque republicó a
          varias partes.
        </p>
      </article>
    </section>
  )
}
