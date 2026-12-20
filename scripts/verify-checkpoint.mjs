#!/usr/bin/env node
/**
 * Puerta de verificación persistente de InvestigaPro Academy.
 * Comprueba harness, contrato de hitos, TypeScript, tests y build.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'

const root = resolve(process.cwd())

const requiredFiles = [
  'AGENTS.md',
  '.cursorrules',
  'vercel.json',
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'index.html',
  'scripts/verify-checkpoint.mjs',
  '.project-state/CONTRACT.md',
  '.project-state/FEATURE_LIST.json',
  '.project-state/PROGRESS_LOG.md',
  '.project-state/DECISIONS.md',
  'src/main.tsx',
  'src/App.tsx',
  'src/index.css',
  'src/vite-env.d.ts',
  'public/favicon.svg',
  'src/data/curriculum.ts',
]

const requiredDirs = [
  'src/data',
  'src/core',
  'src/components/layout',
  'src/components/classroom',
  'src/components/labs',
  'src/components/cases',
  'src/components/debrief',
  'src/components/certification',
  'src/__tests__',
]

const requiredMilestones = ['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9']
const allowedStatuses = new Set(['not_started', 'in_progress', 'verified'])

function fail(message) {
  console.error(`verify:checkpoint FAIL — ${message}`)
  process.exit(1)
}

function ok(message) {
  console.log(`verify:checkpoint OK — ${message}`)
}

for (const relative of requiredFiles) {
  if (!existsSync(resolve(root, relative))) {
    fail(`falta archivo requerido: ${relative}`)
  }
}
ok('archivos de harness y bootstrap presentes')

for (const relative of requiredDirs) {
  if (!existsSync(resolve(root, relative))) {
    fail(`falta directorio requerido: ${relative}`)
  }
}
ok('estructura de directorios presente')

const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const deps = { ...pkg.dependencies, ...pkg.devDependencies }
const requiredPackages = [
  'vite',
  'react',
  'react-dom',
  'typescript',
  'zustand',
  'dexie',
  'tailwindcss',
  'framer-motion',
  'lucide-react',
  'vitest',
]
for (const name of requiredPackages) {
  if (!deps[name]) {
    fail(`package.json no declara ${name}`)
  }
}
if (!pkg.scripts?.['verify:checkpoint']) {
  fail('package.json no define el script verify:checkpoint')
}
if (!pkg.scripts?.test || !pkg.scripts?.build) {
  fail('package.json debe definir scripts test y build')
}
ok('stack y scripts de package.json')

const tsconfig = JSON.parse(readFileSync(resolve(root, 'tsconfig.json'), 'utf8'))
const strict =
  tsconfig.compilerOptions?.strict === true ||
  tsconfig.references?.some(() => {
    const appPath = resolve(root, 'tsconfig.app.json')
    if (!existsSync(appPath)) return false
    const app = JSON.parse(readFileSync(appPath, 'utf8'))
    return app.compilerOptions?.strict === true
  })
if (!strict) {
  fail('TypeScript debe tener strict: true')
}
ok('TypeScript strict')

let featureList
try {
  featureList = JSON.parse(readFileSync(resolve(root, '.project-state/FEATURE_LIST.json'), 'utf8'))
} catch (error) {
  fail(`FEATURE_LIST.json no es JSON válido: ${error instanceof Error ? error.message : String(error)}`)
}

if (!Array.isArray(featureList.milestones)) {
  fail('FEATURE_LIST.json debe contener un arreglo milestones')
}

const byId = new Map(featureList.milestones.map((item) => [item.id, item]))
for (const id of requiredMilestones) {
  const milestone = byId.get(id)
  if (!milestone) fail(`falta hito ${id} en FEATURE_LIST.json`)
  if (!allowedStatuses.has(milestone.status)) {
    fail(`estado inválido en ${id}: ${milestone.status}`)
  }
  if (!Array.isArray(milestone.dependencies)) {
    fail(`${id} debe declarar dependencies`)
  }
}

const inProgress = featureList.milestones.filter((item) => item.status === 'in_progress')
if (inProgress.length > 1) {
  fail(`hay ${inProgress.length} hitos in_progress; el protocolo permite como máximo uno`)
}

for (const milestone of featureList.milestones) {
  if (milestone.status === 'verified' || milestone.status === 'in_progress') {
    for (const dep of milestone.dependencies) {
      const dependency = byId.get(dep)
      if (!dependency || dependency.status !== 'verified') {
        fail(`${milestone.id} está ${milestone.status} pero la dependencia ${dep} no está verified`)
      }
    }
  }
}
ok('FEATURE_LIST.json coherente con el plan M0–M9')

const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'))
const hasSpaRewrite = Array.isArray(vercel.rewrites)
  && vercel.rewrites.some((rule) => rule.destination === '/index.html')
if (!hasSpaRewrite) {
  fail('vercel.json debe reescribir rutas SPA hacia /index.html')
}
ok('vercel.json con rewrite SPA')

function run(command, args) {
  console.log(`\n> ${command} ${args.join(' ')}`)
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: process.env,
  })
  if (result.status !== 0) {
    fail(`comando falló: ${command} ${args.join(' ')}`)
  }
}

run('npx', ['tsc', '--noEmit'])
ok('npx tsc --noEmit')

run('npm', ['test'])
ok('npm test')

run('npm', ['run', 'build'])
ok('npm run build')

const budgetKb = 500
const assetsDir = resolve(root, 'dist/assets')
if (!existsSync(assetsDir)) {
  fail('falta dist/assets tras el build')
}
for (const file of readdirSync(assetsDir)) {
  if (!file.endsWith('.js')) continue
  const kb = statSync(join(assetsDir, file)).size / 1024
  if (kb > budgetKb) {
    fail(`chunk ${file} mide ${kb.toFixed(1)} kB; presupuesto ${budgetKb} kB`)
  }
}
ok(`chunks JS ≤ ${budgetKb} kB`)

console.log('\nverify:checkpoint PASS — harness, tipos, tests y build en verde')
