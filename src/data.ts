export const github = 'https://github.com/JDULATE';
export const email = 'ulatejorge809@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/jorge-ulate-03210b424/';
const gh = (repo: string) => `${github}/${repo}`;
export type AreaId = 'software' | 'it' | 'automation' | 'ai';
export type Project = {
 title: string; repo: string; url: string; kind: string; status: string; lang: string;
 text: string; detail: string; tags: string[]; areas: AreaId[]; featured?: boolean; team?: string; live?: string;
};
export const disciplines = [
 {id:'software' as AreaId,name:'Desarrollo de software',short:'Software',role:'Software developer',color:'#2e4058',symbol:'</>',description:'De una idea a una herramienta que se puede usar.',skills:['Interfaces y aplicaciones','Lógica y arquitectura','Estructuras de datos y POO'],facts:[]},
 {id:'it' as AreaId,name:'Soporte TI',short:'Soporte TI',role:'Especialista en TI',color:'#65505d',symbol:'⌘',description:'Entender el problema. Encontrar su origen. Resolverlo.',skills:['Diagnóstico de incidencias','Sistemas y redes','Soporte a personas'],facts:['Soporte de TI en el Tecnológico de Costa Rica (TEC).','Herramientas del día a día: Python, SQL, Git y Linux.','No se publican datos de usuarios, incidentes ni métricas institucionales.']},
 {id:'automation' as AreaId,name:'Automatización',short:'Automatización',role:'Automation builder',color:'#747f69',symbol:'∞',description:'Menos tareas repetitivas. Más espacio para las ideas.',skills:['Flujos y herramientas de línea de comandos','Python y Node.js','Procesos verificables'],facts:[]},
 {id:'ai' as AreaId,name:'Inteligencia artificial',short:'IA & research',role:'Explorador de IA',color:'#a75e37',symbol:'✳',description:'La curiosidad como punto de partida para construir.',skills:['Agentes y flujos con IA','Investigación técnica','Calidad de software asistida'],facts:[]},
];
export const projects: Project[] = [
 {title:'SIAM · Analítica museal',team:'Proyecto en equipo · 3 colaboradores',repo:'siam',live:'CAPTURA DE LA APP EN EJECUCIÓN · DATOS DE DEMOSTRACIÓN',url:gh('siam'),kind:'Vue 3 · Django REST',status:'Proyecto académico en equipo',lang:'Python',featured:true,areas:['software'],
  text:'Sistema hipotético de gestión de visitantes, eventos y colecciones, con información pública y acceso administrativo por roles.',
  detail:'Proyecto del curso de Requerimientos del Software en el Tecnológico de Costa Rica, con el Museo Histórico Cultural Juan Santamaría como caso de estudio. Frontend en Vue 3 y Vite, backend en Django REST Framework con SQLite y documentación de la API en español e inglés. No es un sistema oficial del museo.',
  tags:['Vue 3','Django REST','SQLite','Documentación']},
 {title:'María Digital',repo:'Maria_Digital',live:'CAPTURA DE LA APP EN EJECUCIÓN (WEB) · GPS SIMULADO',url:gh('Maria_Digital'),kind:'Flutter · Android e iOS',status:'Prototipo informativo',lang:'Dart',featured:true,areas:['software'],
  text:'Taxímetro GPS offline-first y de bajo consumo, pensado para Costa Rica, con medidor acumulativo y mapa offline opcional.',
  detail:'Mide el viaje con el GPS del teléfono sin Internet ni cuenta, calcula el importe con aritmética entera y guarda el historial solo en el dispositivo. Es un prototipo informativo: no es un taxímetro oficial ni está certificado por ninguna autoridad.',
  tags:['Flutter','Dart','GPS','Offline-first']},
 {title:'Ajedrez en Java',team:'Proyecto en equipo · 3 colaboradores',repo:'IC2101-P1-Ajedrez',live:'CAPTURA DEL JUEGO EN EJECUCIÓN',url:gh('IC2101-P1-Ajedrez'),kind:'Java · POO · MVC',status:'Proyecto de curso',lang:'Java',featured:true,areas:['software'],
  text:'Sistema de ajedrez completo con validación de reglas, registro de movimientos y persistencia de partidas.',
  detail:'Primer proyecto del curso de Programación Orientada a Objetos. Arquitectura Modelo-Vista-Controlador, diseño inicial en Draw.io y diagrama UML final en PlantUML, con guía de instalación y ejecución.',
  tags:['Java 24','MVC','UML','NetBeans']},
 {title:'Clash Royale en C++',team:'Proyecto en pareja con Daniel Ramos Guerrero',repo:'IC2001-P1-ClashRoyale',live:'SALIDA REAL EN TERMINAL',url:gh('IC2001-P1-ClashRoyale'),kind:'C++ · Estructuras de datos',status:'Proyecto de curso · en pareja',lang:'C++',areas:['software'],
  text:'Simulación del juego móvil construida a partir de listas enlazadas.',detail:'Primer proyecto de Estructuras de Datos (IC2001), desarrollado en pareja.',tags:['C++','Listas enlazadas']},
 {title:'Guardians of the Galaxy',team:'Proyecto en equipo · 3 colaboradores',repo:'Guardians-of-the-galaxy',url:gh('Guardians-of-the-galaxy'),kind:'C++ · Grafos',status:'Proyecto de curso',lang:'C++',areas:['software'],
  text:'Gestión de rutas intergalácticas: modela la galaxia como grafo, calcula rutas de menor costo y un árbol de expansión mínima.',detail:'Proyecto de Estructuras de Datos II que consume datos JSON de una API externa y los modela con listas de adyacencia.',tags:['C++','Grafos','JSON']},
 {title:'Space Invaders en ensamblador',repo:'TASM-Space-Invaders-Proyect.',url:gh('TASM-Space-Invaders-Proyect.'),kind:'x86 · DOS',status:'Proyecto de curso',lang:'Assembly',areas:['software'],
  text:'Videojuego táctico en ensamblador x86 de 16 bits, con modo gráfico 13h, colisiones y manejo de teclado.',detail:'Escrito por completo en TASM para DOS: acceso directo a memoria de video, bucle de juego sincronizado manualmente y trayectoria de proyectiles.',tags:['TASM','x86','Modo 13h']},
 {title:'Boggle en español',repo:'Boogle-in-Spanish',live:'CAPTURA DEL JUEGO EN EJECUCIÓN',url:gh('Boogle-in-Spanish'),kind:'Python · Pygame',status:'Proyecto personal',lang:'Python',areas:['software'],
  text:'Boggle de 4×4 con diccionario en Trie y búsqueda DFS para validar palabras.',detail:'Validación en tiempo O(L) mediante un árbol de prefijos y búsqueda en profundidad sobre las 8 celdas adyacentes.',tags:['Python','Pygame','Trie','DFS']},
 {title:'Agente de publicidad',repo:'agente-publicidad',live:'SALIDA REAL EN TERMINAL · PRUEBAS',url:gh('agente-publicidad'),kind:'TypeScript · Remotion',status:'Infraestructura local',lang:'TypeScript',featured:true,areas:['automation','ai'],
  text:'Herramientas de terminal para que un agente de IA prepare y renderice videos de publicidad con voz local y subtítulos.',
  detail:'El agente aporta el razonamiento; el repositorio aporta instrucciones, validaciones, voz local, subtítulos y una composición Remotion editable. Sin interfaz web, API keys ni servicios de pago.',
  tags:['TypeScript','Remotion','Agentes','CLI']},
 {title:'nfr-agent-skills',repo:'nfr-agent-skills',live:'SALIDA REAL EN TERMINAL · VALIDACIÓN Y PRUEBAS',url:gh('nfr-agent-skills'),kind:'Python · Agent skills',status:'Pre-release v0.1.0 · borradores',lang:'Python',featured:true,areas:['ai','automation'],
  text:'114 skills de requisitos no funcionales para agentes de código, con un selector y verificación explícita de cada cambio.',
  detail:'Flujo Clarificar → Especificar → Implementar → Verificar → Reportar. Todas las skills son borradores: usarlas no establece cumplimiento ni preparación para producción. Licencia MIT y validación en GitHub Actions.',
  tags:['Agent skills','Calidad','MIT','CI']},
 {title:'JS → PDF / DOCX',repo:'JavaScript-Output-to-PDF-DOCX-Converter',live:'PDF GENERADO POR LA HERRAMIENTA',url:gh('JavaScript-Output-to-PDF-DOCX-Converter'),kind:'Node.js · CLI',status:'Herramienta personal',lang:'JavaScript',areas:['automation'],
  text:'Ejecuta archivos .js en un sandbox y convierte su salida a documentos PDF o DOCX con tablas, listas y estilos.',
  detail:'CLI multiplataforma que captura console.log, valores de retorno y HTML generado, y lo convierte con Puppeteer, PDFKit o docx. El sandbox bloquea el acceso a archivos y red.',
  tags:['Node.js','Puppeteer','PDF','DOCX']},
];
projects.splice(1,0,{title:'MiGym',repo:'MiGym',live:'CAPTURA DE LA APP EN EJECUCIÓN',url:gh('MiGym'),kind:'PWA · Android · Docker',status:'Derivado de openGym (AGPL-3.0)',lang:'JavaScript',featured:true,areas:['software'],team:'Basado en openGym, de Duarte Santos (AGPL-3.0) · desarrollo en colaboración',
  text:'App de fitness local-first: entrenamientos guiados, progresión adaptativa, biblioteca de 1.324 ejercicios y 12 idiomas, sin cuentas ni telemetría.',
  detail:'Proyecto derivado de openGym (Duarte Santos, licencia AGPL-3.0), rediseñado con identidad, onboarding, seguimiento de suplementos y sugerencias adaptativas propias. Instalable como PWA o APK, o con Docker. La base del código original es de su autor; las mejoras y el rediseño se desarrollaron en este fork.',
  tags:['PWA','Docker','Android','i18n']});
export const featuredProjects = projects.filter(p => p.featured);

export type Certification = { title: string; issuer: string; date: string; areas: AreaId[] };
export const certifications: Certification[] = [
 {title:'Claude Academy: Claude Code 101',issuer:'Anthropic',date:'Nov. 2026',areas:['ai','software']},
 {title:'Claude Academy: Claude 101',issuer:'Anthropic',date:'Nov. 2026',areas:['ai']},
 {title:'Understanding Artificial Intelligence',issuer:'DataCamp',date:'Nov. 2026',areas:['ai']},
 {title:'Introduction to the Fundamentals of Databases',issuer:'Simplilearn',date:'Dic. 2026',areas:['software','it']},
 {title:'Scrum Fundamentals Certified (SFC)',issuer:'SCRUMstudy',date:'Sept. 2026',areas:['software','it']},
];
export const inProgress = {title:'Oracle Agentic AI Foundations Associate',issuer:'Oracle',note:'Examen pendiente · en preparación',areas:['ai'] as AreaId[]};
