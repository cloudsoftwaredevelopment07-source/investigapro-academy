import type { UniversalEmotion } from '../../core/microexpressions'

interface ProceduralFaceProps {
  emotion: UniversalEmotion
  title: string
}

export function ProceduralFace({ emotion, title }: ProceduralFaceProps) {
  const mouth = mouthPath(emotion)
  const brows = browPaths(emotion)
  const eyes = eyeShape(emotion)
  const nose = emotion === 'asco' ? 'M50 46 Q46 54 50 58 Q54 54 50 46' : 'M50 44 L50 56'

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={title}
      className="mx-auto h-44 w-44 rounded-full border border-slate-700 bg-slate-950"
    >
      <circle cx="50" cy="50" r="46" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <path d={brows.left} stroke="#fbbf24" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d={brows.right} stroke="#fbbf24" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="36" cy="42" rx={eyes.rx} ry={eyes.ry} fill="#e2e8f0" />
      <ellipse cx="64" cy="42" rx={eyes.rx} ry={eyes.ry} fill="#e2e8f0" />
      <circle cx="36" cy="42" r="2.2" fill="#020617" />
      <circle cx="64" cy="42" r="2.2" fill="#020617" />
      <path d={nose} stroke="#94a3b8" strokeWidth="1.8" fill="none" />
      <path d={mouth} stroke="#fb7185" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function mouthPath(emotion: UniversalEmotion): string {
  switch (emotion) {
    case 'alegria':
      return 'M34 66 Q50 80 66 66'
    case 'tristeza':
      return 'M34 74 Q50 62 66 74'
    case 'miedo':
      return 'M40 70 Q50 78 60 70'
    case 'ira':
      return 'M36 72 L64 72'
    case 'sorpresa':
      return 'M44 66 Q50 78 56 66 Q50 70 44 66'
    case 'asco':
      return 'M36 70 Q50 64 64 72'
    case 'desprecio':
      return 'M36 70 Q48 70 64 62'
  }
}

function browPaths(emotion: UniversalEmotion): { left: string; right: string } {
  switch (emotion) {
    case 'tristeza':
      return { left: 'M28 34 Q36 30 44 36', right: 'M56 36 Q64 30 72 34' }
    case 'ira':
      return { left: 'M28 38 L44 32', right: 'M56 32 L72 38' }
    case 'sorpresa':
    case 'miedo':
      return { left: 'M28 30 Q36 24 44 30', right: 'M56 30 Q64 24 72 30' }
    case 'asco':
      return { left: 'M28 36 Q36 34 44 38', right: 'M56 38 Q64 34 72 36' }
    default:
      return { left: 'M28 34 Q36 32 44 34', right: 'M56 34 Q64 32 72 34' }
  }
}

function eyeShape(emotion: UniversalEmotion): { rx: number; ry: number } {
  if (emotion === 'sorpresa' || emotion === 'miedo') return { rx: 7, ry: 8 }
  if (emotion === 'ira') return { rx: 6, ry: 3.5 }
  return { rx: 6.5, ry: 5 }
}
