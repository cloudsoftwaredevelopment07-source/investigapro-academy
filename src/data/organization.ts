import type {
  AssociationMatrix,
  EvidenceBoard,
  TimelineBoard,
} from '../core/organization'

export const CASE_TITLE = 'Aviso vecinal y corte de suministro'

export const CASE_BRIEF =
  'Una cuenta vecinal publica un aviso de corte de agua. El operador municipal registra el corte más tarde. Hay que organizar entidades, evidencias, eventos e hipótesis sin convertir una coincidencia de eslogan en un vínculo operativo.'

export function createSeedBoard(): EvidenceBoard {
  return {
    id: 'board-aviso-vecinal',
    title: CASE_TITLE,
    updatedAt: new Date().toISOString(),
    nodes: [
      {
        id: 'ent-cuenta',
        kind: 'entidad',
        label: 'Cuenta @alerta_vecinal',
        provenance: 'Perfil público observado el 12 de marzo, 21:40.',
        zone: 'bandeja',
      },
      {
        id: 'ent-operador',
        kind: 'entidad',
        label: 'Operador municipal de agua',
        provenance: 'Boletín oficial del servicio, 12 de marzo.',
        zone: 'bandeja',
      },
      {
        id: 'ent-periodista',
        kind: 'entidad',
        label: 'Redacción local que republicó el aviso',
        provenance: 'Portada del medio local, 12 de marzo, 22:05.',
        zone: 'bandeja',
      },
      {
        id: 'evi-captura',
        kind: 'evidencia',
        label: 'Captura del mensaje de corte a las 19:00',
        provenance: 'Captura propia de la publicación. Hora de recolección: 23:15.',
        zone: 'bandeja',
      },
      {
        id: 'evi-boletin',
        kind: 'evidencia',
        label: 'Boletín del operador: corte real a las 21:04',
        provenance: 'PDF del operador municipal, fuente A2 hasta contrastar el sello.',
        zone: 'bandeja',
      },
      {
        id: 'evi-eslogan',
        kind: 'evidencia',
        label: 'Otra cuenta usa el mismo eslogan “agua ya”',
        provenance: 'Búsqueda pública de la frase. No hay registro técnico compartido.',
        zone: 'bandeja',
      },
      {
        id: 'evt-corte',
        kind: 'evento',
        label: 'Corte de suministro a las 21:04',
        provenance: 'Hora del hecho según el operador, distinta de la hora de publicación.',
        zone: 'bandeja',
      },
      {
        id: 'evt-publicacion',
        kind: 'evento',
        label: 'Publicación del aviso a las 21:40',
        provenance: 'Marca temporal de la red social. No es la hora del corte.',
        zone: 'bandeja',
      },
      {
        id: 'hip-autentico',
        kind: 'hipotesis',
        label: 'El aviso describe el corte real con hora errónea',
        provenance: 'Hipótesis de trabajo. No es un hecho.',
        zone: 'bandeja',
      },
      {
        id: 'hip-reutilizado',
        kind: 'hipotesis',
        label: 'Se reutilizó un aviso antiguo de otro día',
        provenance: 'Hipótesis rival. Debe permanecer visible aunque se debilite.',
        zone: 'bandeja',
      },
    ],
    links: [
      {
        id: 'link-captura-cuenta',
        fromId: 'evi-captura',
        toId: 'ent-cuenta',
        label: 'publicado por',
        strength: 'corroborado',
      },
      {
        id: 'link-boletin-corte',
        fromId: 'evi-boletin',
        toId: 'evt-corte',
        label: 'registra la hora del hecho',
        strength: 'corroborado',
      },
      {
        id: 'link-captura-boletin',
        fromId: 'evi-captura',
        toId: 'evi-boletin',
        label: 'contradice la hora',
        strength: 'corroborado',
      },
    ],
  }
}

export function createSeedTimeline(): TimelineBoard {
  return {
    id: 'timeline-aviso-vecinal',
    title: CASE_TITLE,
    updatedAt: new Date().toISOString(),
    gapNotes: {},
    events: [
      {
        id: 'tl-salida',
        title: 'Cuadrilla sale del depósito',
        factAt: '2026-03-12T16:10:00.000Z',
        factEndAt: null,
        publishedAt: null,
        collectedAt: '2026-03-12T23:20:00.000Z',
        certainty: 'exacta',
        source: 'Parte interno citado por el boletín municipal.',
        notes: 'Hora del hecho. No confundir con la hora en que el analista obtuvo el parte.',
      },
      {
        id: 'tl-corte',
        title: 'Corte de suministro',
        factAt: '2026-03-12T21:04:00.000Z',
        factEndAt: null,
        publishedAt: '2026-03-12T21:40:00.000Z',
        collectedAt: '2026-03-12T23:15:00.000Z',
        certainty: 'exacta',
        source: 'Operador municipal y captura de la publicación.',
        notes: 'Tres relojes: hecho 21:04, publicación 21:40, recolección 23:15.',
      },
      {
        id: 'tl-aviso',
        title: 'Aviso vecinal publicado',
        factAt: '2026-03-12T21:40:00.000Z',
        factEndAt: null,
        publishedAt: '2026-03-12T21:40:00.000Z',
        collectedAt: '2026-03-12T23:15:00.000Z',
        certainty: 'exacta',
        source: 'Perfil @alerta_vecinal.',
        notes: 'Aquí la hora del hecho coincide con la publicación porque el evento es el acto de publicar.',
      },
      {
        id: 'tl-republicacion',
        title: 'Republicación del medio local',
        factAt: '2026-03-12T22:05:00.000Z',
        factEndAt: null,
        publishedAt: '2026-03-12T22:05:00.000Z',
        collectedAt: '2026-03-12T23:18:00.000Z',
        certainty: 'exacta',
        source: 'Portada del medio local.',
        notes: 'Una republicación no es una corroboración independiente del corte.',
      },
      {
        id: 'tl-intervalo',
        title: 'Posible reutilización de un aviso antiguo',
        factAt: '2026-03-11T18:00:00.000Z',
        factEndAt: '2026-03-11T21:00:00.000Z',
        publishedAt: null,
        collectedAt: '2026-03-12T23:30:00.000Z',
        certainty: 'intervalo',
        source: 'Archivo de la misma cuenta. La hora exacta no está verificada.',
        notes: 'Se registra como intervalo. Inventar una hora exacta fabricaría una secuencia falsa.',
      },
      {
        id: 'tl-desconocida',
        title: 'Momento en que se redactó el texto del aviso',
        factAt: null,
        factEndAt: null,
        publishedAt: '2026-03-12T21:40:00.000Z',
        collectedAt: '2026-03-12T23:15:00.000Z',
        certainty: 'desconocida',
        source: 'No hay metadato de redacción.',
        notes: 'La fecha desconocida se declara. No se rellena con la hora de publicación.',
      },
    ],
  }
}

export function createSeedMatrix(): AssociationMatrix {
  return {
    id: 'matrix-aviso-vecinal',
    title: CASE_TITLE,
    updatedAt: new Date().toISOString(),
    entityIds: ['cuenta', 'operador', 'medio', 'clon'],
    entityLabels: {
      cuenta: 'Cuenta @alerta_vecinal',
      operador: 'Operador municipal',
      medio: 'Medio local',
      clon: 'Cuenta con el mismo eslogan',
    },
    cells: {
      'cuenta|operador': 'vacio',
      'operador|cuenta': 'vacio',
      'cuenta|medio': 'corroborado',
      'medio|cuenta': 'corroborado',
      'cuenta|clon': 'vacio',
      'clon|cuenta': 'vacio',
      'operador|medio': 'inferido',
      'medio|operador': 'inferido',
      'operador|clon': 'vacio',
      'clon|operador': 'vacio',
      'medio|clon': 'vacio',
      'clon|medio': 'vacio',
    },
  }
}

export const MATRIX_GUIDE = [
  {
    pair: 'Cuenta y medio local',
    expected: 'corroborado' as const,
    teaching:
      'La republicación está observada en la portada. Eso corrobora que el medio difundió el aviso, no que el aviso sea verdadero.',
  },
  {
    pair: 'Cuenta y cuenta con el mismo eslogan',
    expected: 'coincidencia' as const,
    teaching:
      'Compartir el eslogan “agua ya” es una coincidencia lingüística débil mientras no haya registro técnico, contacto o fuente independiente.',
  },
  {
    pair: 'Operador y cuenta clon',
    expected: 'vacio' as const,
    teaching:
      'La celda vacía es información: no hay dato que una al operador con la cuenta del eslogan. No se rellena por intuición.',
  },
]
