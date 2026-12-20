import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { createEmptyRun } from '../core/cases'
import { MAIN_CONTENT_ID, SKIP_LINK_LABEL } from '../core/production'
import { PROGRESSIVE_CASES } from '../data/cases'
import { useAcademyStore } from '../store/academyStore'
import { useAnalysisStore } from '../store/analysisStore'
import { useCaseStore } from '../store/caseStore'
import { useCertificationStore } from '../store/certificationStore'
import { useLabStore } from '../store/labStore'
import { useOrganizationStore } from '../store/organizationStore'
import { usePathStore } from '../store/pathStore'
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

describe('UX responsive y hubs del tablero', () => {
  beforeEach(async () => {
    await resetStores()
  })

  it('expone salto al contenido y abre cada hub sin romper el marco', async () => {
    const user = userEvent.setup()
    render(<App />)

    const skip = screen.getByRole('link', { name: SKIP_LINK_LABEL })
    expect(skip).toHaveAttribute('href', `#${MAIN_CONTENT_ID}`)
    expect(document.getElementById(MAIN_CONTENT_ID)).toHaveAttribute('tabindex', '-1')

    await user.click(await screen.findByRole('button', { name: 'Abrir laboratorios' }))
    expect(await screen.findByRole('heading', { name: 'Calculadora Bayesiana' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Volver al tablero' }))

    await user.click(await screen.findByRole('button', { name: 'Abrir herramientas de organización' }))
    expect(await screen.findByRole('heading', { name: 'Organización de información' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Volver al tablero' }))

    await user.click(await screen.findByRole('button', { name: 'Abrir ACH, asunciones y PEACE' }))
    expect(await screen.findByRole('heading', { name: 'Análisis estructurado y entrevista' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Volver al tablero' }))

    await user.click(await screen.findByRole('button', { name: 'Abrir casos progresivos' }))
    expect(await screen.findByRole('heading', { name: 'Casos progresivos integrados' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Volver al tablero' }))

    await user.click(await screen.findByRole('button', { name: 'Abrir aula virtual' }))
    expect(await screen.findByRole('heading', { name: 'Aula virtual' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Volver al tablero' }))

    await user.click(await screen.findByRole('button', { name: 'Abrir centro de certificación' }))
    expect(await screen.findByRole('heading', { name: 'Centro de certificación' })).toBeInTheDocument()
    expect(screen.getByText(/quizzes de módulo, no este examen/)).toBeInTheDocument()
  })
})
