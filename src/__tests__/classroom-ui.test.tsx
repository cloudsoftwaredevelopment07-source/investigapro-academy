import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { db } from '../core/db'
import { createEmptyRun } from '../core/cases'
import { PROGRESSIVE_CASES } from '../data/cases'
import { useAcademyStore } from '../store/academyStore'
import { useAnalysisStore } from '../store/analysisStore'
import { useCaseStore } from '../store/caseStore'
import { useLabStore } from '../store/labStore'
import { useOrganizationStore } from '../store/organizationStore'
import { usePathStore } from '../store/pathStore'
import { useCertificationStore } from '../store/certificationStore'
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

describe('aula virtual y selector de ruta', () => {
  beforeEach(async () => {
    await resetStores()
  })

  it('bloquea M2 en Integral hasta completar M1 y persiste el cambio a Fundamentos', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir aula virtual' }))
    expect(await screen.findByRole('heading', { name: 'Aula virtual' })).toBeInTheDocument()
    expect(screen.getAllByText(/Bloqueado en esta ruta/).length).toBeGreaterThan(0)
    expect(
      screen.queryByRole('button', { name: 'Rendir quiz de M2' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Qué es investigación, información e inteligencia/ }))
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Qué es investigación, información e inteligencia',
      }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Volver al aula' }))

    await user.click(await screen.findByRole('button', { name: 'Elegir Fundamentos' }))
    expect(await screen.findByRole('button', { name: 'Ruta Fundamentos activa' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /Microexpresiones|Simulaciones Integrales/ })).not.toBeInTheDocument()
    await expect(db.studyPreferences.get('current')).resolves.toMatchObject({ pathId: 'fundamentos' })
  })

  it('desbloquea el siguiente módulo al completar las lecciones y abre el mapa del ciclo', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Abrir aula virtual' }))
    await act(async () => {
      for (const lessonId of ['m1-l1', 'm1-l2', 'm1-l3', 'm1-l4']) {
        await useProgressStore.getState().completeLesson(lessonId)
      }
    })

    expect(await screen.findByRole('button', { name: 'Rendir quiz de M2' })).toBeInTheDocument()
    await user.click(await screen.findByRole('button', { name: 'Abrir mapa del ciclo y checklist ético' }))
    expect(await screen.findByRole('heading', { name: 'Mapa del ciclo de inteligencia' })).toBeInTheDocument()
    expect(screen.getByText(/Determinar, con fuentes públicas y en 48 horas/)).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', {
        name: /Un requerimiento: verificar si la foto es el boletín de hoy/,
      }),
    )
    expect(await screen.findByText(/Fase 2 de 6/)).toBeInTheDocument()
    expect(screen.getByText(/Sin requerimiento no hay ciclo/)).toBeInTheDocument()
  })
})
