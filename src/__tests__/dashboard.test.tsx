import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { useAcademyStore } from '../store/academyStore'
import { useProgressStore } from '../store/progressStore'
import { useQuizStore } from '../store/quizStore'
import { useLabStore } from '../store/labStore'
import { useOrganizationStore } from '../store/organizationStore'
import { useAnalysisStore } from '../store/analysisStore'
import { useCaseStore } from '../store/caseStore'
import { usePathStore } from '../store/pathStore'
import { useCertificationStore } from '../store/certificationStore'
import { createEmptyRun } from '../core/cases'
import { PROGRESSIVE_CASES } from '../data/cases'

describe('dashboard y lectura de lecciones', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
    useAcademyStore.setState({
      persistence: 'idle',
      lastOpenedAt: null,
      errorMessage: null,
    })
    useProgressStore.setState({
      records: [],
      loaded: false,
      lastLessonId: null,
    })
    useQuizStore.setState({
      attempts: [],
      loaded: false,
    })
    useLabStore.setState({
      results: [],
      loaded: false,
    })
    useOrganizationStore.setState({
      board: null,
      timeline: null,
      matrix: null,
      loaded: false,
    })
    useAnalysisStore.setState({
      ach: null,
      assumptions: null,
      peace: null,
      loaded: false,
    })
    useCaseStore.setState({
      runs: PROGRESSIVE_CASES.map((item) => createEmptyRun(item.id)),
      loaded: false,
    })
    usePathStore.setState({ pathId: 'integral', loaded: false })
    useCertificationStore.setState({ attempts: [], certificates: [], holderName: '', loaded: false })
  })

  it('muestra el tablero de progreso y permite abrir una lección real', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Tablero de progreso' })).toBeInTheDocument()
    expect(screen.getByText(/0 de 30 lecciones completadas/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Estudiar M1' }))
    expect(
      await screen.findByRole('heading', {
        name: 'Fundamentos de la Investigación y el Ciclo de Inteligencia',
      }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Qué es investigación, información e inteligencia/ }))
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Qué es investigación, información e inteligencia',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Objetivos de aprendizaje' })).toBeInTheDocument()
    expect(screen.getByText(/Un dato es una observación aislada/)).toBeInTheDocument()
  })

  it('persiste la finalización de una lección y actualiza el tablero', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Estudiar M1' }))
    await user.click(screen.getByRole('button', { name: /Qué es investigación, información e inteligencia/ }))
    await user.click(screen.getByRole('button', { name: 'Marcar lección como completada' }))

    expect(await screen.findByText('Completada')).toBeInTheDocument()
    await expect(db.lessonProgress.get('m1-l1')).resolves.toMatchObject({ status: 'completed' })

    await user.click(screen.getByRole('button', { name: 'Volver al módulo' }))
    await user.click(screen.getByRole('button', { name: 'Volver al tablero' }))
    expect(await screen.findByText(/1 de 30 lecciones completadas/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Continuar: 1.2/ })).toBeInTheDocument()
  })
})
