import { aboutMock } from '@mocks/about.mock.js';
import { contactMock } from '@mocks/contact.mock.js';
import { contentBlocksMock } from '@mocks/content.mock.js';
import { cvMock, cvVersionsMock } from '@mocks/cv.mock.js';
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

export async function getHomeEditorialContent() {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/content?module=INICIO`);
    if (!res.ok) throw new Error('Error al consultar bloques editoriales de Inicio');
    return res.json();
  }

  const published = contentBlocksMock.filter(
    (item) => item.module === 'INICIO' && item.status === 'PUBLISHED'
  );
  const headerBlock = published.find((item) => item.section_key === 'MY_BIO_1') || null;
  const bioRows = published.filter((item) => item.section_key.startsWith('MY_BIO_ROW_'));

  return { headerBlock, bioRows };
}

/**
 * MOD-003 (RF-003): Resuelve únicamente la versión activa usando `active_version_id` o `is_active: true`.
 */
export async function getActiveCv() {
  if (!USE_MOCKS) {
    const res = await fetch(`${API_BASE}/cv/active`);
    if (!res.ok) throw new Error('Error al obtener el CV activo');
    return res.json();
  }

  const activeVersion =
    cvVersionsMock.find((ver) => ver.version_id === cvMock.active_version_id && ver.is_active) ||
    cvVersionsMock.find((ver) => ver.is_active) ||
    null;

  if (!activeVersion) return cvMock;

  return {
    cv_id: cvMock.cv_id,
    active_version_id: activeVersion.version_id,
    file_name: activeVersion.file_name,
    file_url: activeVersion.file_url,
    file_format: activeVersion.file_format,
    file_size: activeVersion.file_size,
    version: activeVersion.version_number,
    change_description: activeVersion.change_description,
    is_active: true,
    created_at: activeVersion.created_at,
  };
}

export async function registerCvDownload(cvId, source = 'home_panel') {
  if (!USE_MOCKS) {
    await fetch(`${API_BASE}/cv/downloads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cv_id: cvId, source }),
    });
    return;
  }

  return {
    download_id: `dl-${Date.now()}`,
    cv_id: cvId,
    download_date: new Date().toISOString(),
    source,
    status: 'COMPLETED',
  };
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
