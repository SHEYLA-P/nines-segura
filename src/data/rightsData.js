import pilarConectarImg from '../assets/pilar-conectar.jpg'
import pilarLimitesImg from '../assets/pilar-limites.jpg'
import pilarEmocionesImg from '../assets/pilar-emociones.jpg'
import pilarModeloImg from '../assets/pilar-modelo.jpg'
import prevFisicaImg from '../assets/prev-fisica.jpg'
import prevPsicologicaImg from '../assets/prev-psicologica.jpg'
import prevNegligenciaImg from '../assets/prev-negligencia.jpg'
import prevDigitalImg from '../assets/prev-digital.jpg'

/**
 * Datos y recursos enfocados en la Prevención de la Violencia y la Crianza Respetuosa
 */

// Pilares de la Crianza Respetuosa
export const parentingPillars = [
  {
    id: 1,
    icon: '🤝',
    theme: 'lilac',
    image: pilarConectarImg,
    imageAlt: 'Padre arrodillado a la altura de su hijo abrazándolo con ternura y mirándolo a los ojos',
    imagePosition: 'center 20%',
    title: 'Conectar antes de Corregir',
    subtitle: 'El apego seguro como base de la cooperación',
    summary: 'Un niño que se siente comprendido y a salvo está biológicamente más dispuesto a escuchar y aprender.',
    detail: 'Cuando un niño está desbordado emocionalmente, su cerebro racional se desconecta. Si intervenimos con gritos o amenazas, aumentamos el estrés tóxico. Al calmarnos primero nosotros y brindarle contención física o palabras suaves, le permitimos regularse para luego reflexionar sobre lo ocurrido.',
    actions: [
      'Agacharse a su altura visual y hablar con tono sereno',
      'Abrazar o acompañar en silencio hasta que pase el desborde',
      'Dialogar sobre lo ocurrido una vez que ambos estén tranquilos'
    ],
    quote: 'No puedes enseñarle calma a un niño perdiendo tú el control.'
  },
  {
    id: 2,
    icon: '🛡️',
    theme: 'celeste',
    image: pilarLimitesImg,
    imageAlt: 'Madre guiando con calma y sonrisa a su hija pequeña mientras ordenan bloques de madera',
    imagePosition: 'center 20%',
    title: 'Límites Claros sin Violencia',
    subtitle: 'Firmeza con ternura, nunca con humillación',
    summary: 'Los límites no son castigos; son vallas de contención que le dan seguridad y estructura al niño.',
    detail: 'Poner límites con respeto significa anticipar normas claras con amabilidad y sostenerlas con firmeza. Decir "No" no requiere gritar ni golpear. Explicar el motivo en pocas palabras acorde a su edad le enseña la consecuencia lógica y el cuidado de los demás.',
    actions: [
      'Establecer acuerdos previos antes de salir o iniciar actividades',
      'Enfocarse en lo que sí se puede hacer ("Puedes pintar en esta hoja, no en la pared")',
      'Mantener la coherencia entre lo que se dice y lo que se hace'
    ],
    quote: 'Los límites protegen; los castigos corporales hieren.'
  },
  {
    id: 3,
    icon: '🧠',
    theme: 'lilac',
    image: pilarEmocionesImg,
    imageAlt: 'Madre escuchando con atención y empatía a su hijo mientras dibuja sus emociones',
    imagePosition: 'center 20%',
    title: 'Validación Emocional',
    subtitle: 'Todas las emociones son válidas, no todas las conductas',
    summary: 'Permitir que exprese enojo, frustración o tristeza sin castigarlo por sentir.',
    detail: 'Decirle a un niño "no llores", "los niños fuertes no se quejan" o castigarlo por tener una rabieta le enseña a reprimir o temer sus emociones. Enseñar inteligencia emocional implica nombrar la emoción ("veo que estás muy frustrado porque terminó el juego") y guiar la conducta ("está bien enojarse, pero no está bien golpear o lanzar cosas").',
    actions: [
      'Nombrar lo que el niño está experimentando',
      'Evitar la burla, la minimización o el sarcasmo',
      'Enseñar alternativas de descarga: respirar, dibujar el enojo o pedir un abrazo'
    ],
    quote: 'Validar sus emociones es validar su propia dignidad humana.'
  },
  {
    id: 4,
    icon: '🌱',
    theme: 'celeste',
    image: pilarModeloImg,
    imageAlt: 'Madre y padre sonriendo junto a su hija mientras comparten la lectura de un cuento en casa',
    imagePosition: 'center 20%',
    title: 'El Adulto como Modelo',
    subtitle: 'Educar con el ejemplo diario',
    summary: 'Los niños aprenden mucho más de lo que ven en nosotros que de lo que les decimos.',
    detail: 'Si resolvemos nuestros conflictos adultos gritando, azotando puertas o insultando, ellos aprenderán que la fuerza y la agresión son las herramientas válidas para resolver desacuerdos. Practicar el autocuidado adulto y saber pedir disculpas cuando nos equivocamos les enseña responsabilidad y empatía.',
    actions: [
      'Aprender a hacer una pausa antes de reaccionar',
      'Pedir disculpas sinceras si en algún momento perdimos la paciencia',
      'Resolver los desacuerdos entre adultos sin agresiones frente a ellos'
    ],
    quote: 'Tus hijos seguirán tu ejemplo, no tus consejos.'
  }
]

// Tipos de Violencia contra la Niñez y Señales de Alerta
export const violenceTypes = [
  {
    id: 'fisica',
    title: 'Violencia Física y Castigo Corporal',
    badge: 'Cero Tolerancia',
    icon: '🚫',
    theme: 'lilac',
    image: prevFisicaImg,
    imageAlt: 'Madre tomando suavemente las manos de su hija pequeña con amor y protección',
    imagePosition: 'center 20%',
    description: 'Cualquier castigo en el que se utilice la fuerza física con la intención de causar cierto grado de dolor o malestar, por leve que sea (palmadas, golpes, tirones de pelo, sacudidas o quemaduras).',
    impact: 'Genera miedo crónico, eleva el cortisol, altera el desarrollo de la amígdala cerebral y normaliza la agresión en sus relaciones futuras.',
    signs: ['Moretones, quemaduras o marcas inexplicables', 'Sobresalto o miedo ante movimientos bruscos de adultos', 'Comportamientos agresivos hacia compañeros o animales']
  },
  {
    id: 'psicologica',
    title: 'Violencia Psicológica y Verbal',
    badge: 'Heridas Invisibles',
    icon: '🗣️',
    theme: 'celeste',
    image: prevPsicologicaImg,
    imageAlt: 'Madre sonriendo frente a frente con su bebé en un ambiente de afecto y palabras suaves',
    imagePosition: 'center 25%',
    description: 'Gritos sistemáticos, insultos, comparaciones denigrantes ("mira a tu hermano"), amenazas de abandono ("si no te portas bien te voy a regalar"), humillaciones públicas o indiferencia afectiva.',
    impact: 'Destruye la autoestima, produce ansiedad infantil, depresión, dificultades de socialización e inseguridad profunda en la edad adulta.',
    signs: ['Aislamiento repentino o mutismo selectivo', 'Baja autoestima y búsqueda constante de aprobación', 'Tristeza prolongada, llanto recurrente sin motivo aparente']
  },
  {
    id: 'negligencia',
    title: 'Negligencia y Omisión de Cuidados',
    badge: 'Desprotección',
    icon: '⚠️',
    theme: 'lilac',
    image: prevNegligenciaImg,
    imageAlt: 'Pediatra atendiendo con amabilidad a una niña durante su control médico de salud',
    imagePosition: 'center 15%',
    description: 'Falta de atención médica oportuna, privación de alimentos o agua, falta de higiene, falta de supervisión adecuada o dejar a menores sin cuidado adulto en situaciones de riesgo.',
    impact: 'Desnutrición, retraso en el crecimiento y neurodesarrollo, deserción escolar y exposición a accidentes graves o abusos.',
    signs: ['Pérdida de peso o señales visibles de desnutrición', 'Falta recurrente a la escuela o a controles médicos', 'Ropa inadecuada para el clima o falta notable de higiene']
  },
  {
    id: 'digital',
    title: 'Violencia Digital y Acoso Escolar (Bullying)',
    badge: 'Prevención Activa',
    icon: '📱',
    theme: 'celeste',
    image: prevDigitalImg,
    imageAlt: 'Niños utilizando tabletas educativas en un entorno escolar seguro y supervisado',
    imagePosition: 'center 20%',
    description: 'Exposición a ciberacoso, intimidación entre pares, grooming, o exposición temprana a violencia explícita a través de pantallas y redes sociales sin supervisión.',
    impact: 'Aislamiento social, trastornos del sueño, fobia escolar, cambios bruscos de humor y riesgo de autolesiones.',
    signs: ['Angustia notable al usar o dejar el teléfono o tablet', 'Resistencia inexplicable a asistir a la escuela', 'Baja repentina en el rendimiento académico']
  }
]

// Guía Práctica Interactiva: Situaciones Cotidianas
export const everydayCases = [
  {
    id: 'rabieta',
    title: 'Berrinche o Desborde en Público',
    situation: 'Tu hijo de 3 años llora, grita y se tira al piso en el supermercado porque no le compraste un dulce.',
    traditionalWay: 'Gritarle, sacudirlo, darle una palmada o amenazarlo con "te voy a dejar aquí con el policía".',
    traditionalEffect: 'Aumenta su angustia y pánico; aprende que sus emociones son peligrosas y que la fuerza domina.',
    respectfulWay: 'Agáchate a su lado, ofrece tu presencia con calma: "Sé que tienes muchas ganas de ese dulce y te da rabia no llevarlo hoy, pero no lo compraremos. Aquí estoy contigo". Espera a que baje la intensidad sin ceder al dulce.',
    respectfulEffect: 'El niño aprende que sus emociones son toleradas por el adulto, el límite se mantiene firme y desarrolla autorregulación sin miedo.'
  },
  {
    id: 'juguetes',
    title: 'Negativa a Recoger los Juguetes',
    situation: 'Es hora de cenar y tu hija de 5 años dice rotundamente: "¡No quiero guardar nada y no me importa!".',
    traditionalWay: 'Amenazar: "¡Si no recoges ya tiro todo a la basura!" o quitarle cosas a gritos.',
    traditionalEffect: 'Genera resentimiento y lucha de poder. Solo recoge por miedo, no por sentido de colaboración ni responsabilidad.',
    respectfulWay: 'Anticipa y hazlo en equipo: "Faltan 5 minutos para cenar y los juguetes necesitan ir a descansar. ¿Quieres que guardemos primero los bloques azules o los peluches? Hagamos una carrera con música".',
    respectfulEffect: 'Elimina la confrontación, fomenta la colaboración lúdica y enseña hábitos de responsabilidad sin fricción agresiva.'
  },
  {
    id: 'agresion',
    title: 'Cuando Pega, Muerde o Empuja',
    situation: 'Tu hijo de 4 años empuja a su hermanito o a un compañero porque le quitó un juguete.',
    traditionalWay: 'Pegarle de vuelta para "que sienta lo que se siente" y gritarle "¡Malo!".',
    traditionalEffect: 'Contradicción absoluta: le enseñas que pegar está bien si eres más grande o estás enfadado.',
    respectfulWay: 'Detén su mano con calma y firmeza: "Las manos no son para lastimar. Estás muy molesto porque querías jugar con ese auto. Te ayudo a pedir un turno o a buscar otro juguete". Atiende primero al niño lastimado.',
    respectfulEffect: 'Pone un freno claro a la violencia sin agredir, modela cómo resolver conflictos y enseña empatía real hacia los demás.'
  },
  {
    id: 'comida',
    title: 'Rechazo a la Comida',
    situation: 'La niña no quiere comer sus verduras en el almuerzo y cierra la boca con fuerza.',
    traditionalWay: 'Obligarla a la fuerza abriéndole la boca, castigarla sentada horas o decirle "no te voy a querer si no comes".',
    traditionalEffect: 'Crea aversión hacia la comida, trastornos de la conducta alimentaria y una relación traumática con el momento familiar.',
    respectfulWay: 'Respetar sus señales de saciedad. Ofrecer platos variados y coloridos sin presionar: "Puedes probar un bocado si deseas; si ya estás llena lo guardamos para luego". Comer juntos los mismos alimentos como modelo.',
    respectfulEffect: 'Fomenta una relación sana con los alimentos y respeta la autorregulación biológica del apetito.'
  }
]

// Mitos y Realidades sobre la Violencia y la Crianza
export const mythsAndFacts = [
  {
    id: 1,
    myth: '"A mí me educaron con una palmada o con la chancla y salí bien."',
    fact: 'No saliste bien gracias a los golpes, sino a pesar de ellos. La ciencia ha demostrado que el castigo físico no enseña habilidades sociales; solo enseña a temer al agresor y normaliza la violencia en la vida adulta.'
  },
  {
    id: 2,
    myth: '"La crianza respetuosa es dejar que los niños hagan lo que quieran."',
    fact: 'Eso es negligencia o permisividad, no crianza respetuosa. La crianza respetuosa tiene límites muy claros, consistentes y firmes, con la diferencia de que se sostienen sin agresión física, gritos ni humillaciones.'
  },
  {
    id: 3,
    myth: '"Los bebés y niños pequeños lloran para manipular a los padres."',
    fact: 'La manipulación requiere una función cerebral compleja que no existe en la primera infancia. El llanto infantil es un mecanismo biológico de supervivencia y un pedido genuino de auxilio, alimento o consuelo.'
  },
  {
    id: 4,
    myth: '"Si no le pego o no le grito, en el futuro me va a faltar al respeto."',
    fact: 'El respeto no se consigue imponiendo terror. Un niño criado con miedo suele rebelarse fuertemente en la adolescencia o callar por sumisión. El respeto genuino nace del trato digno recibido.'
  }
]

// Compromiso / Decálogo de No Violencia en el Hogar
export const nonViolenceHabits = [
  {
    id: 1,
    title: 'Compromiso Cero Golpes ni Castigo Corporal',
    desc: 'Erradicar cualquier palmada, jaloneo o pellizco. La integridad física de mi hija o hijo es sagrada e inviolable.'
  },
  {
    id: 2,
    title: 'Bajar el tono de voz y desterrar los gritos',
    desc: 'Los gritos no educan, activan la respuesta de lucha o huida. Me comprometo a respirar antes de hablar en momentos de tensión.'
  },
  {
    id: 3,
    title: 'Cero insultos, comparaciones o humillaciones',
    desc: 'Nunca usar apodos hirientes, compararlo con sus hermanos o amigos, ni amenazarlo con regalarlo o abandonarlo.'
  },
  {
    id: 4,
    title: 'Conectar visualmente y escuchar sin juzgar',
    desc: 'Dedicar tiempo a mirarle a los ojos, escuchar sus inquietudes y permitirle expresar lo que siente con libertad.'
  },
  {
    id: 5,
    title: 'Buscar ayuda si siento que la paciencia me desborda',
    desc: 'Reconocer cuando me siento agotado o sobrepasado y pedir apoyo a mi pareja, familia o profesionales de salud mental.'
  }
]
