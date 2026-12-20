import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { CLUSTER_EXERCISES, FACE_STIMULI } from '../../data/labs'
import {
  EMOTION_LABELS,
  UNIVERSAL_EMOTIONS,
  emotionAccuracy,
  scoreClusterChoice,
  scoreEmotionGuess,
  type UniversalEmotion,
} from '../../core/microexpressions'
import { ProceduralFace } from './ProceduralFace'

interface MicroexpressionLabProps {
  onBack: () => void
  onComplete: (scorePercent: number, summary: string) => Promise<void>
}

export function MicroexpressionLab({ onBack, onComplete }: MicroexpressionLabProps) {
  const [faceIndex, setFaceIndex] = useState(0)
  const [faceCorrect, setFaceCorrect] = useState(0)
  const [faceAnswered, setFaceAnswered] = useState(false)
  const [faceFeedback, setFaceFeedback] = useState<string | null>(null)
  const [clusterIndex, setClusterIndex] = useState(0)
  const [clusterCorrect, setClusterCorrect] = useState(0)
  const [clusterAnswered, setClusterAnswered] = useState(false)
  const [clusterFeedback, setClusterFeedback] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const stimulus = FACE_STIMULI[faceIndex]
  const cluster = CLUSTER_EXERCISES[clusterIndex]
  const facesDone = faceIndex === FACE_STIMULI.length - 1 && faceAnswered

  async function guessEmotion(emotion: UniversalEmotion) {
    if (!stimulus || faceAnswered) return
    const correct = scoreEmotionGuess(stimulus, emotion)
    setFaceCorrect((current) => current + (correct ? 1 : 0))
    setFaceAnswered(true)
    setFaceFeedback(
      `${correct ? 'Correcto' : 'Incorrecto'}. ${stimulus.facsHint} Etiqueta observada: ${EMOTION_LABELS[stimulus.emotion]}.`,
    )
  }

  function nextFace() {
    setFaceIndex((current) => Math.min(current + 1, FACE_STIMULI.length - 1))
    setFaceAnswered(false)
    setFaceFeedback(null)
  }

  async function answerCluster(optionId: string) {
    if (!cluster || clusterAnswered || !facesDone) return
    const correct = scoreClusterChoice(cluster, optionId)
    const nextCorrect = clusterCorrect + (correct ? 1 : 0)
    setClusterCorrect(nextCorrect)
    setClusterAnswered(true)
    setClusterFeedback(`${correct ? 'Correcto' : 'Incorrecto'}. ${cluster.explanation}`)
    if (clusterIndex === CLUSTER_EXERCISES.length - 1 && !saved) {
      const faceScore = emotionAccuracy(faceCorrect, FACE_STIMULI.length)
      const clusterScore = emotionAccuracy(nextCorrect, CLUSTER_EXERCISES.length)
      const score = Math.round((faceScore + clusterScore) / 2)
      setSaved(true)
      await onComplete(score, `Microexpresiones ${faceScore} % · clusters ${clusterScore} %`)
    }
  }

  function nextCluster() {
    setClusterIndex((current) => Math.min(current + 1, CLUSTER_EXERCISES.length - 1))
    setClusterAnswered(false)
    setClusterFeedback(null)
  }

  return (
    <section className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a laboratorios
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Entrenador de microexpresiones</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Los rostros son procedurales y locales. Reconocer una emoción no autoriza a inferir engaño.
          Nunca actúes sobre una sola señal: exige baseline, cluster y corroboración. La detección de
          mentiras por conducta no verbal carece de validez diagnóstica robusta.
        </p>
      </header>

      {stimulus ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
            Estímulo {faceIndex + 1} de {FACE_STIMULI.length}
          </p>
          <ProceduralFace emotion={stimulus.emotion} title={`Rostro procedural ${faceIndex + 1}`} />
          <p className="mt-3 text-sm leading-6 text-slate-300">{stimulus.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {UNIVERSAL_EMOTIONS.map((emotion) => (
              <button
                key={emotion}
                type="button"
                disabled={faceAnswered}
                onClick={() => void guessEmotion(emotion)}
                className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 disabled:opacity-60"
              >
                {EMOTION_LABELS[emotion]}
              </button>
            ))}
          </div>
          {faceFeedback ? <p className="mt-3 text-sm leading-6 text-emerald-400">{faceFeedback}</p> : null}
          {faceFeedback && faceIndex < FACE_STIMULI.length - 1 ? (
            <button
              type="button"
              onClick={nextFace}
              className="mt-3 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200"
            >
              Siguiente rostro
            </button>
          ) : null}
        </article>
      ) : null}

      {cluster ? (
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel">
          <h3 className="text-lg font-semibold text-white">Ejercicio de clusters</h3>
          {!facesDone ? (
            <p className="mt-3 text-sm leading-6 text-amber-400">
              Completa primero los siete rostros. Después compara cada observación con la baseline y elige
              la acción que no convierte una sola señal en veredicto.
            </p>
          ) : (
            <>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                <span className="text-amber-400">Baseline: </span>
                {cluster.baseline}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                <span className="text-amber-400">Observación: </span>
                {cluster.observation}
              </p>
              <div className="mt-4 space-y-2">
                {cluster.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    disabled={clusterAnswered}
                    onClick={() => void answerCluster(option.id)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 text-left text-sm text-slate-200 disabled:opacity-60"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
              {clusterFeedback ? <p className="mt-3 text-sm leading-6 text-emerald-400">{clusterFeedback}</p> : null}
              {clusterFeedback && clusterIndex < CLUSTER_EXERCISES.length - 1 ? (
                <button
                  type="button"
                  onClick={nextCluster}
                  className="mt-3 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200"
                >
                  Siguiente cluster
                </button>
              ) : null}
            </>
          )}
        </article>
      ) : null}
    </section>
  )
}
