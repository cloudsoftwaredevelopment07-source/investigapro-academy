import { beforeEach, describe, expect, it } from 'vitest'
import { db, openLocalStore, readMeta, writeMeta } from '../core/db'
import { useAcademyStore } from '../store/academyStore'

describe('almacén local Dexie y store Zustand', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
    useAcademyStore.setState({
      persistence: 'idle',
      lastOpenedAt: null,
      errorMessage: null,
    })
  })

  it('abre IndexedDB y persiste metadatos de la academia', async () => {
    await openLocalStore()
    await writeMeta('academyName', 'InvestigaPro Academy')

    await expect(readMeta('academyName')).resolves.toBe('InvestigaPro Academy')
  })

  it('inicializa el store y deja el almacén local listo', async () => {
    await useAcademyStore.getState().initializeLocalAcademy()

    const state = useAcademyStore.getState()
    expect(state.persistence).toBe('ready')
    expect(state.academyName).toBe('InvestigaPro Academy')
    expect(state.lastOpenedAt).toBeTruthy()
    await expect(readMeta('academyName')).resolves.toBe('InvestigaPro Academy')
  })
})
