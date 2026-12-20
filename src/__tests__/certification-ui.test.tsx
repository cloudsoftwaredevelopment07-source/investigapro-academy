import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { createEmptyRun } from '../core/cases'
import { PROGRESSIVE_CASES } from '../data/cases'
import { FINAL_EXAM } from '../data/exam'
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

describe('centro de certificación en la interfaz', () => {
  beforeEach(async () => {
    await resetStores()
  })

  it('rinde el examen integrado, emite la constancia y la persiste', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir centro de certificación' }))
    expect(await screen.findByRole('heading', { name: 'Centro de certificación' })).toBeInTheDocument()
    await user.click(await screen.findByRole('button', { name: 'Rendir examen integrado' }))
    expect(await screen.findByRole('heading', { name: 'Examen teórico y práctico integrado' })).toBeInTheDocument()

    for (const question of FINAL_EXAM.questions) {
      const option = question.options.find((item) => item.id === question.correctOptionId)
      expect(option).toBeDefined()
      if (!option) continue
      await user.click(screen.getByLabelText(option.text))
    }
    await user.click(screen.getByRole('button', { name: 'Corregir examen' }))
    expect(await screen.findByText(/Examen aprobado/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Volver a certificación' }))
    await user.type(screen.getByLabelText('Nombre para la constancia'), 'Ana Ruiz')
    await user.click(screen.getByRole('button', { name: 'Generar constancia local' }))
    expect(await screen.findByText('Ana Ruiz')).toBeInTheDocument()
    expect(screen.getByText(/No es un título oficial/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Imprimir constancia' })).toBeInTheDocument()
    const stored = await db.certificates.toArray()
    expect(stored).toHaveLength(1)
    expect(stored[0]?.payload).toContain('Ana Ruiz')
  })
})
