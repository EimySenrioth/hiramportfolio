# CVPage — Full Stack Portfolio Platform

Portafolio web interactivo diseñado con una arquitectura de **microservicios desacoplados**, **CQRS lógico**, **Event-Driven Architecture** y **Docker Compose**, pensado para escalar desde un despliegue compacto en V1 hacia una arquitectura distribuida en V2.

> **Demo en vivo**: *(Próximamente — despliegue en Railway)*

---

## Arquitectura (V1 — Enriquecida)

```mermaid
flowchart TD
    U["Usuario / Reclutador"] --> FE["Frontend (React + Vite)"]
    FE --> GW["API Gateway (NestJS) — Planificado"]
    GW --> S1["Servicio 1: Portfolio Service (NestJS + TypeScript)"]
    GW --> S2["Servicio 2: Contact Service (NestJS) — Planificado"]
    GW --> S3["Servicio 3: Administration Service (NestJS) — Planificado"]

    S1 --> R["Redis (Caché de Lectura + BullMQ Broker)"]
    S1 --> PG["PostgreSQL (Esquema aislado: portfolio)"]
    S1 --> ST["Storage (Local en Dev / Cloudflare R2 URLs firmadas en Prod)"]
```

### Patrones y Tecnologías
- **Frontend**: React 19 + Vite + CSS Modules + Design Tokens.
- **Backend**: NestJS + TypeScript (`@nestjs/cqrs`, `class-validator`, `Prisma ORM`).
- **Base de datos**: PostgreSQL 16 (instancia compartida en V1 con esquemas aislados por microservicio: `portfolio`, `contact`, `admin`).
- **Caché y Mensajería**: Redis 7 + BullMQ para caché de lectura CQRS y publicación de eventos de dominio (`portfolio.inicio.updated`, `portfolio.cv.downloaded`).
- **Almacenamiento de archivos (CV / Imágenes)**: Patrón `StorageProvider` (`STORAGE_DRIVER=local` en desarrollo, `STORAGE_DRIVER=r2` con **Cloudflare R2** y URLs firmadas en producción).
- **Infraestructura**: Docker Compose en la raíz con límites de memoria (`mem_limit`) y healthchecks.

---

## Estructura del Repositorio

```text
cvpage/
├── docker-compose.yml              # PostgreSQL, Redis, portfolio-service y frontend
├── .env.example                    # Plantilla de variables de entorno (sin secretos)
├── frontend/                       # Aplicación React + Vite
└── backend/
    └── portfolio-service/          # Servicio 1: Inicio (SMinicio-000), CV (MOD-003), Proyectos y Trayectoria
        ├── prisma/                 # schema.prisma, migraciones y seed genérico
        ├── endpoints/              # Catálogo de endpoints y colección .http
        └── src/
            ├── common/             # Prisma, Redis, Events (BullMQ), Storage (Local/R2), Health
            └── modules/            # inicio, cv (CQRS + Event-Driven)
```

---

## Cómo Ejecutar en Local

### Requisitos
- Node.js 20+
- Docker Desktop encendido

### Pasos
1. **Clonar el repositorio y copiar variables de entorno**:
   ```bash
   cp .env.example .env
   cp backend/portfolio-service/.env.example backend/portfolio-service/.env
   ```
2. **Levantar PostgreSQL y Redis**:
   ```bash
   docker compose up -d postgres redis
   ```
3. **Instalar dependencias, ejecutar migraciones y seed en `portfolio-service`**:
   ```bash
   cd backend/portfolio-service
   npm install
   npx prisma migrate dev
   npx prisma db seed
   npm run start:dev
   ```
4. **Levantar el Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## Endpoints Principales (`portfolio-service`)

| Método | Ruta | Descripción |
| :---: | :--- | :--- |
| `GET` | `/health` | Estado del servicio, PostgreSQL y Redis |
| `GET` | `/api/v1/portfolio/inicio` | Información profesional de Inicio (Redis -> PostgreSQL) |
| `PUT` | `/api/v1/portfolio/inicio` | Actualiza Inicio, invalida caché y publica evento en BullMQ |
| `GET` | `/api/v1/portfolio/cv/active` | Metadatos de la versión activa del CV |
| `POST` | `/api/v1/portfolio/cv/active/download` | Registra descarga, emite evento y retorna URL de descarga |
