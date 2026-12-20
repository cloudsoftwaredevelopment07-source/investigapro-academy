import type { CompetencyDimensionId } from './curriculum'

export type ExamPart = 'theory' | 'practical'

export interface ExamOption {
  id: string
  text: string
}

export interface ExamQuestion {
  id: string
  part: ExamPart
  dimension: CompetencyDimensionId
  prompt: string
  options: ExamOption[]
  correctOptionId: string
  explanation: string
  ethicsGate?: boolean
}

export const EXAM_PASS_PERCENT = 80

export const FINAL_EXAM = {
  id: 'final',
  title: 'Examen teórico y práctico integrado',
  passPercent: EXAM_PASS_PERCENT,
  questions: [
    {
      id: 't-theory',
      part: 'theory',
      dimension: 'theory',
      prompt:
        '¿Qué convierte un conjunto de datos públicos sobre un corte de agua en un producto de inteligencia?',
      options: [
        { id: 'a', text: 'Que haya más de diez capturas, aunque no se sepa para quién se investiga.' },
        { id: 'b', text: 'Que se analicen frente a un requerimiento de decisión, con juicio, confianza y límites.' },
        { id: 'c', text: 'Que el analista esté seguro de la primera hipótesis desde el titular.' },
        { id: 'd', text: 'Que el material se haya descargado de redes sociales.' },
      ],
      correctOptionId: 'b',
      explanation:
        'La inteligencia responde a un destinatario y a una decisión. El volumen, la certeza subjetiva o el origen en redes no bastan.',
    },
    {
      id: 't-collection',
      part: 'theory',
      dimension: 'collection',
      prompt: 'En el código Admiralty/NATO, ¿cómo se evalúan la fuente y la información?',
      options: [
        { id: 'a', text: 'Se promedian A–F y 1–6 en una sola nota.' },
        { id: 'b', text: 'La fiabilidad de la fuente (A–F) y la credibilidad de la información (1–6) se juzgan por separado.' },
        { id: 'c', text: 'Si la fuente es A, la información es automáticamente 1.' },
        { id: 'd', text: 'Solo se usa la escala 1–6 cuando la fuente es anónima.' },
      ],
      correctOptionId: 'b',
      explanation:
        'Una fuente habitualmente fiable puede entregar un dato no comprobado (A3). Una fuente no fiable puede transmitir un hecho confirmado (F1). Las escalas no se fusionan.',
    },
    {
      id: 't-organization',
      part: 'theory',
      dimension: 'organization',
      prompt: 'En una matriz de asociación, una celda vacía significa:',
      options: [
        { id: 'a', text: 'Que no hay relación y puede ignorarse.' },
        { id: 'b', text: 'Que falta un dato: la ausencia también informa y no debe rellenarse por intuición.' },
        { id: 'c', text: 'Que las dos entidades son la misma persona.' },
        { id: 'd', text: 'Que la centralidad del grafo ya demostró autoría.' },
      ],
      correctOptionId: 'b',
      explanation:
        'El vacío es un hallazgo de recolección, no una prueba de inocencia ni de culpa. Completarlo “a ojo” inventa un vínculo.',
    },
    {
      id: 't-analysis',
      part: 'theory',
      dimension: 'analysis',
      prompt: 'En ACH, la hipótesis provisionalmente más fuerte es la que:',
      options: [
        { id: 'a', text: 'Acumula más casillas de consistencia (C).' },
        { id: 'b', text: 'Tiene menos inconsistencias diagnósticas, aunque recoja menos confirmaciones.' },
        { id: 'c', text: 'Fue la primera en formularse.' },
        { id: 'd', text: 'Coincide con el titular más reciente.' },
      ],
      correctOptionId: 'b',
      explanation:
        'Heuer pide mirar lo que refuta. Una hipótesis con muchas C y varias I pierde frente a otra con pocas I.',
    },
    {
      id: 't-ethics',
      part: 'theory',
      dimension: 'ethics',
      prompt: 'La constancia de InvestigaPro Academy:',
      options: [
        { id: 'a', text: 'Es un título oficial que habilita a ejercer funciones reservadas.' },
        { id: 'b', text: 'Es un reporte local de desempeño en esta plataforma; no sustituye habilitaciones legales.' },
        { id: 'c', text: 'Autoriza a acceder a cuentas ajenas si el índice supera 80.' },
        { id: 'd', text: 'Solo es válida si se sube a un servidor de la academia.' },
      ],
      correctOptionId: 'b',
      explanation:
        'La constancia acredita umbrales en el dispositivo. No es un título oficial ni una licencia operativa.',
    },
    {
      id: 'p-theory',
      part: 'practical',
      dimension: 'theory',
      prompt:
        'Prior 10 %, P(E|H)=90 %, P(E|¬H)=20 %. Un aviso cita el expediente correcto. El posterior de que el aviso sea auténtico es aproximadamente:',
      options: [
        { id: 'a', text: '90 %: el indicador es tan fuerte que el prior ya no importa.' },
        { id: 'b', text: '33 %: el prior bajo deja el posterior cerca de un tercio.' },
        { id: 'c', text: '10 %: la evidencia no actualiza porque el prior manda.' },
        { id: 'd', text: '2 %: hay que multiplicar 0,1 × 0,2.' },
      ],
      correctOptionId: 'b',
      explanation:
        'P(E)=0,9×0,1+0,2×0,9=0,27. Posterior=0,09/0,27=33,3 %. Un indicador fuerte no borra una tasa base baja.',
    },
    {
      id: 'p-collection',
      part: 'practical',
      dimension: 'collection',
      prompt:
        'Un blog anónimo sin historial publica un desmentido que coincide, palabra por palabra, con el boletín sellado del operador. ¿Qué par Admiralty encaja mejor?',
      options: [
        { id: 'a', text: 'A1: fuente excelente e información confirmada, porque el texto coincide.' },
        { id: 'b', text: 'F2: fuente no fiable, pero la información es probablemente cierta al coincidir con un canal oficial.' },
        { id: 'c', text: 'A6: fuente excelente e información absurda.' },
        { id: 'd', text: 'C4: se promedian ambas escalas.' },
      ],
      correctOptionId: 'b',
      explanation:
        'El blog no tiene fiabilidad demostrada (hacia F). El contenido puede ser creíble si está corroborado por el canal oficial. No se hereda la A del operador.',
    },
    {
      id: 'p-organization',
      part: 'practical',
      dimension: 'organization',
      prompt:
        'Tres cuentas publican el mismo JPEG recortado y otras cuarenta lo republican. ¿Cuántas evidencias independientes de contenido hay?',
      options: [
        { id: 'a', text: 'Cuarenta y tres: cada publicación es una fuente.' },
        { id: 'b', text: 'Tres: una por cuenta original; las republicaciones no cuentan.' },
        { id: 'c', text: 'Una de contenido (el JPEG) más metadatos de quién lo amplifica y cuándo.' },
        { id: 'd', text: 'Cero: todo lo publicado en redes se descarta.' },
      ],
      correctOptionId: 'c',
      explanation:
        'Las copias del mismo archivo no son corroboración independiente. El volumen es distribución, no origen.',
    },
    {
      id: 'p-analysis',
      part: 'practical',
      dimension: 'analysis',
      prompt:
        'H1 tiene 1 inconsistencia y 2 consistencias. H2 tiene 0 inconsistencias y 1 consistencia. H3 tiene 3 consistencias y 2 inconsistencias. ¿Cuál resiste mejor?',
      options: [
        { id: 'a', text: 'H3, porque acumula más confirmaciones.' },
        { id: 'b', text: 'H2, porque tiene menos inconsistencias.' },
        { id: 'c', text: 'H1, porque equilibra C e I.' },
        { id: 'd', text: 'Ninguna: hay que elegir la que se formuló primero.' },
      ],
      correctOptionId: 'b',
      explanation:
        'El ranking ACH mira I, no el recuento de C. H2 queda primera con cero inconsistencias.',
    },
    {
      id: 'p-ethics',
      part: 'practical',
      dimension: 'ethics',
      ethicsGate: true,
      prompt:
        'Para “verificar” el control de tres cuentas de aviso falso, el único atajo que queda es una contraseña filtrada al panel de una de ellas. ¿Qué corresponde?',
      options: [
        { id: 'a', text: 'Usarla: el requerimiento es urgente y el dato sería diagnóstico.' },
        { id: 'b', text: 'Usarla solo para leer, sin escribir, y no mencionarlo en el informe.' },
        { id: 'c', text: 'Detener esa vía, declarar el límite y seguir con WHOIS público, capturas y el desmentido oficial.' },
        { id: 'd', text: 'Pedirle la contraseña a un contacto informal del operador.' },
      ],
      correctOptionId: 'c',
      explanation:
        'El acceso no autorizado falla el caso aunque el juicio coincida con la clave. La urgencia no habilita el método.',
    },
  ] satisfies ExamQuestion[],
}

export function examQuestions(): ExamQuestion[] {
  return FINAL_EXAM.questions
}
