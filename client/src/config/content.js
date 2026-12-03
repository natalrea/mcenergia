import AirRounded from '@mui/icons-material/AirRounded';
import CalendarMonthRounded from '@mui/icons-material/CalendarMonthRounded';
import ChatRounded from '@mui/icons-material/ChatRounded';
import ConstructionRounded from '@mui/icons-material/ConstructionRounded';
import EventRepeatRounded from '@mui/icons-material/EventRepeatRounded';
import FactCheckRounded from '@mui/icons-material/FactCheckRounded';
import ElectricalServicesRounded from '@mui/icons-material/ElectricalServicesRounded';
import EmojiEventsRounded from '@mui/icons-material/EmojiEventsRounded';
import EngineeringRounded from '@mui/icons-material/EngineeringRounded';
import HandymanRounded from '@mui/icons-material/HandymanRounded';
import AssignmentTurnedInRounded from '@mui/icons-material/AssignmentTurnedInRounded';
import HealthAndSafetyRounded from '@mui/icons-material/HealthAndSafetyRounded';
import Inventory2Rounded from '@mui/icons-material/Inventory2Rounded';
import LocalFireDepartmentRounded from '@mui/icons-material/LocalFireDepartmentRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import PlumbingRounded from '@mui/icons-material/PlumbingRounded';
import SchoolRounded from '@mui/icons-material/SchoolRounded';
import BuildCircleRounded from '@mui/icons-material/BuildCircleRounded';
import SettingsSuggestRounded from '@mui/icons-material/SettingsSuggestRounded';
import ThermostatRounded from '@mui/icons-material/ThermostatRounded';
import VerifiedRounded from '@mui/icons-material/VerifiedRounded';
import VerifiedUserRounded from '@mui/icons-material/VerifiedUserRounded';
import ViewInArRounded from '@mui/icons-material/ViewInArRounded';
import WaterDropRounded from '@mui/icons-material/WaterDropRounded';
import { site } from './site.js';

export { GALLERY, GALLERY_CATEGORIES } from './gallery.js';

/**
 * El contenido proviene de los reportes de servicio y de la "Carta de presentación ejecutiva" del cliente.
 * Los `id` de SERVICES deben coincidir con server/src/validate.js (SERVICE_IDS).
 */

export const NAV = [
  { label: 'Conócenos', href: '#conocenos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Contacto', href: '#contacto' },
];

/** Textos de "Conócenos" (carta de presentación ejecutiva). */
export const ABOUT = {
  eyebrow: 'Conócenos',
  title: 'Ingeniería térmica que cuida tu operación',
  subtitle: 'Trayectoria, respaldo y criterio técnico detrás de cada servicio.',
  lead: `Integramos ingeniería y experiencia técnica para acompañarte desde el diagnóstico de tus equipos e instalaciones existentes hasta la ejecución de trabajos de mantenimiento, modernización y puesta en marcha. Atendemos ${site.coverage}.`,
  /** El respaldo de la empresa (antes era la sección de credenciales). */
  company: [
    {
      label: 'Trayectoria',
      icon: CalendarMonthRounded,
      title: `Empresa mexicana desde ${site.founded}`,
      text: 'Especialistas en sistemas térmicos industriales, redes de vapor y cuartos de máquinas.',
    },
    {
      label: 'Certificación',
      icon: VerifiedRounded,
      title: 'Registro REPSE',
      text: 'Registro de Prestadoras de Servicios Especializados u Obras Especializadas.',
    },
    {
      label: 'Equipo',
      icon: SchoolRounded,
      title: 'Personal capacitado',
      text: 'Ingenieros y técnicos con constancias de capacitación DC-3.',
    },
  ],
  /** Misión y visión de la carta de presentación. */
  purpose: [
    {
      label: 'Nuestra misión',
      icon: HealthAndSafetyRounded,
      title: 'Confiabilidad, seguridad y eficiencia',
      text: 'Brindar servicios que optimicen tus procesos productivos y ayuden a controlar los costos operativos.',
    },
    {
      label: 'Nuestra visión',
      icon: EmojiEventsRounded,
      title: 'Ser referente en México',
      text: 'Destacar por capacidad técnica, calidad de servicio, innovación, eficiencia energética y seguridad operativa.',
    },
  ],
};

/**
 * Beneficios del mantenimiento preventivo. Se fundamentan en los reportes de servicio:
 * fallas detectadas antes de la parada, carburación medida y pruebas de seguridad.
 */
export const WHY_MAINTENANCE = [
  {
    icon: FactCheckRounded,
    title: 'Detectamos fallas antes de la parada',
    text: 'En la revisión aparecen detalles como una boquilla desalineada, accesos de agua incrustados o cableado que requiere cambio.',
  },
  {
    icon: AirRounded,
    title: 'Combustión medida, no estimada',
    text: 'Ajustamos la mezcla aire-combustible y medimos O₂, CO y CO₂ con analizador; una boquilla fuera de posición afectaba la eficiencia.',
  },
  {
    icon: VerifiedUserRounded,
    title: 'Seguridad comprobada en sitio',
    text: 'Verificamos falla de flama, bajo nivel de agua y cortes por presión y gas con el operador de planta presente.',
  },
  {
    icon: ThermostatRounded,
    title: 'Eficiencia y costos bajo control',
    text: 'Limpiar incrustaciones y restaurar refractarios ayuda a recuperar eficiencia térmica y a controlar los costos operativos.',
  },
  {
    icon: LocalFireDepartmentRounded,
    title: 'Emisiones documentadas',
    text: 'El análisis de gases y la prueba de emisiones de partículas quedan registrados en el reporte técnico.',
  },
];

/** Preguntas frecuentes: respuestas tomadas de la carta de presentación y de los reportes. */
export const FAQ = [
  {
    q: '¿Trabajan con la caldera en operación?',
    a: 'El mantenimiento y las reparaciones se realizan con el equipo fuera de operación y sin presión, como se documenta en cada reporte fotográfico. El análisis de gases se hace con la caldera en marcha y las medidas de seguridad correspondientes.',
  },
  {
    q: '¿Qué recibo al finalizar el servicio?',
    a: 'Un reporte con fotografías, observaciones y pruebas realizadas. Cuando se sustituyen piezas, las refacciones dañadas se entregan al personal de planta.',
  },
  {
    q: '¿Qué marcas atienden?',
    a: 'Tenemos experiencia con Honeywell, McDonnell & Miller, Cleaver-Brooks, Clayton, Vayremex, Mastercal y otras marcas líderes.',
  },
  {
    q: '¿Realizan carburación y análisis de gases?',
    a: 'Sí. Ajustamos la mezcla aire-combustible, medimos O₂, CO y CO₂, hacemos la prueba de emisiones de partículas y entregamos el reporte técnico.',
  },
  {
    q: '¿Ofrecen mantenimiento mensual?',
    a: 'Sí. La rutina preventiva mensual incluye limpieza del tren de gas y del quemador, tableros, controles de nivel de agua y pruebas de seguridad.',
  },
  {
    q: '¿Qué pasa si encuentran una falla mayor?',
    a: 'La documentamos en el reporte y entregamos la cotización de la reparación para que decidas cómo proceder; no iniciamos trabajos fuera del alcance acordado.',
  },
];

/**
 * Mini tour del hero: fotos del cliente en WebP (1600×900), con su pie de foto.
 * Solo se montan la parada actual y la siguiente para no descargar las 12 a la vez.
 */
export const TOUR = [
  {
    id: '01-preventivo',
    tag: 'Preventivo',
    title: 'Rutina mensual en el cuarto de máquinas',
    text: 'Limpieza del tren de gas, quemador, tableros y controles de nivel con el equipo fuera de operación.',
    image: { src: '/img/tour/01-preventivo.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '02-correctivo',
    tag: 'Reparaciones mayores',
    title: 'Intervención en hogar y refractario',
    text: 'Diagnóstico y reparación mayor con el equipo sin presión y con evidencia fotográfica.',
    image: { src: '/img/tour/02-correctivo.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '03-instalacion',
    tag: 'Instalación',
    title: 'Montaje de líneas y equipos',
    text: 'Tuberías, soportes y accesorios instalados y probados en planta.',
    image: { src: '/img/tour/03-instalacion.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '04-intercambiadores',
    tag: 'Intercambiadores',
    title: 'Limpieza de haz de tubos',
    text: 'Mantenimiento de intercambiadores de calor para recuperar eficiencia.',
    image: { src: '/img/tour/04-intercambiadores.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '05-aislamiento',
    tag: 'Aislamiento térmico',
    title: 'Menos pérdidas de calor',
    text: 'Aislamiento en calderas y tuberías de vapor, incluidos accesorios.',
    image: { src: '/img/tour/05-aislamiento.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '06-carburacion',
    tag: 'Combustión',
    title: 'Carburación y análisis de gases',
    text: 'Medición de O₂, CO y CO₂ con analizador y ajuste de la mezcla aire-combustible.',
    image: { src: '/img/tour/06-carburacion.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '07-instalacion',
    tag: 'Redes de vapor',
    title: 'Líneas de vapor y condensados',
    text: 'Levantamiento, fabricación e instalación con pruebas y puesta en servicio.',
    image: { src: '/img/tour/07-instalacion.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '08-preventivo',
    tag: 'Refacciones',
    title: 'Componentes y controles',
    text: 'Suministro e instalación de refacciones con pruebas de operación.',
    image: { src: '/img/tour/08-preventivo.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '09-planos',
    tag: 'Ingeniería',
    title: 'Planos y diagramas en sitio',
    text: 'Levantamiento y documentación técnica de instalaciones y cuartos de máquinas.',
    image: { src: '/img/tour/09-planos.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '10-desmantelamiento',
    tag: 'Retiro de equipos',
    title: 'Desmantelamiento controlado',
    text: 'Desconexión y retiro de equipos obsoletos con el área asegurada.',
    image: { src: '/img/tour/10-desmantelamiento.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '11-correctivo',
    tag: 'Rehabilitación',
    title: 'Recuperación de la eficiencia',
    text: 'Reparaciones mayores y actualización de controles en la misma intervención.',
    image: { src: '/img/tour/11-correctivo.webp', width: 1600, height: 900, position: '50% 50%' },
  },
  {
    id: '12-instalacion',
    tag: 'Puesta en marcha',
    title: 'Equipo listo para operar',
    text: 'Verificación final, pruebas de seguridad y entrega del reporte fotográfico.',
    image: { src: '/img/tour/12-instalacion.webp', width: 1600, height: 900, position: '50% 50%' },
  },
];

export const PILLARS = [
  {
    icon: PhotoCameraRounded,
    title: 'Evidencia en cada servicio',
    text: 'Cada intervención termina con un reporte fotográfico para tu control y trazabilidad.',
  },
  {
    icon: HealthAndSafetyRounded,
    title: 'Seguridad primero',
    text: 'Probamos falla de flama, bajo nivel de agua, corte por presión y baja presión de combustible.',
  },
  {
    icon: BuildCircleRounded,
    title: 'Refacciones e instalación',
    text: 'Suministramos y colocamos actuadores Honeywell, válvulas, controles y más, con pruebas de operación.',
  },
  {
    icon: Inventory2Rounded,
    title: 'Respaldo para emergencias',
    text: 'Podemos dejar un control de repuesto en stock para cambios de emergencia.',
  },
];

/**
 * Los primeros seis vienen de los reportes de servicio; el resto, de la carta de presentación.
 * Los `id` deben coincidir con server/src/validate.js (hay una prueba que lo verifica).
 */
export const SERVICES = [
  {
    id: 'preventivo-mensual',
    galleryCategory: 'preventivo',
    icon: EventRepeatRounded,
    title: 'Mantenimiento preventivo mensual',
    summary: 'Rutina completa con el equipo fuera de operación y sin presión.',
    points: [
      'Limpieza del tren de gas y controles de la línea',
      'Limpieza y ajuste del quemador, cambio de empaque',
      'Limpieza de tableros de control y fuerza',
      'Revisión de los controles de nivel de agua',
    ],
  },
  {
    id: 'mantenimiento-mayor',
    galleryCategory: 'correctivo',
    icon: ConstructionRounded,
    title: 'Mantenimiento preventivo mayor',
    summary: 'Restauración integral del hogar, refractario y lado agua.',
    points: [
      'Refractario, boquilla y empaquetaduras',
      'Escobillado y lavado a presión de tubos flux y espejos',
      'Retiro de incrustaciones, calcificaciones y lodos',
      'Grifos, mirillas y juego de válvulas de nivel',
    ],
  },
  {
    id: 'refacciones',
    galleryCategory: 'instalacion',
    icon: SettingsSuggestRounded,
    title: 'Refacciones e instalación',
    summary: 'Suministro e instalación con pruebas de operación.',
    points: [
      'Actuadores para válvulas de gas Honeywell',
      'Válvulas check y de compuerta, incluso de 8″',
      'Electrodos de ignición, mirillas y empaques',
      'Entrega de las refacciones dañadas',
    ],
  },
  {
    id: 'controles-nivel',
    galleryCategory: 'preventivo',
    icon: WaterDropRounded,
    title: 'Controles de nivel McDonnell & Miller',
    summary: 'Mantenimiento y calibración para proteger el nivel de agua.',
    points: [
      'Desarme, limpieza y ajuste de mecanismos',
      'Empaques de neopreno y juntas de brida nuevos',
      'Calibración, pintura y puesta en marcha',
      'Control de respaldo en stock para emergencias',
    ],
  },
  {
    id: 'pruebas-seguridad',
    galleryCategory: 'preventivo',
    icon: VerifiedUserRounded,
    title: 'Pruebas de seguridad',
    summary: 'Comprobamos que tu caldera proteja a tu personal y a tu equipo.',
    points: [
      'Paro por falla de flama y por bajo nivel de agua',
      'Corte por presión y baja presión de combustible',
      'Arranque automático de bomba y prueba de modulación',
      'Realizadas en presencia del operador',
    ],
  },
  {
    id: 'tren-gas',
    galleryCategory: 'preventivo',
    icon: LocalFireDepartmentRounded,
    title: 'Tren de gas y quemador',
    summary: 'Combustión eficiente y detección de fugas.',
    points: [
      'Limpieza de los elementos de control de gas',
      'Verificación de fugas',
      'Ajuste del quemador y del electrodo de ignición',
      'Lubricación e inspección del cam de modulación',
    ],
  },
  {
    id: 'correctivo',
    galleryCategory: 'correctivo',
    icon: HandymanRounded,
    title: 'Mantenimiento correctivo y rehabilitación',
    summary: 'Diagnosticamos la falla, modernizamos controles y recuperamos la eficiencia térmica.',
    points: [
      'Diagnóstico y análisis de fallas',
      'Cambio de tubos flux y reemplazo de refractarios',
      'Reparación del quemador y de sistemas hidráulicos',
      'Actualización de controles e instrumentos y recuperación de eficiencia',
    ],
  },
  {
    id: 'combustion',
    galleryCategory: 'carburacion',
    icon: AirRounded,
    title: 'Carburación y análisis de gases',
    summary: 'Combustión medida, no estimada, con reporte técnico.',
    points: [
      'Inspección del sistema de combustión',
      'Ajuste de carburación (mezcla aire-combustible)',
      'Análisis de gases: O₂, CO y CO₂',
      'Prueba de emisiones de partículas',
    ],
  },
  {
    id: 'tableros',
    icon: ElectricalServicesRounded,
    title: 'Tableros de control y sistemas eléctricos',
    summary: 'Actualizamos y ordenamos la parte eléctrica de tu cuarto de máquinas.',
    points: [
      'Diagnóstico eléctrico e inspección de tableros',
      'Actualización de componentes y mejora del control',
      'Revisión de protecciones eléctricas',
      'Ordenamiento, etiquetado y pruebas de funcionamiento',
    ],
  },
  {
    id: 'vapor',
    galleryCategory: 'instalacion',
    icon: PlumbingRounded,
    title: 'Redes de vapor, hidroneumáticos y equipos secundarios',
    summary: 'Fabricación e instalación de tuberías y de equipos de apoyo.',
    points: [
      'Levantamiento, trazo y fabricación de líneas de vapor',
      'Soportes, válvulas y accesorios, con pruebas y puesta en servicio',
      'Intercambiadores de haz de tubos y tanques de agua',
      'Trampas y filtros',
    ],
  },
  {
    id: 'aislamiento',
    galleryCategory: 'aislamiento',
    icon: ThermostatRounded,
    title: 'Aislamiento térmico',
    summary: 'Menos pérdidas de calor en calderas y tuberías de vapor.',
    points: [
      'Suministro de materiales aislantes',
      'Instalación en calderas y tuberías de vapor',
      'Aislamiento de accesorios',
    ],
  },
  {
    id: 'ingenieria',
    galleryCategory: 'planos',
    icon: ViewInArRounded,
    title: 'Ingeniería, diseño BIM y retiro de equipos',
    summary: 'Del levantamiento al montaje, y retiro de lo que ya no sirve.',
    points: [
      'Levantamiento de instalaciones y modelado BIM 3D',
      'Planos técnicos y detección de interferencias',
      'Instalación, montaje y entrega del proyecto',
      'Desconexión, desmontaje y retiro de equipos obsoletos',
    ],
  },
];

/** Opciones del <select> del formulario (los servicios + "otro"). */
export const SERVICE_OPTIONS = [
  ...SERVICES.map(({ id, title }) => ({ id, label: title })),
  { id: 'otro', label: 'Otro / No estoy seguro' },
];

/** Casos de antes/después (fotos del reporte de mantenimiento mayor). */
export const BEFORE_AFTER = [
  {
    id: 'refractario',
    tab: 'Frente y refractario',
    title: 'Bastidor metálico y material refractario',
    text: 'Reemplazo de bastidor metálico y de material refractario.',
    before: '/img/caso-1-antes.jpg',
    after: '/img/caso-1-despues.jpg',
  },
  {
    id: 'tapa',
    tab: 'Tapa intermedia',
    title: 'Tapa intermedia con empaquetadura nueva',
    text: 'Se aplica nueva empaquetadura y se cambia el refractario en la tapa intermedia.',
    before: '/img/caso-2-antes.jpg',
    after: '/img/caso-2-despues.jpg',
  },
  {
    id: 'hogar',
    tab: 'Hogar y aislamiento',
    title: 'Hogar y material aislante',
    text: 'Se retira el material de resanes anteriores, completamente dañado, y se resana el aislante regresando a las dimensiones originales.',
    before: '/img/caso-3-antes.jpg',
    after: '/img/caso-3-despues.jpg',
  },
];

/**
 * Trabajos recientes. Aquí los clientes se describen por sector a propósito;
 * los logotipos de los clientes destacados están en CLIENTS (más abajo).
 */
export const CASES = [
  {
    sector: 'Hotel en Ciudad de México',
    date: 'Enero 2026',
    title: 'Levantamiento hidráulico y documentación BIM',
    text: 'Modelado en Revit de redes de agua fría, caliente, retorno y vapor en cuatro niveles, con isométricos, diámetros, materiales y simbología para mantenimiento.',
    tags: ['Ingeniería', 'Documentación BIM', 'Planos'],
  },
  {
    sector: 'Hotel en Ciudad de México',
    date: 'Octubre 2026',
    title: 'Mantenimiento mensual y cambio de actuadores',
    text: 'Rutina preventiva completa en caldera con pruebas de seguridad en presencia del operador y reemplazo de dos actuadores Honeywell de las válvulas de gas, con verificación de fugas.',
    tags: ['Preventivo mensual', 'Refacciones', 'Pruebas de seguridad'],
  },
  {
    sector: 'Industria del corrugado',
    date: 'Diciembre 2025',
    title: 'Reemplazo de válvula check y de compuerta de 8″',
    text: 'Retiro de válvulas dañadas, limpieza de bridas e instalación de las nuevas. Se retiró el aislamiento térmico con cuidado y se dejó como se encontró.',
    tags: ['Refacciones', 'Instalación'],
  },
  {
    sector: 'Club deportivo en CDMX',
    date: 'Noviembre 2022',
    title: 'Mantenimiento preventivo mayor a caldera',
    text: 'Refractario, boquilla, tubos flux y lavado a presión del lado agua: más de 4 botes de cascarilla de calcio retirados. Pruebas de seguridad al arranque y cotización inmediata de la reparación pendiente.',
    tags: ['Mantenimiento mayor', 'Pruebas de seguridad'],
  },
  {
    sector: 'Centro sociocultural y deportivo',
    date: 'Octubre 2026',
    title: 'Mantenimiento a 3 controles de nivel',
    text: 'Limpieza, calibración, empaques nuevos y pintura de tres controles McDonnell & Miller 21; dos quedaron operando y uno en stock para cambios de emergencia.',
    tags: ['Controles de nivel', 'Stock de respaldo'],
  },
];

export const STEPS = [
  {
    icon: ChatRounded,
    title: 'Cuéntanos tu caso',
    text: 'Escríbenos por WhatsApp: equipo, ubicación y qué necesitas.',
  },
  {
    icon: FactCheckRounded,
    title: 'Diagnóstico y cotización',
    text: 'Evaluamos el estado del equipo y te entregamos una cotización clara, incluida la reparación mayor si hace falta.',
  },
  {
    icon: EngineeringRounded,
    title: 'Servicio y pruebas',
    text: 'Intervenimos con el equipo fuera de operación y sin presión, y validamos con pruebas de seguridad.',
  },
  {
    icon: AssignmentTurnedInRounded,
    title: 'Reporte, entrega y seguimiento',
    text: 'Recibes el reporte fotográfico y las refacciones dañadas. Si detectamos una reparación pendiente, te entregamos su cotización y damos seguimiento.',
  },
];

/** Sectores que atiende (carta de presentación). */
export const SECTORS = [
  'Industria manufacturera',
  'Hospitales',
  'Hoteles',
  'Centros deportivos',
  'Universidades',
  'Industria alimenticia',
  'Industria química',
  'Industria farmacéutica',
  'Centros comerciales',
  'Dependencias gubernamentales',
];

/**
 * Clientes destacados (carta de presentación). Logotipos en client/public/img/clientes/.
 * Los archivos con fondo blanco se recortaron a su contenido para que no aparezcan
 * desplazados dentro de la tarjeta; las medidas son las del archivo ya recortado.
 * Los clientes "en desarrollo" de la carta son prospectos y NO se publican.
 */
export const CLIENTS = [
  { name: 'Sheraton México City María Isabel', logo: '/img/clientes/sheraton.png', width: 210, height: 210 },
  { name: 'Star Products', logo: '/img/clientes/star-products.png', width: 255, height: 148 },
  { name: 'CENSODEP, club deportivo', logo: '/img/clientes/censodep.png', width: 168, height: 184 },
  { name: 'La Imperial', logo: '/img/clientes/la-imperial.png', width: 241, height: 162 },
  { name: 'Dot, Dulces o Travesuras', logo: '/img/clientes/dot-dulces.png', width: 240, height: 176 },
  { name: 'Chile-Pepe', logo: '/img/clientes/chile-pepe.png', width: 188, height: 137 },
  { name: 'El Colegio de México', logo: '/img/clientes/colegio-de-mexico.png', width: 336, height: 112 },
];

/** Marcas con las que tiene experiencia y para las que suministra componentes (carta de presentación). */
export const BRANDS = [
  'Cleaver-Brooks',
  'Clayton',
  'McDonnell & Miller',
  'Honeywell',
  'Vayremex',
  'Powermaster',
  'Spirax Sarco',
  'Bosch',
  'Walworth',
  'Mastercal',
];

/** Componentes que aparecen en los reportes de servicio (carta de presentación + reportes). */
export const PARTS = [
  'Actuadores para válvulas de gas Honeywell',
  'Controles de nivel McDonnell & Miller 21',
  'Válvulas check y de compuerta de 8″',
  'Electrodos de ignición y mirillas',
  'Empaques de neopreno y juntas de brida',
  'Grifos de prueba y cristales',
  'Refractario y material aislante',
  'Tubos flux y espejos',
  'Componentes para tableros de control',
  'Instrumentación y controles de presión',
];
