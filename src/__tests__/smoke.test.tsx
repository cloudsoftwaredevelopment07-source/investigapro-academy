import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { ACADEMY_MODULES, COMPETENCY_DIMENSIONS } from '../data/program'

describe('InvestigaPro Academy smoke', () => {
  it('renderiza el nombre de la academia y el programa de ocho módulos', async () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'InvestigaPro Academy' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute('href', '#contenido')
    expect(screen.getByRole('heading', { name: 'Programa de ocho módulos' })).toBeInTheDocument()
    expect(ACADEMY_MODULES).toHaveLength(8)

    for (const academyModule of ACADEMY_MODULES) {
      expect(screen.getByRole('heading', { name: academyModule.title })).toBeInTheDocument()
    }
  })

  it('expone las cinco dimensiones del índice de competencia al 20 %', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Índice de competencia multidimensional' })).toBeInTheDocument()
    expect(COMPETENCY_DIMENSIONS).toHaveLength(5)
    expect(COMPETENCY_DIMENSIONS.every((dimension) => dimension.weight === 0.2)).toBe(true)

    for (const dimension of COMPETENCY_DIMENSIONS) {
      expect(screen.getByText(dimension.label)).toBeInTheDocument()
    }
  })
})
