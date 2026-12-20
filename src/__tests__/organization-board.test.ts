import { describe, expect, it } from 'vitest'
import { addBoardLink, boardMastery, moveNode, nodesInZone } from '../core/organization'
import { createSeedBoard } from '../data/organization'

describe('tablero de evidencias', () => {
  it('arranca con nodos reales en bandeja y exige separar tipos', () => {
    const board = createSeedBoard()
    expect(board.nodes.length).toBeGreaterThanOrEqual(8)
    expect(nodesInZone(board, 'bandeja')).toHaveLength(board.nodes.length)
    expect(board.nodes.some((node) => node.kind === 'hipotesis')).toBe(true)
    expect(board.nodes.every((node) => node.provenance.length > 20)).toBe(true)
  })

  it('coloca un nodo solo en la zona de su tipo', () => {
    const board = createSeedBoard()
    const moved = moveNode(board, 'ent-cuenta', 'entidad')
    expect(moved.nodes.find((node) => node.id === 'ent-cuenta')?.zone).toBe('entidad')
    expect(() => moveNode(board, 'hip-autentico', 'evidencia')).toThrow(/Hipótesis/)
    expect(() => moveNode(board, 'evi-boletin', 'entidad')).toThrow(/Evidencia/)
  })

  it('exige etiqueta en cada vínculo y mide el dominio del tablero', () => {
    let board = createSeedBoard()
    for (const node of board.nodes) {
      board = moveNode(board, node.id, node.kind)
    }
    const mastery = boardMastery(board)
    expect(mastery.kindsSeparated).toBe(true)
    expect(mastery.placed).toBe(board.nodes.length)
    expect(() =>
      addBoardLink(board, {
        fromId: 'evi-eslogan',
        toId: 'ent-cuenta',
        label: '   ',
        strength: 'coincidencia',
      }),
    ).toThrow(/etiqueta/)

    const linked = addBoardLink(board, {
      fromId: 'evi-eslogan',
      toId: 'ent-cuenta',
      label: 'comparte eslogan, no corroborado',
      strength: 'coincidencia',
    })
    expect(linked.links.some((link) => link.strength === 'coincidencia')).toBe(true)
  })
})
