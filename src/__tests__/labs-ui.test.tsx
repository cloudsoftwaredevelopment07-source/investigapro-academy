import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { ADMIRALTY_EXERCISES } from '../data/labs'
import { CREDIBILITY_LABELS, RELIABILITY_LABELS } from '../core/admiralty'
import { useAcademyStore } from '../store/academyStore'
import { useLabStore } from '../store/labStore'
import { useProgressStore } from '../store/progressStore'
import { useQuizStore } from '../store/quizStore'
import { useOrganizationStore } from '../store/organizationStore'
import { useAnalysisStore } from '../store/analysisStore'
import { useCaseStore } from '../store/caseStore'
import { usePathStore } from '../store/pathStore'
import { useCertificationStore } from '../store/certificationStore'
import { createEmptyRun } from '../core/cases'
import { PROGRESSIVE_CASES } from '../data/cases'

describe('laboratorios interactivos en la interfaz', () => {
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

  it('abre la calculadora Bayesiana, comprueba un posterior y persiste el resultado', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir laboratorios' }))
    expect(await screen.findByRole('heading', { name: 'Laboratorios interactivos' })).toBeInTheDocument()
    await user.click(await screen.findByRole('button', { name: 'Abrir Calculadora Bayesiana' }))

    expect(await screen.findByRole('heading', { name: 'Calculadora Bayesiana' })).toBeInTheDocument()
    expect(screen.queryByText(/Posterior P\(H\|E\) = 33.3 %/)).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dos evidencias independientes sobre el mismo aviso' })).toBeInTheDocument()

    await user.type(screen.getByLabelText('Estima el posterior en porcentaje'), '33.3')
    await user.click(screen.getByRole('button', { name: 'Comprobar estimación' }))
    expect(await screen.findByText(/Correcto. El posterior es 33.3 %/)).toBeInTheDocument()
    expect(screen.getByText(/Posterior P\(H\|E\) = 33.3 %/)).toBeInTheDocument()
    await expect(db.labResults.count()).resolves.toBe(1)
  })

  it('califica un ejercicio Admiralty con escalas independientes', async () => {
    const user = userEvent.setup()
    const exercise = ADMIRALTY_EXERCISES[0]
    expect(exercise).toBeDefined()
    if (!exercise) return

    render(<App />)
    await user.click(await screen.findByRole('button', { name: 'Estudiar M3' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir grading Admiralty' }))

    expect(await screen.findByRole('heading', { name: 'Grading Admiralty/NATO' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Fiabilidad de la fuente' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Credibilidad de la información' })).toBeInTheDocument()

    await user.click(
      screen.getByLabelText(`${exercise.expected.reliability} · ${RELIABILITY_LABELS[exercise.expected.reliability]}`),
    )
    await user.click(
      screen.getByLabelText(`${exercise.expected.credibility} · ${CREDIBILITY_LABELS[exercise.expected.credibility]}`),
    )
    await user.click(screen.getByRole('button', { name: 'Evaluar calificación' }))
    expect(await screen.findByText(/Correcto. Tu par: A2. Esperado: A2/)).toBeInTheDocument()
  })

  it('entrena un rostro procedural y declara las limitaciones de la detección de engaño', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Estudiar M5' }))
    await user.click(await screen.findByRole('button', { name: 'Abrir entrenador de microexpresiones' }))

    expect(await screen.findByRole('heading', { name: 'Entrenador de microexpresiones' })).toBeInTheDocument()
    expect(screen.getByText(/carece de validez diagnóstica robusta/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Rostro procedural 1' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Alegría' }))
    expect(await screen.findByText(/Etiqueta observada: Alegría/)).toBeInTheDocument()
    expect(screen.getByText(/Completa primero los siete rostros/)).toBeInTheDocument()
  })
})
