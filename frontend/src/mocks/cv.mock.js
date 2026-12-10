/**
 * MOD-003: Gestor de CV (RF-003)
 * Incluye corrección arquitectónica V1:
 * - `active_version_id` en la entidad raíz CV
 * - `is_active` booleano en CVVersion para resolver sin ambigüedad el endpoint público.
 */
export const cvMock = {
  cv_id: 'cv-main-001',
  active_version_id: 'cv-ver-102',
  file_name: 'CV_Desarrollador_FullStack_V1.pdf',
  file_url: '/cv-demo.pdf',
  file_format: 'PDF',
  file_size: '248 KB',
  version: 'v1.2',
  created_at: '2026-12-01T10:00:00Z',
};

export const cvVersionsMock = [
  {
    version_id: 'cv-ver-100',
    cv_id: 'cv-main-001',
    version_number: 'v1.0',
    file_name: 'CV_Desarrollador_FullStack_v1.0.pdf',
    file_url: '/cv-demo.pdf',
    file_format: 'PDF',
    file_size: '215 KB',
    change_description: 'Versión inicial del currículum académico y proyectos base.',
    is_active: false,
    created_at: '2026-08-15T14:30:00Z',
  },
  {
    version_id: 'cv-ver-101',
    cv_id: 'cv-main-001',
    version_number: 'v1.1',
    file_name: 'CV_Desarrollador_FullStack_v1.1.pdf',
    file_url: '/cv-demo.pdf',
    file_format: 'PDF',
    file_size: '232 KB',
    change_description: 'Actualización de stack NestJS, Prisma y certificaciones.',
    is_active: false,
    created_at: '2026-10-20T09:15:00Z',
  },
  {
    version_id: 'cv-ver-102',
    cv_id: 'cv-main-001',
    version_number: 'v1.2',
    file_name: 'CV_Desarrollador_FullStack_V1.pdf',
    file_url: '/cv-demo.pdf',
    file_format: 'PDF',
    file_size: '248 KB',
    change_description: 'Arquitectura de microservicios V1, CQRS y despliegue cloud.',
    is_active: true,
    created_at: '2026-12-01T10:00:00Z',
  },
];
