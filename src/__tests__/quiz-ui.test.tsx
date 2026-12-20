import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { getQuizByModuleId } from '../data/quizzes'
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

describe('quiz de módulo en la interfaz', () => {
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

  it('permite rendir el quiz de M1, persistir el intento y mostrar dominio', async () => {
    const user = userEvent.setup()
    const quiz = getQuizByModuleId('m1')
    expect(quiz).toBeDefined()
    if (!quiz) return

    render(<App />)
    await user.click(await screen.findByRole('button', { name: 'Estudiar M1' }))
    await user.click(screen.getByRole('button', { name: 'Rendir quiz del módulo' }))

    expect(await screen.findByRole('heading', { name: quiz.title })).toBeInTheDocument()

    for (const question of quiz.questions) {
      const option = question.options.find((item) => item.id === question.correctOptionId)
      expect(option).toBeDefined()
      if (!option) continue
      await user.click(screen.getByLabelText(option.text))
    }

    await user.click(screen.getByRole('button', { name: 'Corregir quiz' }))
    expect(await screen.findByText(/Dominio del módulo/)).toBeInTheDocument()
    expect(await db.quizAttempts.count()).toBe(1)
  })
})
