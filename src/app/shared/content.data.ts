import { ASSETS } from './assets';

export interface VideoItem {
  id: string;
  image: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  premium?: boolean;
}

export interface TransmissionItem {
  id: string;
  image: string;
  title: string;
  status: 'EN VIVO' | 'GRABADA' | 'PRÓXIMAMENTE';
  description: string;
  premium?: boolean;
}

export interface BlogItem {
  id: string;
  image: string;
  title: string;
  reading: string;
  excerpt: string;
  content: string[];
}

export interface EventItem {
  id: string;
  image: string;
  title: string;
  date: string;
  time: string;
  place: string;
  price: number;
  description: string;
  featured?: boolean;
}

const LEGACY_PLACEHOLDER='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuwOytu_HZJnA-Zyhy-aVHgVz_VTopBDWvHCXgthTTdkqpyLFECqYuoF2o&s=10';

function loadCollection<T extends {id:string; image:string}>(key:string, fallback:T[]):T[] {
  if (typeof localStorage === 'undefined') return fallback.map(item=>({...item}));
  const raw=localStorage.getItem(key);
  if(!raw) return fallback.map(item=>({...item}));
  try {
    const parsed=JSON.parse(raw) as T[];
    if(!Array.isArray(parsed) || !parsed.length) return fallback.map(item=>({...item}));

    // Conserva los cambios del administrador, pero migra las antiguas imágenes
    // genéricas a las nuevas imágenes alternadas de la identidad visual.
    return parsed.map(item=>{
      if(item.image !== LEGACY_PLACEHOLDER) return item;
      const current=fallback.find(base=>base.id===item.id);
      return current ? {...item,image:current.image} : item;
    });
  } catch {
    return fallback.map(item=>({...item}));
  }
}

const DEFAULT_VIDEOS: VideoItem[] = [
  { id:'zona-confort', image:ASSETS.video1, title:'El Primer Paso para Salir de tu Zona de Confort', duration:'15:00', category:'Crecimiento', description:'Una reflexión práctica para reconocer los límites que frenan el crecimiento y comenzar a actuar con intención.' },
  { id:'resiliencia', image:ASSETS.video2, title:'El Poder de la Resiliencia: Cómo levantarse después de caer', duration:'18:00', category:'Motivación', description:'Herramientas para transformar los momentos difíciles en aprendizaje y volver a avanzar con claridad.' },
  { id:'proceso', image:ASSETS.video3, title:'No vale la pena el resultado: aprende del proceso', duration:'20:00', category:'Mentalidad', description:'Una mirada al valor del proceso, la disciplina y el aprendizaje que existe antes de cada resultado.' },
  { id:'primer-paso', image:ASSETS.video4, title:'El Primer Paso para Cambiar tu Rutina', duration:'18:00', category:'Hábitos', description:'Pequeñas decisiones que permiten iniciar un cambio sostenible sin esperar el momento perfecto.' },
  { id:'disciplina-hierro', image:ASSETS.video5, title:'Masterclass: Cómo construir una disciplina de hierro', duration:'25:00', category:'Disciplina', description:'Principios para desarrollar constancia, enfoque y hábitos que acompañen tus objetivos.', premium:true },
  { id:'ansiedad-estres', image:ASSETS.video6, title:'Herramientas prácticas para gestionar la ansiedad y el estrés', duration:'15:00', category:'Bienestar', description:'Recursos sencillos para recuperar perspectiva y gestionar mejor la presión cotidiana.' },
  { id:'dejar-crecer', image:ASSETS.video7, title:'Aléjate de todo aquello que no te deja crecer', duration:'15:00', category:'Crecimiento', description:'Aprende a identificar ambientes y hábitos que frenan tu desarrollo personal.' },
  { id:'vencer-miedo', image:ASSETS.video8, title:'El Método para Vencer el Miedo al Fracaso y Emprender', duration:'20:00', category:'Emprendimiento', description:'Cómo convertir el miedo en información útil para tomar decisiones y avanzar.', premium:true },
  { id:'ser-fuerte', image:ASSETS.video9, title:'No todo se aguanta por ser fuerte', duration:'15:00', category:'Bienestar', description:'Fortaleza también significa reconocer límites, pedir ayuda y elegir lo que aporta bienestar.' }
];

const DEFAULT_TRANSMISSIONS: TransmissionItem[] = [
  { id:'preguntas-emprendimiento', image:ASSETS.transmisionPrincipal, title:'Sesión de Preguntas y Respuestas: Hablemos de Emprendimiento', status:'EN VIVO', description:'Una sesión participativa sobre decisiones, dudas y aprendizajes del camino emprendedor.', premium:true },
  { id:'constancia', image:ASSETS.transmision1, title:'El Hábito de la Constancia: Cómo no rendirse a mitad de camino', status:'PRÓXIMAMENTE', description:'Transmisión sobre disciplina, seguimiento y cómo sostener un objetivo cuando baja la motivación.' },
  { id:'liderazgo-crisis', image:ASSETS.transmision2, title:'Liderazgo en Tiempos de Crisis', status:'GRABADA', description:'Claves para comunicar, priorizar y conducir equipos en escenarios de incertidumbre.', premium:true },
  { id:'decisiones', image:ASSETS.transmision3, title:'Decisiones Bajo Presión', status:'GRABADA', description:'Cómo ordenar ideas, evaluar riesgos y actuar con serenidad ante situaciones exigentes.' }
];

const DEFAULT_BLOGS: BlogItem[] = [
  { id:'mapa-exito', image:ASSETS.blog1, title:'El Mapa del Éxito: Cómo trazar tu propio camino', reading:'10 min', excerpt:'No existe un único camino correcto. Construir una ruta personal requiere claridad, decisiones y revisión constante.', content:[
    'Hablar de éxito no significa seguir una receta universal. Cada persona parte de una realidad distinta, con recursos, responsabilidades y objetivos propios. Por eso el primer paso consiste en definir qué representa realmente avanzar para ti.',
    'Un mapa útil comienza con una meta concreta, pero también reconoce el punto de partida. Identificar habilidades, recursos disponibles, obstáculos y hábitos permite construir una ruta más realista y medible.',
    'El progreso no siempre es lineal. Revisar periódicamente el camino permite corregir decisiones sin interpretar cada ajuste como un fracaso. La disciplina consiste también en aprender a cambiar de estrategia cuando la realidad lo exige.',
    'Finalmente, una meta tiene más fuerza cuando se traduce en acciones pequeñas y repetibles. Lo importante no es avanzar más rápido que otros, sino construir un proceso que puedas sostener en el tiempo.'
  ]},
  { id:'creencias-limitantes', image:ASSETS.blog2, title:'Rompiendo Creencias Limitantes: El diálogo interno que te frena', reading:'8 min', excerpt:'Las ideas que repetimos sobre nosotros mismos pueden convertirse en barreras invisibles para actuar.', content:[
    'Una creencia limitante suele presentarse como una conclusión aparentemente lógica: “no soy bueno para esto”, “ya es tarde” o “si fallo será peor”. El problema aparece cuando una idea deja de ser una posibilidad y se convierte en una regla.',
    'Cuestionar una creencia no significa ignorar la realidad. Significa buscar evidencia, reconocer excepciones y separar los hechos de las interpretaciones. Esa diferencia abre espacio para nuevas decisiones.',
    'Cambiar el diálogo interno requiere práctica. Una forma sencilla es sustituir afirmaciones absolutas por preguntas de acción: ¿qué puedo aprender?, ¿qué parte sí puedo controlar?, ¿qué siguiente paso es posible hoy?',
    'El objetivo no es pensar positivamente todo el tiempo, sino desarrollar una conversación interna más honesta, flexible y útil.'
  ]},
  { id:'ciencia-enfoque', image:ASSETS.blog3, title:'La Ciencia del Enfoque: Cómo lograr más en menos tiempo', reading:'12 min', excerpt:'El enfoque no depende solo de voluntad; también se diseña reduciendo distracciones y definiendo prioridades.', content:[
    'La atención es un recurso limitado. Cuando intentamos responder mensajes, cambiar de tarea y revisar información al mismo tiempo, aumentamos el costo mental de cada actividad.',
    'Trabajar con bloques definidos ayuda a reducir cambios innecesarios de contexto. Una tarea importante merece un espacio protegido, con una meta concreta y menos estímulos alrededor.',
    'También es necesario decidir qué no hacer. Priorizar significa aceptar que algunas actividades pueden esperar. Sin esa decisión, todo parece urgente y ninguna tarea recibe suficiente atención.',
    'El enfoque se fortalece cuando se convierte en sistema: preparar el entorno, establecer una duración, eliminar interrupciones y revisar el resultado al terminar.'
  ]},
  { id:'circulos-influencia', image:ASSETS.blog4, title:'Círculos de Influencia: Rodéate de personas que sumen', reading:'15 min', excerpt:'Las relaciones influyen en la forma en que pensamos, actuamos y percibimos nuestras posibilidades.', content:['El entorno social puede impulsar hábitos, ideas y oportunidades. Observar con quién compartimos tiempo permite reconocer qué relaciones aportan aprendizaje, apoyo y perspectivas valiosas.','Construir un círculo de influencia saludable no significa buscar personas que siempre estén de acuerdo. Significa relacionarse con quienes pueden cuestionar con respeto, aportar experiencia y celebrar el crecimiento de otros.','También implica asumir responsabilidad personal: para atraer relaciones valiosas es necesario aprender a aportar valor, escuchar y cumplir compromisos.']},
  { id:'comunicacion-asertiva', image:ASSETS.blog5, title:'El Arte de la Comunicación Asertiva: Habla sin miedo', reading:'20 min', excerpt:'Comunicar con claridad implica expresar necesidades sin agredir y escuchar sin perder la propia posición.', content:['La comunicación asertiva busca equilibrio entre silencio y confrontación. Permite expresar una idea con claridad, describiendo hechos y necesidades sin convertir la conversación en un ataque personal.','Escuchar también forma parte de la asertividad. Comprender la perspectiva de otra persona no obliga a estar de acuerdo, pero mejora la calidad de las decisiones y reduce conflictos innecesarios.','Preparar conversaciones importantes, elegir el momento y formular peticiones concretas aumenta la posibilidad de llegar a acuerdos.']},
  { id:'gestion-tiempo', image:ASSETS.blog6, title:'Gestión del Tiempo para Emprendedores', reading:'18 min', excerpt:'Gestionar tiempo es, en realidad, gestionar prioridades, energía y compromisos.', content:['Una agenda llena no siempre representa productividad. La actividad constante puede esconder falta de prioridades claras.','Separar tareas estratégicas de tareas operativas ayuda a decidir qué necesita atención directa y qué puede organizarse, automatizarse o delegarse.','Reservar tiempo para revisar resultados permite aprender de la semana y ajustar el siguiente ciclo de trabajo.']},
  { id:'finanzas-personales', image:ASSETS.blog7, title:'Finanzas Personales para Campeones', reading:'15 min', excerpt:'Ordenar las finanzas personales permite tomar decisiones con menos presión y mayor perspectiva.', content:['Un presupuesto sencillo ofrece visibilidad sobre ingresos, gastos y compromisos. No se trata únicamente de limitar, sino de decidir conscientemente dónde se utilizarán los recursos.','Separar gastos esenciales, variables y metas permite reconocer patrones y construir un fondo para imprevistos.','La consistencia suele ser más importante que empezar con montos grandes. Crear el hábito de registrar y revisar es una base para decisiones financieras más claras.']},
  { id:'visualizacion', image:ASSETS.blog8, title:'El Poder de la Visualización: Programa tu mente para ganar', reading:'10 min', excerpt:'Visualizar es útil cuando se conecta con preparación y acciones concretas.', content:['Imaginar un resultado puede ayudar a definir con más claridad qué habilidades y pasos serán necesarios para alcanzarlo.','La visualización no reemplaza la práctica. Su valor está en preparar escenarios, anticipar dificultades y reducir incertidumbre antes de actuar.','Combinar una imagen clara del objetivo con un plan concreto convierte la inspiración en dirección.']},
  { id:'reflexion-diaria', image:ASSETS.blog9, title:'Maestría Personal: El hábito de la reflexión diaria', reading:'12 min', excerpt:'Unos minutos de revisión diaria pueden convertir experiencias dispersas en aprendizaje.', content:['Reflexionar permite identificar qué funcionó, qué generó dificultad y qué merece un ajuste.','Escribir respuestas breves a preguntas como “¿qué aprendí hoy?” o “¿qué haría diferente?” ayuda a observar patrones que suelen pasar desapercibidos.','La mejora personal no depende únicamente de vivir experiencias, sino de aprender conscientemente de ellas.']}
];

const DEFAULT_EVENTS:EventItem[]=[
  {id:'poder-disciplina',image:ASSETS.eventoDisciplina,title:'El Poder de la Disciplina',date:'Sábado 15 de Julio',time:'16:00 - 18:00',place:'Salón Principal',price:80,featured:true,description:'Descubre cómo la disciplina se convierte en el puente entre tus metas y tus logros. En esta conferencia exploraremos herramientas prácticas y la mentalidad necesaria para mantener el enfoque.'},
  {id:'oratoria-liderazgo',image:ASSETS.eventoOratoria,title:'El Arte de la Oratoria y el Liderazgo',date:'Miércoles 7 de Junio',time:'18:00',place:'Auditorio principal',price:70,description:'Domina el arte de comunicar con impacto y expresar tus ideas con seguridad.'},
  {id:'idea-accion',image:ASSETS.eventoEmprendimiento,title:'Emprendimiento - De la Idea a la Acción',date:'Viernes 7 de Abril',time:'18:00',place:'Salón principal',price:70,description:'Convierte una idea en pasos concretos y sostenibles para comenzar a emprender.'},
  {id:'inteligencia-emocional',image:ASSETS.eventoInteligencia,title:'Inteligencia Emocional en el Mundo Laboral',date:'Jueves 3 de Febrero',time:'18:00',place:'Salón principal',price:70,description:'Desarrolla herramientas para comprender emociones, comunicar mejor y tomar decisiones.'}
];

export const VIDEOS:VideoItem[]=loadCollection('fdc_admin_videos',DEFAULT_VIDEOS);
export const TRANSMISSIONS:TransmissionItem[]=loadCollection('fdc_admin_transmissions',DEFAULT_TRANSMISSIONS);
export const BLOGS:BlogItem[]=loadCollection('fdc_admin_blogs',DEFAULT_BLOGS);
export const EVENTS:EventItem[]=loadCollection('fdc_admin_events',DEFAULT_EVENTS);
