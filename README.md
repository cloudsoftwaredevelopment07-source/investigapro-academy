# InvestigaPro Academy

Plataforma web gratuita de capacitación en investigación analítica, lógica deductiva, OSINT ético, entrevistas PEACE, ACH y técnicas profesionales desde nivel cero a élite.

Aplicación 100 % cliente: React 18, TypeScript strict, Vite, Tailwind, Zustand y Dexie. El progreso vive en IndexedDB. No usa claves de API ni servicios de pago.

## Desarrollo local

```bash
npm install
npm run dev
```

## Verificación

```bash
npx tsc --noEmit
npm test
npm run build
npm run verify:checkpoint
```

## Despliegue en Vercel

El repositorio incluye `vercel.json` con rewrite SPA hacia `index.html`. En Vercel:

1. Importar el repositorio.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.

## Protocolo de construcción

El avance por hitos está en `.project-state/`. Cualquier sesión de relevo debe seguir `AGENTS.md`.
