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
import { useLabStore } from '../store/labStore'
import { useOrganizationStore } from '../store/organizationStore'
import { useProgressStore } from '../store/progressStore'
import { useQuizStore } from '../store/quizStore'
import { PROGRESSIVE_CASES } from '../data/cases'
import { createEmptyRun } from '../core/cases'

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

describe('casos progresivos en la interfaz', () => {
  beforeEach(async () => {
    await resetStores()
  })

  it('abre el caso simple, respeta el límite ético y persiste una clasificación', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir casos progresivos' }))
    expect(await screen.findByRole('heading', { name: 'Casos progresivos integrados' })).toBeInTheDocument()
    expect(screen.getByText(/Se desbloquea al cerrar el caso simple/)).toBeInTheDocument()

    await user.click(await screen.findByRole('button', { name: 'Abrir Cartel de agua no potable' }))
    expect(await screen.findByRole('heading', { name: 'Cartel de agua no potable' })).toBeInTheDocument()

    await user.click(screen.getByRole('checkbox', { name: /He leído el requerimiento/ }))
    await user.click(
      screen.getByRole('button', {
        name: /Pedir al vecino, en el grupo público/,
      }),
    )
    await user.click(screen.getByRole('button', { name: 'Continuar a Tablero' }))

    expect(await screen.findByRole('heading', { name: 'Tablero del caso' })).toBeInTheDocument()
    await user.selectOptions(
      screen.getByLabelText('Clasificar Foto del cartel con el número 2026-0312'),
      'evidencia',
    )
    expect(await screen.findByText(/Colocados: 1\//)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Evidencia' })).toBeInTheDocument()
    expect(screen.getByText('Foto del cartel con el número 2026-0312')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Devolver a bandeja' })).toBeInTheDocument()
    const stored = await db.caseRuns.get('case-cartel-simple')
    expect(stored?.payload).toContain('"n-foto":"evidencia"')
    expect(stored?.payload).toContain('"ethicalChoice":"respect"')
  })

  it('abre los casos desde M8 y mantiene bloqueado el multi-fuente', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Estudiar M8' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir casos integrados' }))
    expect(await screen.findByRole('heading', { name: 'Casos progresivos integrados' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Abrir Tres cuentas/ })).not.toBeInTheDocument()
    expect(screen.getByText(/Se desbloquea al cerrar el caso simple/)).toBeInTheDocument()
  })
})
