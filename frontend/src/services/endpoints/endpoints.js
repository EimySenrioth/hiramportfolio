const PORTFOLIO_API_BASE =
  import.meta.env.VITE_PORTFOLIO_API_URL || 'http://localhost:3001/api/v1';

const API_GATEWAY_BASE =
  import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:3000/api/v1';

export const ENDPOINTS = {
  PORTFOLIO: {
    BASE: PORTFOLIO_API_BASE,
    INICIO: `${PORTFOLIO_API_BASE}/portfolio/inicio`,
    CV_ACTIVE: `${PORTFOLIO_API_BASE}/portfolio/cv/active`,
    CV_DOWNLOAD: `${PORTFOLIO_API_BASE}/portfolio/cv/active/download`,
    PROJECTS: `${PORTFOLIO_API_BASE}/portfolio/projects`,
    PROJECT_BY_ID: (idOrSlug) =>
      `${PORTFOLIO_API_BASE}/portfolio/projects/${encodeURIComponent(idOrSlug)}`,
    PROJECT_TECH_DETAIL: (idOrSlug, techSlug) =>
      `${PORTFOLIO_API_BASE}/portfolio/projects/${encodeURIComponent(idOrSlug)}/technologies/${encodeURIComponent(techSlug)}`,
    PROJECT_PDF_MASTER: (idOrSlug) =>
      `${PORTFOLIO_API_BASE}/portfolio/projects/${encodeURIComponent(idOrSlug)}/pdf-master`,
    TESTING: `${PORTFOLIO_API_BASE}/portfolio/testing`,
  },
  CONTACT: {
    BASE: API_GATEWAY_BASE,
    MESSAGES: `${API_GATEWAY_BASE}/contact/messages`,
  },
};
