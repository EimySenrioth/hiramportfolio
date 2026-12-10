import { ENDPOINTS } from './endpoints/endpoints.js';
import { aboutMock } from '@mocks/about.mock.js';
import { contactMock } from '@mocks/contact.mock.js';
import { projectsMock } from '@mocks/projects.mock.js';
import { technologiesMock } from '@mocks/technologies.mock.js';
import { trajectoryMock } from '@mocks/trajectory.mock.js';

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== 'false';
const API_BASE = import.meta.env.VITE_API_GATEWAY_URL || '/api/v1';

const techMap = new Map(technologiesMock.map((tech) => [tech.technology_id, tech]));

function formatProjectDate(isoDate) {
  if (!isoDate) return '2026';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '2026';
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'short' });
}

/**
 * Hidrata cada proyecto con sus objetos Technology completos y sanea `repository_url`
 * garantizando el cumplimiento estricto de RF-001 en repositorios privados.
 */
function normalizeProject(project) {
  const isPrivate = Boolean(project.is_private) || !project.repository_url;
  const repoUrl = isPrivate ? null : project.repository_url;
  const technologies = (project.technology_ids || [])
    .map((id) => techMap.get(id))
    .filter(Boolean);

  const summaryBars = project.summary_bars || [
    { label: 'Categoría', value: project.category },
    { label: 'Estado', value: project.status },
  ];

  const managementItems = project.management_items || [
    { label: 'Arquitectura', value: project.features?.[0] ? 'Modular / V1' : 'Estándar' },
    { label: 'Visibilidad', value: isPrivate ? 'Repositorio Privado' : 'Código Público' },
  ];

  const defaultFiles = [
    { name: 'README.md', path: 'README.md' },
    { name: 'src/main.js', path: 'src/main.js' },
  ];

  const importantFiles = (project.important_files || defaultFiles).map((file) => ({
    ...file,
    url: repoUrl ? `${repoUrl}/blob/main/${file.path}` : null,
  }));

  return {
    ...project,
    title: project.title.trim(),
    display_date: formatProjectDate(project.updated_at || project.created_at),
    is_private: isPrivate,
    repository_url: repoUrl,
    technologies,
    summary_bars: summaryBars,
    management_items: managementItems,
    important_files: importantFiles,
  };
}

function mapInicioProfileToView(profile) {
  const headerBlock = {
    content_id: `inicio-header-${profile.id}`,
    module: 'INICIO',
    section_key: 'MY_BIO_1',
    title: profile.professionalProfile,
    subtitle: 'EimySenrioth',
    content: profile.cvSummary,
    portrait_url: '/avatar.png',
    secondary_photo_url: '/canalyt.jpg',
    status: 'PUBLISHED',
    updated_at: profile.updatedAt,
  };

  const bioRows = [
    {
      content_id: 'inicio-field-name',
      section_key: 'MY_BIO_ROW_1',
      title: 'Nombre',
      content: profile.fullName,
    },
    {
      content_id: 'inicio-field-profile',
      section_key: 'MY_BIO_ROW_2',
      title: 'Perfil Profesional',
      content: profile.professionalProfile,
    },
    ...(profile.age != null
      ? [
          {
            content_id: 'inicio-field-age',
            section_key: 'MY_BIO_ROW_3',
            title: 'Edad',
            content: `${profile.age} años`,
          },
        ]
      : []),
    {
      content_id: 'inicio-field-country',
      section_key: 'MY_BIO_ROW_4',
      title: 'País',
      content: profile.country,
    },
    {
      content_id: 'inicio-field-email',
      section_key: 'MY_BIO_ROW_5',
      title: 'Contacto · Email',
      content: profile.email,
      href: `mailto:${profile.email}`,
    },
    ...(profile.phone
      ? [
          {
            content_id: 'inicio-field-phone',
            section_key: 'MY_BIO_ROW_6',
            title: 'Contacto · Teléfono',
            content: profile.phone,
            href: `tel:${profile.phone.replace(/\s+/g, '')}`,
          },
        ]
      : []),
  ];

  return { headerBlock, bioRows };
}

export async function getHomeEditorialContent(signal) {
  const res = await fetch(ENDPOINTS.PORTFOLIO.INICIO, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al consultar Inicio`);
  }
  const profile = await res.json();
  return mapInicioProfileToView(profile);
}

/**
 * MOD-003 (RF-003): Consulta el CV activo desde portfolio-service (PostgreSQL + Redis).
 */
export async function getActiveCv(signal) {
  const res = await fetch(ENDPOINTS.PORTFOLIO.CV_ACTIVE, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al obtener el CV activo`);
  }
  const data = await res.json();
  return {
    cv_id: data.cvId,
    file_name: data.fileName,
    file_url: ENDPOINTS.PORTFOLIO.CV_DOWNLOAD,
    file_format: data.fileFormat,
    file_size: data.fileSize,
    version: data.version,
    is_active: data.isActive,
    created_at: data.createdAt,
  };
}

export async function registerCvDownload(_cvId, source = 'inicio_bio1') {
  const res = await fetch(ENDPOINTS.PORTFOLIO.CV_DOWNLOAD, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ source }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al registrar descarga de CV`);
  }
  return res.json();
}

export async function getProjects() {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/projects`);
    if (!res.ok) throw new Error('Error al consultar proyectos');
    const data = await res.json();
    return data.map(normalizeProject);
  }

  return projectsMock.map(normalizeProject);
}

export async function getTechnologies() {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/technologies`);
    if (!res.ok) throw new Error('Error al consultar tecnologías');
    return res.json();
  }

  return technologiesMock;
}

export async function getTrajectoryData() {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/trajectory`);
    if (!res.ok) throw new Error('Error al consultar trayectoria');
    return res.json();
  }

  return trajectoryMock;
}

export async function getContactContent() {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/contact/config`);
    if (!res.ok) throw new Error('Error al consultar configuración de contacto');
    return res.json();
  }

  return contactMock;
}

export async function submitContactMessage(payload) {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/contact/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Error al enviar el mensaje de contacto');
    return res.json();
  }

  return {
    message_id: `msg-${Date.now()}`,
    status: 'QUEUED',
    received_at: new Date().toISOString(),
    ...payload,
  };
}

export async function getAboutContent() {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/content?module=ACERCA`);
    if (!res.ok) throw new Error('Error al consultar sección Acerca de mí');
    return res.json();
  }

  return aboutMock;
}
