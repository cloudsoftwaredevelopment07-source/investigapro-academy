export const PRODUCTION_VIEWPORTS = [
  { id: 'mobile', width: 360, height: 740 },
  { id: 'tablet', width: 768, height: 1024 },
  { id: 'desktop', width: 1280, height: 720 },
] as const

export type ProductionViewport = (typeof PRODUCTION_VIEWPORTS)[number]

export const JS_CHUNK_BUDGET_KB = 500
export const MAIN_CONTENT_ID = 'contenido'
export const SKIP_LINK_LABEL = 'Saltar al contenido'
export const TOUCH_TARGET_PX = 44

export function viewportIds(): Array<ProductionViewport['id']> {
  return PRODUCTION_VIEWPORTS.map((viewport) => viewport.id)
}

export function hasRequiredViewports(ids: readonly string[]): boolean {
  return PRODUCTION_VIEWPORTS.every((viewport) => ids.includes(viewport.id))
}
