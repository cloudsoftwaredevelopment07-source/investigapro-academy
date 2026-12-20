import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { useAcademyStore } from '../store/academyStore'
import { useAnalysisStore } from '../store/analysisStore'
import { useCaseStore } from '../store/caseStore'
import { usePathStore } from '../store/pathStore'
import { useCertificationStore } from '../store/certificationStore'
import { createEmptyRun } from '../core/cases'
import { PROGRESSIVE_CASES } from '../data/cases'
import { useLabStore } from '../store/labStore'
import { useOrganizationStore } from '../store/organizationStore'
import { useProgressStore } from '../store/progressStore'
import { useQuizStore } from '../store/quizStore'

async function resetStores() {
  await db.delete()
  await db.open()
  useAcademyStore.setState({ persistence: 'idle', lastOpenedAt: null, errorMessage: null })
  useProgressStore.setState({ records: [], loaded: false, lastLessonId: null })
  useQuizStore.setState({ attempts: [], loaded: false })
  useLabStore.setState({ results: [], loaded: false })
  useOrganizationStore.setState({ board: null, timeline: null, matrix: null, loaded: false })
  useAnalysisStore.setState({ ach: null, assumptions: null, peace: null, loaded: false })
  useCaseStore.setState({
    runs: PROGRESSIVE_CASES.map((item) => createEmptyRun(item.id)),
    loaded: false,
  })
  usePathStore.setState({ pathId: 'integral', loaded: false })
  useCertificationStore.setState({ attempts: [], certificates: [], holderName: '', loaded: false })
}

describe('ACH, asunciones y PEACE en la interfaz', () => {
  beforeEach(async () => {
    await resetStores()
  })

  it('llena una celda ACH, muestra el foco en inconsistencias y persiste', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir ACH, asunciones y PEACE' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir Matriz ACH' }))
    expect(await screen.findByRole('heading', { name: 'Matriz ACH' })).toBeInTheDocument()

    await user.selectOptions(
      screen.getByLabelText(/Juicio de El corte ocurre a las 21:04, fuera de la ventana anunciada para H1/),
      'I',
    )
    expect(await screen.findByText(/Celdas: 1\//)).toBeInTheDocument()
    expect(screen.getByText(/El ranking mira inconsistencias/)).toBeInTheDocument()
    const stored = await db.analysisAch.get('ach-corte-suministro')
    expect(stored?.payload).toContain('"e2|h1":"I"')
  })

  it('abre Key Assumptions desde M6 y registra un indicador de ruptura', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Estudiar M6' }))
    await user.click(screen.getByRole('button', { name: 'Abrir ACH y asunciones clave' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir Key Assumptions Check' }))

    expect(await screen.findByRole('heading', { name: 'Key Assumptions Check' })).toBeInTheDocument()
    const field = screen.getByLabelText(/Indicador de ruptura de El aviso municipal/)
    await user.type(field, 'Un sello o hash del boletín que no coincida con el archivo del operador.')
    expect(await screen.findByText(/Indicadores de ruptura redactados: 1\//)).toBeInTheDocument()
  })

  it('elige el challenge justo en el simulador PEACE', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir ACH, asunciones y PEACE' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir Simulador PEACE' }))
    expect(await screen.findByRole('heading', { name: 'Simulador PEACE + Cognitive Interview' })).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', {
        name: /Definir temas \(reloj del parte, ventana de mantenimiento, qué vio\)/,
      }),
    )
    expect(await screen.findByText(/el challenge para Account/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Engage and explain' })).toBeInTheDocument()
  })
})
