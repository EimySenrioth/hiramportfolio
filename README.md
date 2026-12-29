# CVPage — Full Stack Portfolio Platform (V1)

Portafolio profesional interactivo (**Terminal V1**) construido con una arquitectura de **microservicios desacoplados en NestJS**, **API Gateway público**, **CQRS lógico**, **Event-Driven Architecture (Redis + BullMQ)**, almacenamiento de objetos en **Cloudflare R2**, envío transaccional de correos con **Amazon SES v2** y despliegue continuo en **Railway**.

---

## Arquitectura (V1 Implementada)

```mermaid
flowchart TD
    U["Usuario / Reclutador"] --> FE["Frontend (React 19 + Vite / Nginx 1.27)"]
    FE -->|"HTTPS /api/v1"| GW["API Gateway (NestJS :3000)"]

    GW -->|"HTTP interno (Proxy + Bootstrap)"| PS["Portfolio Service (NestJS + CQRS :3001)"]
    GW -->|"Rate Limit + Cuota mensual + Cache"| R["Redis 7 (Cache + BullMQ Broker)"]
    GW -->|"Encola mensaje (BullMQ)"| R

    R -->|"Consume cola de contacto"| ES["Email Service (NestJS Worker :3002)"]
    ES -->|"Envio transaccional"| SES["AWS (Amazon SES v2)"]

    PS -->|"Lectura / Invalidacion Cache + Eventos"| R
    PS -->|"Prisma ORM (schema: portfolio)"| PG["PostgreSQL 16"]
    PS -->|"StorageProvider (Local / S3 SDK)"| R2["Cloudflare R2 (PDFs de CV y Proyectos)"]
```

---

## Servicios y Componentes

### 1. Frontend (`frontend/`)
Aplicación SPA en **React 19 + Vite 6**, estilizada con **CSS Modules** y un sistema propio de **Design Tokens** (colores, superficies, formas, layout y tipografías variables autoalojadas `JetBrains Mono` y `LaguSans`).
- **Carga optimizada**: Petición inicial unificada (`/api/v1/portfolio/bootstrap`), estados *Skeleton*, imágenes `.webp` y carga diferida (*lazy loading*) de secciones secundarias.
- **Secciones implementadas**:
  - **Inicio**: Presentación profesional (`ProfileBioHeader`, `ProfileBioStack`, `ProfilePortrait`) y descarga del CV activo.
  - **Acerca de mí**: Navegación por pestañas, listado de tarjetas, panel de detalle y *overlay* adaptable a móvil.
  - **Proyectos**: Cuadrícula interactiva de proyectos, filtrado por categoría/tecnología, vista de detalle, análisis profundo por tecnología (`detailPayload`), archivos relevantes y descarga de **PDF Maestro**.
  - **Trayectoria**: Carrusel *snap* accesible en móvil y cuadrícula de casos/suites de **Testing** (con niveles de rareza e iconografía dinámica).
  - **Contacto**: Formulario con validación conectado a la cola asíncrona de correos, tarjetas de canales directos (`ContactSocialCard`) y `Footer`.

### 2. API Gateway (`backend/api-gateway/` — Puerto `3000`)
Punto único de entrada público hacia el ecosistema backend:
- **Seguridad y Tráfico**: Configuración de CORS, *Rate Limiting* por IP real (`RealIpThrottlerGuard` con `@nestjs/throttler`) y control en Redis de la **cuota global mensual de descargas** (`DOWNLOAD_GLOBAL_MAX_PER_MONTH`).
- **Agregación y Caché HTTP/Redis**: Endpoint `GET /api/v1/portfolio/bootstrap` cacheado en Redis con cabeceras `Cache-Control: public, max-age=60, stale-while-revalidate=300`.
- **Productor de Mensajería**: Recibe `POST /api/v1/contact/messages`, valida y sanitiza el payload y publica el trabajo en **BullMQ** respondiendo `202 Accepted`.

### 3. Portfolio Service (`backend/portfolio-service/` — Puerto `3001`)
Microservicio de dominio con **NestJS**, **CQRS (`@nestjs/cqrs`)**, `class-validator` y **Prisma ORM**:
- **Módulos**: `inicio` (perfil *singleton*), `cv` (gestión del CV activo, historial de versiones y registro de descargas), `projects` (proyectos, catálogo de tecnologías N:M, archivos clave y PDF Maestro) y `trayectoria` (casos y suites de testing).
- **Caché y Eventos**: Caché de lectura en Redis (`REDIS_CACHE_TTL`) e invalidación/emisión de eventos de dominio en BullMQ.
- **Almacenamiento Híbrido (`StorageProvider`)**: Almacenamiento en disco local para desarrollo (`STORAGE_DRIVER=local`) e integración con **Cloudflare R2** mediante `@aws-sdk/client-s3` y URLs firmadas/públicas en producción (`STORAGE_DRIVER=r2`).

### 4. Email Service (`backend/email-service/` — Puerto `3002`)
Microservicio *worker* independiente:
- Suscrito a la cola de contacto en **Redis / BullMQ**.
- Sanitiza remitente, asunto y contenido, y envía los correos mediante **Amazon SES v2** (`@aws-sdk/client-sesv2`).

### 5. Pruebas E2E (`testint/`)
Suite de pruebas automatizadas con **Selenium WebDriver 4** (`contact-form.test.mjs`) para validar el flujo del formulario de contacto en modo normal, `--headless` y con envío real (`--include-real-submit`).

---

## Tecnologías e Infraestructura de Despliegue

| Tecnología | Propósito en el proyecto y despliegue |
| :--- | :--- |
| **Git & GitHub** | Control de versiones, flujo de ramas (`staging` → `main`) y disparador automático (*trigger*) de despliegues continuos. |
| **Railway** | Plataforma PaaS que construye cada servicio desde su `Dockerfile` (`railway.json`), administra entornos (`staging` / `production`), red privada interna (`*.railway.internal`), *healthchecks* y reinicios automáticos. |
| **Cloudflare (R2 & DNS/CDN)** | Almacenamiento de objetos compatible con S3 (**Cloudflare R2**) para PDFs de CV y proyectos servidos bajo dominio personalizado, además de gestión DNS/SSL. |
| **AWS (Amazon SES v2)** | Servicio de correo transaccional en la nube utilizado por `email-service` para entregar mensajes del formulario de contacto. |
| **Docker (Multi-stage builds)** | Empaquetado aislado de `frontend`, `api-gateway`, `portfolio-service` y `email-service` sobre imágenes Alpine Linux, separando compilación (*builder*) y ejecución (*runner*). |
| **Docker Compose** | Orquestación local de los 6 contenedores, red bridge `cvpage-net`, límites de memoria (`mem_limit`), volúmenes y *healthchecks*. |
| **Nginx (`nginx:1.27-alpine`)** | Servidor web en producción para el `frontend` con soporte SPA, compresión Gzip, políticas de caché de activos estáticos y puerto dinámico (`$PORT`). |
| **Node.js (`node:20-alpine`)** | Entorno de ejecución para compilar el frontend y ejecutar los microservicios NestJS en producción. |
| **Vite 6** | Empaquetador (*bundler*) del frontend para generar activos optimizados en `/dist` e inyectar variables de compilación (`VITE_API_GATEWAY_URL`). |
| **PostgreSQL (`postgres:16-alpine`)** | Base de datos relacional principal con aislamiento por esquema (`schema=portfolio`). |
| **Prisma ORM** | Modelado de datos, migraciones SQL y generación tipada del cliente para PostgreSQL. |
| **Redis (`redis:7-alpine`) & BullMQ** | Caché en memoria de baja latencia (`portfolio-service` y `bootstrap`), broker de colas asíncronas (`api-gateway` → `email-service`) y contador de cuota mensual de descargas. |

---

## Estructura del Repositorio

```text
cvpage/
├── docker-compose.yml              # Orquestación local: postgres, redis, backend (x3) y frontend
├── .env.example                    # Plantilla raíz de variables de entorno
├── frontend/                       # SPA en React 19 + Vite 6 + Nginx (Dockerfile + railway.json)
│   ├── nginx.conf.template         # Configuración Nginx (Gzip, caché y fallback SPA)
│   └── src/
│       ├── components/             # inicio, acerca, proyectos, trayectoria, contacto, common
│       ├── design-tokens/          # Tokens CSS (colors, layout, shapes, surfaces, typography)
│       ├── pages/                  # PortfolioPage
│       └── services/               # Cliente HTTP y endpoints hacia el API Gateway
├── backend/
│   ├── api-gateway/                # Punto de entrada público (:3000), Throttler, Proxy y BullMQ
│   ├── portfolio-service/          # Dominio del portafolio (:3001), CQRS, Prisma y Cloudflare R2
│   │   ├── prisma/                 # schema.prisma y migraciones SQL
│   │   └── src/modules/            # inicio, cv, projects, trayectoria
│   └── email-service/              # Worker BullMQ (:3002) con Amazon SES v2
└── testint/                        # Pruebas E2E del formulario de contacto con Selenium WebDriver
```

---

## Modelo de Datos (`PostgreSQL` — Esquema `portfolio`)

- **`inicio_profile`**: Registro *singleton* con la presentación profesional, resumen de CV y datos de contacto.
- **`cv` / `cv_versions` / `cv_downloads`**: Documento principal del CV, historial de versiones en almacenamiento y bitácora de descargas.
- **`projects` / `technologies` / `project_technologies` / `project_important_files`**: Proyectos del portafolio, catálogo normalizado de tecnologías, relación N:M con responsabilidad/propósito/`detail_payload` JSON, archivos destacados y PDF Maestro.
- **`testing_cases`**: Casos y suites de pruebas mostrados en la sección *Trayectoria → Testing*.

---

## Endpoints Públicos (`api-gateway`)

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/health` | Estado de salud del servicio y dependencias |
| `GET` | `/api/v1/portfolio/bootstrap` | Carga inicial agregada (Inicio + CV activo) con caché en Redis |
| `GET` | `/api/v1/portfolio/inicio` | Información profesional de la sección Inicio |
| `GET` | `/api/v1/portfolio/cv/active` | Metadatos de la versión activa del CV |
| `POST` | `/api/v1/portfolio/cv/active/download` | Registra una descarga del CV (sujeto a *rate limit* y cuota) |
| `GET` | `/api/v1/portfolio/cv/file/:fileName` | Descarga o redirige al archivo PDF del CV activo |
| `GET` | `/api/v1/portfolio/projects` | Listado de proyectos (filtrable por `technology` y `category`) |
| `GET` | `/api/v1/portfolio/projects/:id` | Detalle completo de un proyecto y sus archivos importantes |
| `GET` | `/api/v1/portfolio/projects/:id/technologies/:slug` | Detalle técnico específico de una tecnología dentro del proyecto |
| `GET` | `/api/v1/portfolio/projects/:id/pdf-master` | Descarga el PDF Maestro del proyecto (sujeto a *rate limit* y cuota) |
| `GET` | `/api/v1/portfolio/testing` | Listado de casos y suites de Testing para Trayectoria |
| `POST` | `/api/v1/contact/messages` | Valida y encola un mensaje de contacto para envío vía Amazon SES |

*(Nota: Las operaciones de escritura, carga de PDFs a Cloudflare R2 y actualización de registros residen internamente en `portfolio-service` y no se exponen públicamente a través del `api-gateway`.)*

---

## Cómo Ejecutar en Local

### Requisitos
- **Node.js 20+**
- **Docker Desktop** activo

### Opción A: Levantar todo el entorno con Docker Compose
1. Configurar los archivos `.env` a partir de las plantillas:
   ```bash
   cp .env.example .env
   cp backend/api-gateway/.env.example backend/api-gateway/.env
   cp backend/portfolio-service/.env.example backend/portfolio-service/.env
   cp backend/email-service/.env.example backend/email-service/.env
   cp frontend/.env.example frontend/.env
   ```
2. Construir e iniciar los contenedores:
   ```bash
   docker compose up -d --build
   ```
3. Aplicar las migraciones de Prisma en `portfolio-service` (sin sobrescribir datos existentes):
   ```bash
   cd backend/portfolio-service
   npx prisma migrate deploy
   ```

### Opción B: Infraestructura en Docker + Servicios en modo desarrollo
1. Levantar únicamente PostgreSQL y Redis:
   ```bash
   docker compose up -d postgres redis
   ```
2. Iniciar cada microservicio (`portfolio-service`, `email-service`, `api-gateway`) con `npm install && npm run start:dev` y el `frontend` con `npm install && npm run dev`.

### Ejecutar Pruebas E2E (Selenium)
```bash
cd testint
npm install
npm run test:headless
```
