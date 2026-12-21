const API_GATEWAY_BASE = (
  import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:3000/api/v1'
).replace(/\/+$/, '');

export const API_GATEWAY_ORIGIN = API_GATEWAY_BASE.replace(/\/api\/v1$/, '');

export const ENDPOINTS = {
  PORTFOLIO: {
    BASE: API_GATEWAY_BASE,
    BOOTSTRAP: `${API_GATEWAY_BASE}/portfolio/bootstrap`,
    INICIO: `${API_GATEWAY_BASE}/portfolio/inicio`,
    CV_ACTIVE: `${API_GATEWAY_BASE}/portfolio/cv/active`,
    CV_DOWNLOAD: `${API_GATEWAY_BASE}/portfolio/cv/active/download`,
    PROJECTS: `${API_GATEWAY_BASE}/portfolio/projects`,
    PROJECT_BY_ID: (idOrSlug) =>
      `${API_GATEWAY_BASE}/portfolio/projects/${encodeURIComponent(idOrSlug)}`,
    PROJECT_TECH_DETAIL: (idOrSlug, techSlug) =>
      `${API_GATEWAY_BASE}/portfolio/projects/${encodeURIComponent(idOrSlug)}/technologies/${encodeURIComponent(techSlug)}`,
    PROJECT_PDF_MASTER: (idOrSlug) =>
      `${API_GATEWAY_BASE}/portfolio/projects/${encodeURIComponent(idOrSlug)}/pdf-master`,
    TESTING: `${API_GATEWAY_BASE}/portfolio/testing`,
  },
  CONTACT: {
    BASE: API_GATEWAY_BASE,
    MESSAGES: `${API_GATEWAY_BASE}/contact/messages`,
  },
};
