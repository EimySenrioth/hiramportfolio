/**
 * MOD-002: Trayectoria (Certificaciones, Proyectos destacados, Formación/Experiencia, IA, Testing y Gestión de software)
 */
export const trajectoryMock = {
  certificados: [
    {
      id: 'cert-001',
      date: 'Nov 2026',
      subtitle: 'Amazon Web Services',
      title: 'AWS Cloud Practitioner',
      icon_class: 'devicon-amazonwebservices-plain-wordmark colored',
      rarity: 'gold',
      action_url: 'https://aws.amazon.com/certification/',
      description:
        'Validación de fundamentos de arquitectura cloud, modelo de responsabilidad compartida, seguridad IAM y despliegue de servicios escalables.',
      technologies: ['AWS', 'IAM', 'EC2', 'S3', 'SES'],
      dropdown: {
        label: 'Temario y validación',
        items: [
          'Diseño de arquitecturas tolerantes a fallos y de bajo costo.',
          'Gestión de identidades, políticas IAM y almacenamiento seguro en S3.',
          'Monitoreo con CloudWatch y envío transaccional con Amazon SES.',
        ],
      },
    },
    {
      id: 'cert-002',
      date: 'Sep 2026',
      subtitle: 'NestJS Official',
      title: 'NestJS Architecture & Microservices',
      icon_class: 'devicon-nestjs-original colored',
      rarity: 'purple',
      action_url: 'https://courses.nestjs.com/',
      description:
        'Especialización en diseño modular con NestJS, inyección de dependencias, comunicación asíncrona y separación de dominios por microservicios.',
      technologies: ['NestJS', 'TypeScript', 'Redis', 'REST API'],
      dropdown: {
        label: 'Módulos cubiertos',
        items: [
          'Patrones de arquitectura limpia, Guards, Interceptors y Pipes.',
          'Colas de mensajes y workers desacoplados con Redis.',
          'Validación estricta de DTOs y manejo centralizado de excepciones.',
        ],
      },
    },
    {
      id: 'cert-003',
      date: 'Jun 2026',
      subtitle: 'PostgreSQL / Prisma',
      title: 'Database Design & Query Tuning',
      icon_class: 'devicon-postgresql-plain colored',
      rarity: 'cyan',
      action_url: 'https://www.postgresql.org/',
      description:
        'Modelado relacional avanzado, normalización, índices compuestos y optimización de consultas con PostgreSQL y Prisma ORM.',
      technologies: ['PostgreSQL', 'Prisma', 'SQL', 'Indexing'],
      dropdown: {
        label: 'Competencias clave',
        items: [
          'Análisis de planes de ejecución con EXPLAIN ANALYZE.',
          'Migraciones seguras sin downtime y relaciones complejas en Prisma.',
          'Estrategias de particionamiento y control de concurrencia.',
        ],
      },
    },
  ],
  proyectos: [
    {
      id: 'tprj-001',
      date: 'Dic 2026',
      subtitle: 'Arquitectura V1 · Producción',
      title: 'API Gateway & Microservices Suite',
      icon_class: 'devicon-docker-plain colored',
      rarity: 'gold',
      action_url: '#proyectos',
      description:
        'Suite distribuida que orquesta los módulos de proyectos, trayectoria, gestor de CV y contenido editorial detrás de un API Gateway unificado.',
      technologies: ['Docker', 'NestJS', 'PostgreSQL', 'Redis'],
      dropdown: {
        label: 'Entregables de arquitectura',
        items: [
          'Enrutamiento centralizado, rate limiting y verificación de salud.',
          'Contenedores aislados por servicio con redes internas privadas.',
          'Cumplimiento estricto de privacidad para repositorios privados (RF-001).',
        ],
      },
    },
    {
      id: 'tprj-002',
      date: 'Oct 2026',
      subtitle: 'Event-Driven · Redis + SES',
      title: 'Contact & Mail Worker',
      icon_class: 'devicon-redis-plain colored',
      rarity: 'purple',
      action_url: '#proyectos',
      description:
        'Worker asíncrono encargado de procesar solicitudes de contacto, aplicar reintentos exponenciales y despachar correos transaccionales.',
      technologies: ['Redis', 'Node.js', 'Amazon SES', 'Queues'],
      dropdown: {
        label: 'Flujo de procesamiento',
        items: [
          'Desacoplamiento total entre el formulario web y el envío SMTP/SES.',
          'Manejo de dead-letter queues y trazabilidad de entregas.',
          'Protección contra spam y límites por dirección IP.',
        ],
      },
    },
    {
      id: 'tprj-003',
      date: 'Ago 2026',
      subtitle: 'Frontend Modular · React',
      title: 'Terminal HUD Design System',
      icon_class: 'devicon-react-original colored',
      rarity: 'cyan',
      action_url: '#proyectos',
      description:
        'Sistema de diseño modular basado en tokens CSS y componentes accesibles con estética HUD de cristal oscuro y geometría poligonal.',
      technologies: ['React', 'Vite', 'CSS Modules', 'Design Tokens'],
      dropdown: {
        label: 'Componentes principales',
        items: [
          'Tokens semánticos en 3 capas (foundations, components y base).',
          'Navegación adaptable PC/móvil con PillNavBar reutilizable.',
          'Vistas inline sin modales invasivos para exploración rápida.',
        ],
      },
    },
  ],
  trayectoria: [
    {
      id: 'exp-001',
      date: '2025 – Actual',
      subtitle: 'Experiencia Profesional',
      title: 'Full-Stack JavaScript Developer',
      icon_class: 'devicon-javascript-plain colored',
      rarity: 'gold',
      action_url: '#inicio',
      description:
        'Desarrollo integral de aplicaciones web modernas, APIs RESTful y sistemas de diseño escalables enfocados en rendimiento y mantenibilidad.',
      technologies: ['JavaScript', 'React', 'Node.js', 'PostgreSQL'],
      dropdown: {
        label: 'Responsabilidades clave',
        items: [
          'Construcción de interfaces responsivas con arquitectura modular.',
          'Diseño e implementación de endpoints seguros y documentados.',
          'Optimización de tiempos de carga y experiencia de usuario.',
        ],
      },
    },
    {
      id: 'edu-001',
      date: '2022 – 2026',
      subtitle: 'Formación Académica',
      title: 'Ingeniería en Desarrollo de Software',
      icon_class: 'devicon-python-plain colored',
      rarity: 'cyan',
      action_url: '#inicio',
      description:
        'Formación universitaria orientada a ingeniería de requerimientos, estructuras de datos, bases de datos, arquitectura de software y pruebas.',
      technologies: ['Python', 'Java', 'SQL', 'Ingeniería de Software'],
      dropdown: {
        label: 'Áreas de enfoque',
        items: [
          'Modelado de sistemas distribuidos y patrones de diseño.',
          'Gestión de proyectos ágiles y aseguramiento de calidad.',
          'Fundamentos de algoritmos, redes y seguridad informática.',
        ],
      },
    },
    {
      id: 'ach-001',
      date: '2025',
      subtitle: 'Logro Técnico',
      title: 'Diseño de Arquitectura CQRS + Docker',
      icon_class: 'devicon-prisma-original',
      rarity: 'emerald',
      action_url: '#proyectos',
      description:
        'Separación de lectura y escritura en servicios críticos con despliegue reproducible mediante contenedores y migraciones automatizadas.',
      technologies: ['Prisma', 'Docker', 'CQRS', 'PostgreSQL'],
      dropdown: {
        label: 'Impacto obtenido',
        items: [
          'Reducción de acoplamiento entre consultas públicas y mutaciones.',
          'Entornos de desarrollo y producción 100% reproducibles.',
          'Mejor observabilidad y escalado independiente por carga.',
        ],
      },
    },
  ],
  ia: [
    {
      id: 'ia-001',
      date: 'Nov 2026',
      subtitle: 'Embeddings · Búsqueda Local',
      title: 'Recuperación Semántica Offline',
      icon_class: 'devicon-python-plain colored',
      rarity: 'purple',
      action_url: '#proyectos',
      description:
        'Pipeline de indexación vectorial y búsqueda semántica local para consultar documentación técnica sin depender de servicios externos.',
      technologies: ['Python', 'Embeddings', 'Vector Search', 'RAG'],
      dropdown: {
        label: 'Detalles del pipeline',
        items: [
          'Segmentación inteligente de documentos y generación de embeddings.',
          'Consultas por similitud coseno con baja latencia local.',
          'Evaluación de relevancia y filtrado por metadatos.',
        ],
      },
    },
    {
      id: 'ia-002',
      date: 'Oct 2026',
      subtitle: 'Agentes · Flujos Automatizados',
      title: 'Asistentes de Código & Skills',
      icon_class: 'devicon-javascript-plain colored',
      rarity: 'cyan',
      action_url: '#proyectos',
      description:
        'Diseño de habilidades y flujos asistidos por agentes para acelerar tareas repetitivas de auditoría, documentación y verificación de código.',
      technologies: ['JavaScript', 'MCP', 'Prompt Engineering', 'CLI'],
      dropdown: {
        label: 'Capacidades implementadas',
        items: [
          'Estandarización de reglas de proyecto y guías de arquitectura.',
          'Automatización de revisiones de lint, build y contratos.',
          'Integración segura con herramientas locales de desarrollo.',
        ],
      },
    },
    {
      id: 'ia-003',
      date: 'Jul 2026',
      subtitle: 'Analítica · Django + Python',
      title: 'Pipeline Analítico V2',
      icon_class: 'devicon-django-plain',
      rarity: 'gold',
      action_url: '#proyectos',
      description:
        'Servicio backend en Django para ingesta, limpieza y agregación de métricas operativas con generación de reportes estructurados.',
      technologies: ['Django', 'Python', 'Pandas', 'PostgreSQL'],
      dropdown: {
        label: 'Componentes analíticos',
        items: [
          'Normalización automática de datasets heterogéneos.',
          'Endpoints optimizados para tableros e indicadores clave.',
          'Exportación programada y validación de integridad de datos.',
        ],
      },
    },
  ],
  testing: [
    {
      id: 'tst-001',
      date: 'Nov 2026',
      subtitle: 'Unit & Integration',
      title: 'Pruebas de Servicios NestJS',
      icon_class: 'devicon-nestjs-original colored',
      rarity: 'emerald',
      action_url: '#proyectos',
      description:
        'Cobertura de pruebas unitarias y de integración para controladores, casos de uso y repositorios críticos en microservicios NestJS.',
      technologies: ['NestJS', 'Jest', 'Supertest', 'Mocking'],
      dropdown: {
        label: 'Estrategia de pruebas',
        items: [
          'Aislamiento de dependencias con mocks tipados.',
          'Verificación de códigos HTTP, DTOs y reglas de negocio.',
          'Ejecución automática previa a cada integración.',
        ],
      },
    },
    {
      id: 'tst-002',
      date: 'Sep 2026',
      subtitle: 'Calidad Frontend',
      title: 'Linting, Contratos y Validación UI',
      icon_class: 'devicon-react-original colored',
      rarity: 'cyan',
      action_url: '#proyectos',
      description:
        'Flujo de aseguramiento de calidad en React mediante ESLint estricto, contratos de datos mock y verificación visual responsiva.',
      technologies: ['React', 'ESLint', 'Vite', 'A11y'],
      dropdown: {
        label: 'Controles aplicados',
        items: [
          'Cero advertencias de hooks, imports o variables sin usar.',
          'Revisión de accesibilidad por teclado y contraste.',
          'Validación en resoluciones de escritorio, tablet y móvil.',
        ],
      },
    },
    {
      id: 'tst-003',
      date: 'Jul 2026',
      subtitle: 'Rendimiento · RNF-001',
      title: 'Pruebas de Carga & Latencia API',
      icon_class: 'devicon-redis-plain colored',
      rarity: 'purple',
      action_url: '#proyectos',
      description:
        'Evaluación de tiempos de respuesta bajo concurrencia y estrategia de caché con Redis para cumplir objetivos de latencia.',
      technologies: ['Redis', 'Load Testing', 'HTTP', 'Caching'],
      dropdown: {
        label: 'Métricas verificadas',
        items: [
          'Medición de percentiles p95 y p99 en endpoints públicos.',
          'Invalidación controlada de caché al actualizar registros.',
          'Prevención de cuellos de botella en consultas frecuentes.',
        ],
      },
    },
  ],
  gestion: [
    {
      id: 'ges-001',
      date: 'Dic 2026',
      subtitle: 'Arquitectura & Trazabilidad',
      title: 'Matriz de Requerimientos RF/RNF',
      icon_class: 'devicon-git-plain colored',
      rarity: 'gold',
      action_url: '#proyectos',
      description:
        'Documentación y trazabilidad completa entre requerimientos funcionales (RF), no funcionales (RNF) y módulos implementados.',
      technologies: ['Git', 'Arquitectura', 'Documentación', 'Scrum'],
      dropdown: {
        label: 'Alcance gestionado',
        items: [
          'Mapeo 1:1 de módulos MOD-001 a MOD-005.',
          'Control de versiones semántico y criterios de aceptación claros.',
          'Prevención de duplicidad de responsabilidades entre servicios.',
        ],
      },
    },
    {
      id: 'ges-002',
      date: 'Oct 2026',
      subtitle: 'DevOps · Contenedores',
      title: 'Orquestación VPS con Docker Compose',
      icon_class: 'devicon-docker-plain colored',
      rarity: 'cyan',
      action_url: '#proyectos',
      description:
        'Configuración de despliegue containerizado para entornos de desarrollo y producción con variables de entorno seguras y volúmenes persistentes.',
      technologies: ['Docker', 'Compose', 'Linux', 'Nginx'],
      dropdown: {
        label: 'Prácticas de despliegue',
        items: [
          'Aislamiento de red entre proxy inverso, API y base de datos.',
          'Políticas de reinicio automático y healthchecks.',
          'Gestión limpia de secretos fuera del repositorio.',
        ],
      },
    },
    {
      id: 'ges-003',
      date: 'Ago 2026',
      subtitle: 'Cloud & Almacenamiento',
      title: 'Gestión de URLs Firmadas en R2',
      icon_class: 'devicon-cloudflare-plain colored',
      rarity: 'purple',
      action_url: '#proyectos',
      description:
        'Diseño de entrega segura de documentos y versiones activas de CV mediante URLs firmadas temporales en Cloudflare R2.',
      technologies: ['Cloudflare R2', 'S3 API', 'Security', 'PDF'],
      dropdown: {
        label: 'Controles de acceso',
        items: [
          'Resolución dinámica de la versión activa del CV (RF-003).',
          'Expiración automática de enlaces de descarga.',
          'Sin exposición directa de buckets privados.',
        ],
      },
    },
  ],
};
