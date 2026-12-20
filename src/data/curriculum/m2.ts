import type { CurriculumModule } from './types'

export const MODULE_M2: CurriculumModule = {
  id: 'm2',
  code: 'M2',
  title: 'Lógica Analítica, Deducción, Inducción, Abducción y Probabilidad Bayesiana',
  level: 'Fundamentos analíticos',
  summary:
    'Entrena el razonamiento deductivo, inductivo y abductivo, detecta falacias y actualiza creencias con el teorema de Bayes.',
  laboratory: {
    title: 'Calculadora Bayesiana interactiva con casos guiados',
    description:
      'El estudiante introduce prior, verosimilitud y tasa base, obtiene el posterior y explica por qué una evidencia llamativa puede mover poco la creencia si la base es baja.',
    masteryCriteria: [
      'Calcula un posterior correcto a partir de prior y likelihoods.',
      'Muestra un caso de negligencia de la tasa base y lo corrige.',
      'Actualiza la misma hipótesis con una segunda evidencia independiente.',
    ],
  },
  lessons: [
    {
      id: 'm2-l1',
      code: '2.1',
      moduleId: 'm2',
      title: 'Deducción, inducción y abducción',
      durationMinutes: 30,
      objectives: [
        'Distinguir deducción, inducción y abducción por el tipo de conclusión que producen.',
        'Usar cada modo en el momento adecuado del análisis.',
        'Evitar presentar una inferencia abductiva como si fuera una prueba deductiva.',
      ],
      content: [
        'La deducción parte de premisas y extrae una conclusión necesaria: si las premisas son verdaderas y el razonamiento es válido, la conclusión no puede ser falsa. En investigación se usa para comprobar consistencia. Si todo comunicado oficial se publica en el diario municipal, y este texto no está en ese diario, entonces no es un comunicado oficial publicado por ese canal. La deducción no descubre hechos nuevos del mundo; despliega lo que ya estaba contenido en las premisas.',
        'La inducción va de observaciones particulares a una generalización probable. Tras revisar cuarenta avisos falsos y ver que treinta y dos usan la misma plantilla tipográfica, el analista induce que la plantilla es un indicador frecuente de esa campaña. La conclusión puede ser fuerte y aun así revisable: el aviso cuarenta y uno podría romper el patrón.',
        'La abducción busca la mejor explicación disponible para un conjunto de hechos. El suelo está mojado: pudo llover, pudo pasar un camión de riego o pudo reventar una tubería. El analista no “demuestra” la lluvia; compara qué hipótesis explica mejor los rastros y qué observación futura las separaría. La abducción genera hipótesis; no las cierra.',
        'El error profesional más común es vender una abducción como deducción. “La cuenta usa el mismo logotipo, por tanto es la misma organización” no es necesario: el logotipo puede copiarse. El informe debe decir: “el logotipo compartido es compatible con autoría común y también con imitación; se requieren indicadores adicionales”.',
      ],
      examples: [
        {
          title: 'Tres lecturas de un mismo hecho',
          body: 'Hecho: el servidor dejó de responder a las 02:10. Deducción: si el mantenimiento programado apaga el servicio entre 02:00 y 03:00, la caída es compatible con esa ventana. Inducción: en los últimos seis mantenimientos el servicio volvió antes de las 03:05, así que es probable que vuelva en ese margen. Abducción: la mejor explicación provisional es el mantenimiento, salvo que aparezca un aviso de incidente no programado.',
        },
        {
          title: 'Abducción mal etiquetada',
          body: '“Solo un interno conocía el código, así que el interno lo filtró.” Eso ignora reutilización de claves, phishing o un código débil. La frase es una hipótesis abductiva, no una prueba.',
        },
      ],
      keyTerms: [
        { term: 'Deducción', definition: 'Inferencia en la que la conclusión se sigue necesariamente de las premisas.' },
        { term: 'Inducción', definition: 'Generalización probable a partir de observaciones particulares.' },
        { term: 'Abducción', definition: 'Selección provisional de la mejor explicación disponible para unos hechos.' },
      ],
      masteryCriteria: [
        'Clasifica seis enunciados como deductivos, inductivos o abductivos.',
        'Reescribe una conclusión abductiva para que no suene a prueba definitiva.',
        'Propone una observación que distinguiría dos explicaciones rivales.',
      ],
      competencyFocus: ['theory', 'analysis'],
    },
    {
      id: 'm2-l2',
      code: '2.2',
      moduleId: 'm2',
      title: 'Falacias lógicas comunes en investigación',
      durationMinutes: 30,
      objectives: [
        'Detectar falacias de autoridad, falsa causa, ad hominem, generalización apresurada y falsa dicotomía.',
        'Explicar por qué una falacia puede sonar convincente en un informe.',
        'Sustituir el paso falaz por una pregunta de evidencia.',
      ],
      content: [
        'Una falacia es un patrón de razonamiento que parece sostener una conclusión y no la sostiene. En investigación las falacias son peligrosas porque ahorran trabajo: permiten cerrar el caso sin evidencia diagnóstica. El analista las caza en su propio borrador, no solo en el discurso ajeno.',
        'La apelación a la autoridad acepta una afirmación porque la dijo una fuente prestigiosa, sin examinar el fundamento. La autoridad puede orientar dónde mirar; no reemplaza la evidencia. El ad hominem ataca a la persona y cree haber refutado el dato. Una fuente antipática puede aportar un hecho verdadero; una fuente agradable puede equivocarse.',
        'La falsa causa, o post hoc, convierte la secuencia en mecanismo: “después de la publicación, cayó el servicio, luego la publicación lo tumbó”. La generalización apresurada salta de uno o dos casos a una regla. La falsa dicotomía reduce el problema a dos opciones cuando hay más: “o es un error técnico o es un ataque estatal”.',
        'Otras trampas frecuentes son el hombre de paja, que deforma la hipótesis rival para derribarla con facilidad, y la petición de principio, que usa como premisa lo que se quiere demostrar. El antídoto es pedir el puente: ¿qué observación conecta A con B?, ¿qué alternativa queda sin examinar?, ¿la conclusión sobreviviría si la fuente fuera otra?',
      ],
      examples: [
        {
          title: 'Falsa dicotomía en un incidente',
          body: '“Si el vídeo no es auténtico, entonces toda la denuncia es falsa.” El vídeo puede estar mal atribuido y, aun así, existir otros indicios independientes. La dicotomía oculta esa posibilidad.',
        },
        {
          title: 'Autoridad sin fundamento',
          body: 'Un medio de gran audiencia afirma que una foto fue tomada en la ciudad X. Eso justifica buscar la foto original y geolocalizarla. No justifica escribir “confirmado en X” sin el análisis propio.',
        },
      ],
      keyTerms: [
        { term: 'Post hoc', definition: 'Falacia que trata la sucesión temporal como prueba de causa.' },
        { term: 'Ad hominem', definition: 'Ataque a la persona usado como si refutara su afirmación.' },
        { term: 'Falsa dicotomía', definition: 'Presentar solo dos opciones cuando el espacio de hipótesis es más amplio.' },
        { term: 'Petición de principio', definition: 'Usar como premisa la misma tesis que se pretende demostrar.' },
      ],
      masteryCriteria: [
        'Nombra la falacia presente en cinco extractos y explica el salto indebido.',
        'Reescribe un párrafo falaz como pregunta de evidencia.',
        'Detecta una falsa dicotomía y añade al menos una tercera hipótesis.',
      ],
      competencyFocus: ['theory', 'analysis'],
    },
    {
      id: 'm2-l3',
      code: '2.3',
      moduleId: 'm2',
      title: 'Probabilidad básica y teorema de Bayes',
      durationMinutes: 40,
      objectives: [
        'Interpretar probabilidad como grado de creencia calibrado, no como certeza retórica.',
        'Definir prior, likelihood y posterior.',
        'Aplicar el teorema de Bayes en un caso con tasa base explícita.',
      ],
      content: [
        'En análisis, una probabilidad expresa cuánto crédito merece una hipótesis dado lo que sabemos. No es un adorno ni un sinónimo de “me parece”. Decir 0,7 obliga a aceptar que en tres de cada diez mundos parecidos la hipótesis podría fallar. Esa disciplina evita el lenguaje absoluto cuando la evidencia es incompleta.',
        'El prior es la probabilidad de la hipótesis antes de ver la nueva evidencia. La likelihood, o verosimilitud, es la probabilidad de observar esa evidencia si la hipótesis fuera verdadera, comparada con la probabilidad de observarla si fuera falsa. El posterior es la probabilidad actualizada después de incorporar la evidencia.',
        'El teorema de Bayes combina esas piezas: P(H|E) = [P(E|H) × P(H)] / P(E). En forma de odds: odds posteriores = odds previas × razón de verosimilitud. La razón de verosimilitud P(E|H) / P(E|¬H) dice cuánto más esperable es la evidencia si H es cierta que si es falsa.',
        'La tasa base es el prior anclado en frecuencia o conocimiento previo. Si solo el 1 % de los avisos de una red son auténticos, un indicador “bastante bueno” puede seguir dejando un posterior bajo. Ignorar la tasa base produce alarmas falsas y una falsa sensación de precisión. Todo cálculo bayesiano serio declara de dónde sale el prior.',
      ],
      examples: [
        {
          title: 'Cálculo con tasa base',
          body: 'Prior de autenticidad de un aviso: 0,10. Si el aviso es auténtico, la probabilidad de que cite el número de expediente correcto es 0,90. Si es falso, esa probabilidad es 0,20. P(E) = 0,90×0,10 + 0,20×0,90 = 0,27. Posterior = 0,09 / 0,27 = 0,333. La cita correcta sube la creencia de 10 % a 33 %, no a “casi seguro”.',
        },
        {
          title: 'Prior no declarado',
          body: 'Un informe dice “el indicador es muy fiable” y salta a “la cuenta es hostil”. Sin prior, el lector no puede saber si el indicador parte de un universo donde las cuentas hostiles son raras o frecuentes.',
        },
      ],
      keyTerms: [
        { term: 'Prior', definition: 'Probabilidad de la hipótesis antes de incorporar la evidencia nueva.' },
        { term: 'Likelihood', definition: 'Probabilidad de la evidencia bajo una hipótesis dada.' },
        { term: 'Posterior', definition: 'Probabilidad de la hipótesis después de actualizar con la evidencia.' },
        { term: 'Tasa base', definition: 'Frecuencia o credibilidad previa de un fenómeno en la población de referencia.' },
      ],
      masteryCriteria: [
        'Define prior, likelihood y posterior sobre un caso propio.',
        'Calcula un posterior con la fórmula de Bayes y muestra los pasos.',
        'Explica por qué un indicador fuerte puede dejar un posterior moderado si el prior es bajo.',
      ],
      competencyFocus: ['theory', 'analysis'],
    },
    {
      id: 'm2-l4',
      code: '2.4',
      moduleId: 'm2',
      title: 'Actualización de creencias con nueva evidencia',
      durationMinutes: 30,
      objectives: [
        'Usar el posterior de una ronda como prior de la siguiente cuando la evidencia es nueva.',
        'Distinguir evidencia independiente de evidencia redundante.',
        'Registrar cómo cada ítem mueve la creencia y qué ítem la movería en sentido contrario.',
      ],
      content: [
        'Actualizar no es acumular confirmaciones. Cada evidencia nueva debe poder subir o bajar la probabilidad. Si un dato solo se busca cuando favorece la hipótesis, la actualización está contaminada. El analista pregunta primero: ¿este ítem sería menos probable si la hipótesis fuera falsa?',
        'Cuando las evidencias son condicionalmente independientes, el posterior de hoy se convierte en prior de mañana. Si no son independientes, tratarlas como nuevas infla la confianza. Tres medios que copian el mismo telegrama no son tres confirmaciones: son una fuente con tres altavoces.',
        'La actualización también puede ser negativa. Una coartada verificada, un metadato incompatible o una fuente primaria que desmiente el titular deben reducir el posterior. Un sistema que solo sabe subir probabilidades no es bayesiano: es un archivo de recortes favorables.',
        'El registro de actualización es parte del producto. Para cada ítem se anota el prior, la razón de verosimilitud estimada, el posterior y la dependencia con evidencias previas. Así un revisor puede discutir números, no solo impresiones. Cuando la evidencia es débil, el movimiento debe ser pequeño. Cuando es diagnóstica, el movimiento puede ser grande y debe justificarse.',
      ],
      examples: [
        {
          title: 'Dos rondas',
          body: 'Prior de que un dominio pertenezca a la organización X: 0,20. Primera evidencia: el mismo correo de contacto aparece en un registro antiguo de X. Posterior: 0,55. Segunda evidencia independiente: el certificado TLS actual lista una organización distinta y un proveedor no relacionado. El 0,55 pasa a ser prior y baja, por ejemplo, a 0,25. Ignorar la segunda evidencia dejaría un juicio obsoleto.',
        },
        {
          title: 'Evidencia redundante',
          body: 'Cinco portales publican la misma frase atribuida a “fuentes”. Contarlos como cinco actualizaciones multiplica un solo rumor. El analista busca el origen y actualiza una vez.',
        },
      ],
      keyTerms: [
        { term: 'Actualización', definition: 'Cambio explícito de la probabilidad de una hipótesis al incorporar evidencia nueva.' },
        { term: 'Independencia condicional', definition: 'Situación en la que, dada la hipótesis, un dato no aporta información extra sobre otro.' },
        { term: 'Evidencia redundante', definition: 'Repetición o derivación de un mismo origen que no debe contarse como confirmación nueva.' },
      ],
      masteryCriteria: [
        'Encadena dos actualizaciones usando el posterior de la primera como prior de la segunda.',
        'Identifica un conjunto de evidencias redundantes y reduce el conteo al origen.',
        'Describe una evidencia que bajaría el posterior de la hipótesis principal.',
      ],
      competencyFocus: ['analysis'],
    },
  ],
}
