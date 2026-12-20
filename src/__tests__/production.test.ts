import { describe, expect, it } from 'vitest'
import css from '../index.css?raw'
import {
  hasRequiredViewports,
  JS_CHUNK_BUDGET_KB,
  MAIN_CONTENT_ID,
  SKIP_LINK_LABEL,
  TOUCH_TARGET_PX,
  viewportIds,
} from '../core/production'
import { LabsHub, CaseRunner, CertificationCenter } from '../components/layout/lazyViews'

describe('contrato de producción M9', () => {
  it('fija viewports 360, tablet y 1280, presupuesto de chunk y salto de contenido', () => {
    expect(viewportIds()).toEqual(['mobile', 'tablet', 'desktop'])
    expect(hasRequiredViewports(['mobile', 'tablet', 'desktop'])).toBe(true)
    expect(hasRequiredViewports(['mobile'])).toBe(false)
    expect(JS_CHUNK_BUDGET_KB).toBe(500)
    expect(MAIN_CONTENT_ID).toBe('contenido')
    expect(SKIP_LINK_LABEL).toBe('Saltar al contenido')
    expect(TOUCH_TARGET_PX).toBe(44)
  })

  it('carga laboratorios, casos y certificación como chunks diferidos', () => {
    expect(LabsHub).toHaveProperty('_payload')
    expect(CaseRunner).toHaveProperty('_payload')
    expect(CertificationCenter).toHaveProperty('_payload')
  })

  it('el CSS recorta overflow horizontal y fija el área táctil mínima', () => {
    expect(css).toContain('overflow-x: clip')
    expect(css).toContain('min-height: 2.75rem')
    expect(css).toContain('prefers-reduced-motion')
  })
})
