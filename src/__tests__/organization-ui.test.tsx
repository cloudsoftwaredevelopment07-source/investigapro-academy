import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { useAcademyStore } from '../store/academyStore'
import { useLabStore } from '../store/labStore'
import { useOrganizationStore } from '../store/organizationStore'
import { useAnalysisStore } from '../store/analysisStore'
import { useCaseStore } from '../store/caseStore'
import { usePathStore } from '../store/pathStore'
import { useCertificationStore } from '../store/certificationStore'
import { createEmptyRun } from '../core/cases'
import { PROGRESSIVE_CASES } from '../data/cases'
import { useProgressStore } from '../store/progressStore'
import { useQuizStore } from '../store/quizStore'

describe('herramientas de organización en la interfaz', () => {
  beforeEach(async () => {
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
  })

  it('clasifica una evidencia en el tablero y persiste la zona', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir herramientas de organización' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir Tablero de evidencias' }))
    expect(await screen.findByRole('heading', { name: 'Tablero de evidencias' })).toBeInTheDocument()

    await user.selectOptions(
      screen.getByLabelText('Colocar Boletín del operador: corte real a las 21:04'),
      'entidad',
    )
    expect(await screen.findByRole('alert')).toHaveTextContent(/es Evidencia, no Entidad/)
    await user.selectOptions(
      screen.getByLabelText('Colocar Boletín del operador: corte real a las 21:04'),
      'evidencia',
    )
    expect(await screen.findByText(/Colocados: 1\//)).toBeInTheDocument()
    const stored = await db.organizationBoards.get('board-aviso-vecinal')
    expect(stored?.payload).toContain('"zone":"evidencia"')
  })

  it('muestra el hueco del timeline y guarda una pregunta de recolección', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Estudiar M4' }))
    await user.click(screen.getByRole('button', { name: 'Abrir tablero, timeline y matriz' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir Timeline interactivo' }))

    expect(await screen.findByRole('heading', { name: 'Timeline interactivo' })).toBeInTheDocument()
    expect(screen.getAllByText(/Hueco de/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText(/Hueco de 294 min entre/)).toBeInTheDocument()
    expect(screen.getAllByText(/Hora del hecho:/).length).toBeGreaterThan(3)

    const field = screen.getAllByLabelText('Pregunta de recolección para este hueco')[0]
    expect(field).toBeDefined()
    if (!field) return
    await user.type(field, 'Pedir cámaras públicas y peajes en el intervalo vacío.')
    await user.click(screen.getAllByRole('button', { name: 'Guardar pregunta del hueco' })[0]!)
    expect(await screen.findByText(/Registrada: Pedir cámaras públicas/)).toBeInTheDocument()
  })

  it('marca una coincidencia en la matriz y muestra el aviso de centralidad', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir herramientas de organización' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir Matriz de asociación' }))
    expect(await screen.findByRole('heading', { name: 'Matriz de asociación y link analysis' })).toBeInTheDocument()

    await user.selectOptions(
      screen.getByLabelText('Vínculo entre Cuenta @alerta_vecinal y Cuenta con el mismo eslogan'),
      'coincidencia',
    )
    expect(await screen.findByText(/Un grado alto no prueba autoría/)).toBeInTheDocument()
    const stored = await db.organizationMatrices.get('matrix-aviso-vecinal')
    expect(stored?.payload).toContain('coincidencia')
  })
})
