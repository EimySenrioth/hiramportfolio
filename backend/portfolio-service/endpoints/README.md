# Directorio de Endpoints — Portfolio Service (Servicio 1)

Base URL local: `http://localhost:3001/api/v1` (excepto `/health`).

## Endpoints Disponibles

| Módulo | Método | Ruta | Descripción | Códigos HTTP |
| :--- | :---: | :--- | :--- | :--- |
| Health | `GET` | `/health` | Estado del servicio, PostgreSQL y Redis | `200`, `503` |
| Inicio (`SMinicio-000`) | `GET` | `/api/v1/portfolio/inicio` | Obtiene la información básica del perfil (Redis -> PostgreSQL) | `200`, `404`, `500` |
| Inicio (`SMinicio-000`) | `PUT` | `/api/v1/portfolio/inicio` | Crea o actualiza el perfil de inicio, invalida caché y publica evento | `200`, `400`, `500` |

## Archivos en este directorio

- `endpoints.ts`: Constantes de rutas y tipos (`InicioProfileResponse`, `UpsertInicioPayload`) listos para integrar con el frontend o API Gateway.
- `inicio.http`: Colección ejecutable con ejemplos de peticiones y payloads.
