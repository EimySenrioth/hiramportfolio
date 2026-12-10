/**
 * Generador ligero de esquemas SVG limpios para el preview mockup de cada proyecto
 * (cumple con ProjectImage sin reutilizar fotos personales de /public).
 */
function buildPreviewSvg(title, accentHex, category) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#060811"/>
        <stop offset="55%" stop-color="#122137"/>
        <stop offset="100%" stop-color="#1c385f"/>
      </linearGradient>
      <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="${accentHex}" stop-opacity="0.34"/>
      </linearGradient>
    </defs>
    <rect width="640" height="340" fill="url(#bg)"/>
    <rect width="640" height="340" fill="url(#glow)"/>
    <g stroke="${accentHex}" stroke-opacity="0.24" stroke-width="1">
      <line x1="36" y1="54" x2="604" y2="54"/>
      <rect x="36" y="76" width="180" height="210" rx="8" fill="#081326" fill-opacity="0.65"/>
      <rect x="234" y="76" width="370" height="118" rx="8" fill="#081326" fill-opacity="0.55"/>
      <rect x="234" y="210" width="176" height="76" rx="8" fill="#081326" fill-opacity="0.55"/>
      <rect x="428" y="210" width="176" height="76" rx="8" fill="#081326" fill-opacity="0.55"/>
    </g>
    <circle cx="52" cy="34" r="5" fill="${accentHex}"/>
    <text x="68" y="38" fill="#a4b1c8" font-family="monospace" font-size="13">${category.toUpperCase()} // PREVIEW MOCKUP</text>
    <text x="254" y="132" fill="#fbfdfe" font-family="sans-serif" font-weight="700" font-size="21">${title}</text>
    <text x="254" y="160" fill="${accentHex}" font-family="monospace" font-size="13">MOD-001 · Unified Data Model</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * MOD-001: Project + ProjectTechnology + ProjectImage (14 proyectos -> 2 páginas en matriz 5x2).
 * Cumple RF-001: si `is_private: true`, `repository_url` es `null` y no se expone enlace al repo.
 */
export const projectsMock = [
  {
    project_id: 'prj-001',
    title: 'API Gateway V1',
    short_title: 'Gateway V1',
    icon_key: 'shield',
    description:
      'Punto de entrada unificado en NestJS con autenticación JWT, Rate Limiting y enrutamiento hacia microservicios de Portafolio, Contacto y Administración.',
    features: [
      'Validación centralizada de tokens JWT para operaciones administrativas',
      'Control de tasa de peticiones (Rate Limiting) y protección de endpoints',
      'Enrutamiento desacoplado sobre red interna de contenedores',
    ],
    category: 'Profesional',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/cvpage-api-gateway',
    demo_url: 'https://demo.example.com/gateway-docs',
    technology_ids: ['tech-nestjs', 'tech-js', 'tech-redis', 'tech-docker'],
    images: [
      {
        image_id: 'img-001',
        project_id: 'prj-001',
        image_url: buildPreviewSvg('API Gateway V1', '#eeedb7', 'Profesional'),
        alt_text: 'Esquema arquitectónico de API Gateway V1 en NestJS',
      },
    ],
    created_at: '2026-11-20T12:00:00Z',
    updated_at: '2026-12-04T18:30:00Z',
  },
  {
    project_id: 'prj-002',
    title: 'Portfolio Service',
    short_title: 'Portfolio Core',
    icon_key: 'layers',
    description:
      'Microservicio encargado de gestionar proyectos, catálogo de tecnologías, trayectoria cronológica y control de versiones activas del CV en PDF.',
    features: [
      'Separación lógica de lecturas y escrituras con caché en Redis',
      'Resolución de versión activa de CV mediante active_version_id',
      'Esquema aislado en PostgreSQL gestionado con Prisma ORM',
    ],
    category: 'Profesional',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/portfolio-service',
    demo_url: null,
    technology_ids: ['tech-nestjs', 'tech-prisma', 'tech-postgres', 'tech-r2'],
    images: [
      {
        image_id: 'img-002',
        project_id: 'prj-002',
        image_url: buildPreviewSvg('Portfolio Service', '#eeedb7', 'Profesional'),
        alt_text: 'Vista esquemática del microservicio Portfolio Service',
      },
    ],
    created_at: '2026-11-18T09:00:00Z',
    updated_at: '2026-12-03T16:00:00Z',
  },
  {
    project_id: 'prj-003',
    title: 'Motor de Pagos ERP',
    short_title: 'Motor ERP',
    icon_key: 'lock',
    description:
      'Módulo interno empresarial de conciliación bancaria y dispersión automatizada de órdenes con trazabilidad completa por eventos.',
    features: [
      'Conciliación asíncrona tolerante a fallos mediante colas BullMQ',
      'Registro inmutable de auditoría financiera por transacción',
      'Código propietario bajo acuerdo de confidencialidad (RF-001)',
    ],
    category: 'Profesional',
    status: 'Producción',
    is_private: true,
    repository_url: null,
    demo_url: null,
    technology_ids: ['tech-nestjs', 'tech-postgres', 'tech-redis'],
    images: [
      {
        image_id: 'img-003',
        project_id: 'prj-003',
        image_url: buildPreviewSvg('Motor de Pagos ERP', '#eac2cd', 'Repositorio Privado'),
        alt_text: 'Panel esquemático de Motor de Pagos ERP privado',
      },
    ],
    created_at: '2026-09-10T11:00:00Z',
    updated_at: '2026-11-12T15:20:00Z',
  },
  {
    project_id: 'prj-004',
    title: 'Contact & Mail Worker',
    short_title: 'Mail Worker',
    icon_key: 'send',
    description:
      'Servicio de mensajería asíncrona que registra mensajes de contacto, publica eventos de dominio y despacha correos con Amazon SES.',
    features: [
      'Persistencia de mensajes y estados de entrega (EmailNotification)',
      'Worker consumidor de eventos desacoplado con reintentos exponenciales',
      'Integración directa con Amazon SES y plantillas transaccionales',
    ],
    category: 'Profesional',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/contact-mail-worker',
    demo_url: null,
    technology_ids: ['tech-nestjs', 'tech-redis', 'tech-ses', 'tech-prisma'],
    images: [
      {
        image_id: 'img-004',
        project_id: 'prj-004',
        image_url: buildPreviewSvg('Contact & Mail Worker', '#eeedb7', 'Profesional'),
        alt_text: 'Flujo de cola de correo con Redis y Amazon SES',
      },
    ],
    created_at: '2026-10-25T10:15:00Z',
    updated_at: '2026-12-01T19:45:00Z',
  },
  {
    project_id: 'prj-005',
    title: 'Terminal UI Frontend',
    short_title: 'Terminal UI',
    icon_key: 'terminal',
    description:
      'Interfaz React inspirada en sistemas HUD con tokens dedicados de polígonos, degradados atmosféricos y tipografía Lagu Sans.',
    features: [
      'Tokens de diseño modulares para colores, tipografía, degradados y polígonos',
      'Matriz interactiva 5x2 paginada y diálogos nativos accesibles',
      'Adaptador de servicios preparado para conmutar entre Mocks y API Gateway',
    ],
    category: 'Personal',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/cvpage-frontend',
    demo_url: 'https://portfolio.example.com',
    technology_ids: ['tech-react', 'tech-js', 'tech-css'],
    images: [
      {
        image_id: 'img-005',
        project_id: 'prj-005',
        image_url: buildPreviewSvg('Terminal UI Frontend', '#d16a9e', 'Personal'),
        alt_text: 'Interfaz Terminal UI en React',
      },
    ],
    created_at: '2026-12-05T12:00:00Z',
    updated_at: '2026-12-06T13:00:00Z',
  },
  {
    project_id: 'prj-006',
    title: 'Admin Analytics Suite',
    short_title: 'Admin Suite',
    icon_key: 'activity',
    description:
      'Panel administrativo para gestión de bloques editoriales estáticos, bitácora de actividad (ActivityLog) y métricas de descargas.',
    features: [
      'Edición acotada de bloques estáticos (ContentManagement) sin solapar entidades',
      'Auditoría de acciones administrativas por IP y marca temporal',
      'Consultas agregadas de visitas y descargas de CV',
    ],
    category: 'Profesional',
    status: 'En desarrollo',
    is_private: true,
    repository_url: null,
    demo_url: 'https://admin-staging.example.com',
    technology_ids: ['tech-nestjs', 'tech-postgres', 'tech-django'],
    images: [
      {
        image_id: 'img-006',
        project_id: 'prj-006',
        image_url: buildPreviewSvg('Admin Analytics Suite', '#eeedb7', 'Privado / Staging'),
        alt_text: 'Métricas del panel administrativo',
      },
    ],
    created_at: '2026-11-02T08:40:00Z',
    updated_at: '2026-12-02T17:10:00Z',
  },
  {
    project_id: 'prj-007',
    title: 'Gestor Cloud R2 Vault',
    short_title: 'R2 Vault',
    icon_key: 'cloud',
    description:
      'Servicio de almacenamiento seguro de documentos PDF y recursos multimedia mediante URLs firmadas sobre Cloudflare R2.',
    features: [
      'Generación de URLs pre-firmadas de corta duración para subida y descarga',
      'Validación de integridad y tamaño de archivos PDF (RNF-004)',
      'Registro estadístico de descargas por fuente (CVDownload)',
    ],
    category: 'Personal',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/r2-signed-vault',
    demo_url: null,
    technology_ids: ['tech-nestjs', 'tech-r2', 'tech-js'],
    images: [
      {
        image_id: 'img-007',
        project_id: 'prj-007',
        image_url: buildPreviewSvg('Gestor Cloud R2 Vault', '#d16a9e', 'Personal'),
        alt_text: 'Arquitectura de URLs firmadas en Cloudflare R2',
      },
    ],
    created_at: '2026-08-19T14:00:00Z',
    updated_at: '2026-10-14T11:30:00Z',
  },
  {
    project_id: 'prj-008',
    title: 'Simulador CQRS EventBus',
    short_title: 'CQRS Lab',
    icon_key: 'workflow',
    description:
      'Laboratorio académico para evaluar consistencia eventual entre base de escritura PostgreSQL y réplicas de lectura sincronizadas por eventos.',
    features: [
      'Separación estricta de Commands y Queries en aplicaciones modulares',
      'Proyección asíncrona de eventos de dominio hacia vistas de lectura',
      'Medición de latencia p95 en lecturas intensivas (RNF-001)',
    ],
    category: 'Académico',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/cqrs-eventbus-lab',
    demo_url: 'https://cqrs-lab.example.com',
    technology_ids: ['tech-nestjs', 'tech-postgres', 'tech-redis', 'tech-docker'],
    images: [
      {
        image_id: 'img-008',
        project_id: 'prj-008',
        image_url: buildPreviewSvg('Simulador CQRS EventBus', '#35c7d4', 'Académico'),
        alt_text: 'Diagrama interactivo de sincronización CQRS',
      },
    ],
    created_at: '2026-07-05T16:20:00Z',
    updated_at: '2026-09-28T13:00:00Z',
  },
  {
    project_id: 'prj-009',
    title: 'Analizador de Grafos AST',
    short_title: 'Grafo AST',
    icon_key: 'cpu',
    description:
      'Herramienta universitaria para inspeccionar dependencias entre módulos JavaScript y detectar acoplamiento cíclico antes del despliegue.',
    features: [
      'Análisis estático de imports ES Modules y generación de matriz de adyacencia',
      'Reporte visual de módulos con alto fan-out y código sin referenciar',
      'Exportación en JSON compatible con pipelines de integración continua',
    ],
    category: 'Académico',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/ast-module-graph',
    demo_url: null,
    technology_ids: ['tech-js', 'tech-react'],
    images: [
      {
        image_id: 'img-009',
        project_id: 'prj-009',
        image_url: buildPreviewSvg('Analizador de Grafos AST', '#35c7d4', 'Académico'),
        alt_text: 'Visualización de grafo de módulos AST',
      },
    ],
    created_at: '2026-05-12T10:00:00Z',
    updated_at: '2026-06-30T20:00:00Z',
  },
  {
    project_id: 'prj-010',
    title: 'Design Tokens Kit',
    short_title: 'Tokens Kit',
    icon_key: 'sparkles',
    description:
      'Sistema reutilizable de tokens CSS y JavaScript para geometrías clip-path poligonales, paletas duales y escalas tipográficas fluidas.',
    features: [
      'Sincronización 1:1 entre Custom Properties CSS y constantes JS',
      'Colección de cortes poligonales HUD parametrizables por pendiente',
      'Soporte de font-size-adjust para eliminar saltos visuales al cargar fuentes',
    ],
    category: 'Personal',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/polygon-design-tokens',
    demo_url: 'https://tokens.example.com',
    technology_ids: ['tech-js', 'tech-css', 'tech-react'],
    images: [
      {
        image_id: 'img-010',
        project_id: 'prj-010',
        image_url: buildPreviewSvg('Design Tokens Kit', '#d16a9e', 'Personal'),
        alt_text: 'Catálogo de tokens geométricos y cromáticos',
      },
    ],
    created_at: '2026-11-29T18:00:00Z',
    updated_at: '2026-12-05T11:00:00Z',
  },
  {
    project_id: 'prj-011',
    title: ' Telemetría Django API',
    short_title: 'Telemetría Py',
    icon_key: 'database',
    description:
      'Prototipo del microservicio de analítica en Django + Python proyectado para V2, encargado de consolidar series temporales de eventos.',
    features: [
      'Ingesta de eventos agregados por tipo y ventana diaria',
      'Endpoints analíticos desacoplados de la base transaccional principal',
      'Preparado para migración desde consultas SQL locales de V1 hacia V2',
    ],
    category: 'Académico',
    status: 'En desarrollo',
    is_private: false,
    repository_url: 'https://github.com/example/django-portfolio-analytics',
    demo_url: null,
    technology_ids: ['tech-django', 'tech-postgres', 'tech-docker'],
    images: [
      {
        image_id: 'img-011',
        project_id: 'prj-011',
        image_url: buildPreviewSvg('Telemetria Django API', '#35c7d4', 'Académico'),
        alt_text: 'Agregador analítico en Django y PostgreSQL',
      },
    ],
    created_at: '2026-10-03T09:30:00Z',
    updated_at: '2026-11-25T14:15:00Z',
  },
  {
    project_id: 'prj-012',
    title: 'Orquestador VPS Monitor',
    short_title: 'VPS Monitor',
    icon_key: 'server',
    description:
      'Utilidad interna para vigilar límites de memoria (mem_limit) en contenedores Node.js y PostgreSQL sobre instancias VPS de 2 a 4 GB RAM.',
    features: [
      'Alertas tempranas ante presión de memoria antes de eventos OOM',
      'Inspección ligera de salud por contenedor vía healthchecks',
      'Herramienta privada de infraestructura personal (RF-001)',
    ],
    category: 'Personal',
    status: 'Producción',
    is_private: true,
    repository_url: null,
    demo_url: null,
    technology_ids: ['tech-docker', 'tech-js', 'tech-redis'],
    images: [
      {
        image_id: 'img-012',
        project_id: 'prj-012',
        image_url: buildPreviewSvg('Orquestador VPS Monitor', '#eac2cd', 'Repositorio Privado'),
        alt_text: 'Monitor privado de contenedores y memoria VPS',
      },
    ],
    created_at: '2026-09-21T20:00:00Z',
    updated_at: '2026-11-30T10:00:00Z',
  },
  {
    project_id: 'prj-013',
    title: 'Indexador Académico PDF',
    short_title: 'Indexador PDF',
    icon_key: 'book',
    description:
      'Buscador semántico de apuntes y artículos técnicos con extracción estructurada de metadatos bibliográficos y filtrado instantáneo.',
    features: [
      'Extracción limpia de títulos, autores y palabras clave por documento',
      'Búsqueda reactiva en cliente con resaltado de coincidencias',
      'Interfaz enfocada en lectura sin distracciones',
    ],
    category: 'Académico',
    status: 'Producción',
    is_private: false,
    repository_url: 'https://github.com/example/academic-pdf-indexer',
    demo_url: 'https://indexer.example.com',
    technology_ids: ['tech-react', 'tech-js', 'tech-postgres'],
    images: [
      {
        image_id: 'img-013',
        project_id: 'prj-013',
        image_url: buildPreviewSvg('Indexador Academico PDF', '#35c7d4', 'Académico'),
        alt_text: 'Buscador académico de documentos PDF',
      },
    ],
    created_at: '2026-04-14T11:20:00Z',
    updated_at: '2026-07-19T16:45:00Z',
  },
  {
    project_id: 'prj-014',
    title: 'Portal Cliente B2B',
    short_title: 'Portal B2B',
    icon_key: 'globe',
    description:
      'Aplicación web corporativa para seguimiento de pedidos y descarga de comprobantes fiscales con control de acceso basado en roles.',
    features: [
      'Vistas segmentadas por perfil operativo y auditoría de descargas',
      'Consumo de API REST paginada con manejo resiliente de errores',
      'Repositorio corporativo privado bajo licencia de cliente (RF-001)',
    ],
    category: 'Profesional',
    status: 'Producción',
    is_private: true,
    repository_url: null,
    demo_url: 'https://b2b-preview.example.com',
    technology_ids: ['tech-react', 'tech-nestjs', 'tech-prisma', 'tech-postgres'],
    images: [
      {
        image_id: 'img-014',
        project_id: 'prj-014',
        image_url: buildPreviewSvg('Portal Cliente B2B', '#eac2cd', 'Repositorio Privado'),
        alt_text: 'Vista previa de Portal Cliente B2B',
      },
    ],
    created_at: '2026-06-08T09:00:00Z',
    updated_at: '2026-10-05T17:30:00Z',
  },
];
