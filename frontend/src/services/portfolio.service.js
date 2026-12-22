import { API_GATEWAY_ORIGIN, ENDPOINTS } from './endpoints/endpoints.js';
import {
  PROJECT_SLUG_ICON_MAP,
  PROJECT_SLUG_SHORT_TITLE_MAP,
  TECH_SLUG_ICON_MAP,
  UPCOMING_PROJECTS,
} from '@components/proyectos/constants/projectDisplayConfig.js';
import { technologiesMock } from '@content/technologies.fallback.js';

const techMap = new Map(technologiesMock.map((tech) => [tech.technology_id, tech]));

function formatProjectDate(isoDate) {
  if (!isoDate) return '2026';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '2026';
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'short' });
}

/**
 * Hidrata cada proyecto con sus objetos Technology completos y sanea `repository_url`
 * cumplimiento de RF-001 en repositorios privados.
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
    portrait_url: '/avatar.webp',
    secondary_photo_url: '/canalyt.webp',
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

function mapActiveCvToView(data) {
  if (!data) return null;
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

/**
 * MOD-003 (RF-003): Consulta el CV activo desde API Gateway -> portfolio-service.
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
  return mapActiveCvToView(data);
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

const projectTechCache = new Map();
const projectTechInFlight = new Map();

function mapBackendProjectToView(project) {
  const isPrivate = Boolean(project.isPrivate);
  const repoUrl = isPrivate ? null : project.repositoryUrl || null;
  const rawPdfMaster = project.pdfMaster || null;
  const pdfMaster = rawPdfMaster
    ? {
        ...rawPdfMaster,
        url:
          rawPdfMaster.url && rawPdfMaster.url.startsWith('/')
            ? `${API_GATEWAY_ORIGIN}${rawPdfMaster.url}`
            : rawPdfMaster.url,
      }
    : null;

  const technologies = (project.technologies || []).map((t, index) => ({
    technology_id: t.slug || t.id,
    id: t.id,
    name: t.name,
    slug: t.slug,
    icon_class:
      project.slug === 'ollamachatbot' && t.slug === 'lenguaje-de-programacion'
        ? 'devicon-javascript-plain colored'
        : TECH_SLUG_ICON_MAP[t.slug] || null,
    sortOrder: t.sortOrder ?? index,
    isPrimary: t.isPrimary ?? index === 0,
  }));

  const importantFiles = (project.importantFiles || []).map((file) => ({
    id: file.id,
    name: file.name,
    url: file.resolvedUrl || file.fileUrl || null,
  }));

  return {
    project_id: project.id,
    id: project.id,
    slug: project.slug,
    icon_key: PROJECT_SLUG_ICON_MAP[project.slug] || 'layers',
    title: project.title,
    short_title: PROJECT_SLUG_SHORT_TITLE_MAP[project.slug] || project.title,
    display_date: project.date,
    category: project.category,
    architecture: project.architecture,
    is_private: isPrivate,
    repository_url: repoUrl,
    pdf_master: pdfMaster,
    technologies,
    summary_bars: [{ label: 'Categoría', value: project.category }],
    management_items: [
      { label: 'Arquitectura', value: project.architecture },
      {
        label: 'PDF Master',
        value: isPrivate
          ? 'Privado'
          : pdfMaster?.url
            ? 'Ver PDF Master'
            : 'No disponible',
        href: !isPrivate && pdfMaster?.url ? pdfMaster.url : null,
      },
    ],
    important_files: importantFiles,
  };
}

export async function getProjects(signal) {
  try {
    const res = await fetch(ENDPOINTS.PORTFOLIO.PROJECTS, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} al consultar proyectos`);
    const data = await res.json();
    return [...data.map(mapBackendProjectToView), ...UPCOMING_PROJECTS];
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    return [...projectsMock.map(normalizeProject), ...UPCOMING_PROJECTS];
  }
}

export async function getProjectTechDetail(projectIdOrSlug, techSlug) {
  const key = `${projectIdOrSlug}:${techSlug}`;

  if (projectTechCache.has(key)) {
    return projectTechCache.get(key);
  }
  if (projectTechInFlight.has(key)) {
    return projectTechInFlight.get(key);
  }

  const promise = fetch(
    ENDPOINTS.PORTFOLIO.PROJECT_TECH_DETAIL(projectIdOrSlug, techSlug),
    {
      method: 'GET',
      headers: { Accept: 'application/json' },
    },
  )
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} al consultar detalle de ${techSlug}`);
      }
      return res.json();
    })
    .then((data) => {
      projectTechCache.set(key, data);
      projectTechInFlight.delete(key);
      return data;
    })
    .catch((err) => {
      projectTechInFlight.delete(key);
      throw err;
    });

  projectTechInFlight.set(key, promise);
  return promise;
}

export function prefetchProjectTechnologies(project) {
  if (!project?.technologies?.length) return;
  const projectKey = project.id || project.slug || project.project_id;
  const secondaryTechs = project.technologies.filter((t) => !t.isPrimary);

  secondaryTechs.forEach((tech) => {
    const slug = tech.slug || tech.technology_id;
    if (!slug) return;
    getProjectTechDetail(projectKey, slug).catch(() => {});
  });
}

export async function getTechnologies() {
  return technologiesMock;
}

function mapTestingCaseToCard(item) {
  const isPrivate = Boolean(item.isPrivate) || !item.actionUrl;
  return {
    id: item.id,
    slug: item.slug,
    date: item.date,
    subtitle: item.testType,
    title: item.title,
    icon_key: item.iconKey,
    rarity: item.rarity || 'cyan',
    is_private: isPrivate,
    action_url: isPrivate ? null : item.actionUrl,
    description: item.description,
    technologies: Array.isArray(item.technologies) ? item.technologies : [],
    dropdown:
      Array.isArray(item.strategies) && item.strategies.length > 0
        ? {
            label: 'Estrategia de pruebas',
            items: item.strategies,
          }
        : null,
  };
}

export async function getTrajectoryData(signal) {
  let testingItems = [];
  try {
    const res = await fetch(ENDPOINTS.PORTFOLIO.TESTING, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    });
    if (res.ok) {
      const data = await res.json();
      testingItems = data.map(mapTestingCaseToCard);
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  const { trajectoryMock } = await import('@content/trajectory.content.js');
  return {
    ...trajectoryMock,
    testing: testingItems,
  };
}

/**
 * Carga inicial agregada en una sola petición HTTP al API Gateway
 * (Inicio, CV activo, Proyectos y Testing).
 */
export async function getPortfolioBootstrap(signal) {
  const res = await fetch(ENDPOINTS.PORTFOLIO.BOOTSTRAP, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al cargar el portafolio`);
  }

  const data = await res.json();

  const homeData = data.inicio
    ? mapInicioProfileToView(data.inicio)
    : { headerBlock: null, bioRows: [] };

  const activeCv = mapActiveCvToView(data.activeCv);

  let projects;
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    projects = [...data.projects.map(mapBackendProjectToView), ...UPCOMING_PROJECTS];
  } else {
    const { projectsMock } = await import('@content/projects.fallback.js');
    projects = [...projectsMock.map(normalizeProject), ...UPCOMING_PROJECTS];
  }

  const testingItems = Array.isArray(data.testing)
    ? data.testing.map(mapTestingCaseToCard)
    : [];

  return {
    homeData,
    activeCv,
    projects,
    trajectoryData: {
      testing: testingItems,
    },
  };
}

export async function getContactContent() {
  const { contactMock } = await import('@content/contact.content.js');
  return contactMock;
}

export async function submitContactMessage(payload) {
  const res = await fetch(ENDPOINTS.CONTACT.MESSAGES, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let serverMessage = '';
    try {
      const body = await res.json();
      if (Array.isArray(body?.message)) {
        serverMessage = body.message[0] || '';
      } else if (typeof body?.message === 'string') {
        serverMessage = body.message;
      }
    } catch {
      // Respuesta sin cuerpo JSON
    }
    const err = new Error(`HTTP ${res.status} al enviar el mensaje de contacto`);
    err.status = res.status;
    err.serverMessage = serverMessage;
    throw err;
  }
  return res.json();
}

export async function getAboutContent() {
  const { aboutMock } = await import('@content/about.content.js');
  return aboutMock;
}
