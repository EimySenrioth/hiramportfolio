const PORTFOLIO_API_BASE =
  import.meta.env.VITE_PORTFOLIO_API_URL || 'http://localhost:3001/api/v1';

export const ENDPOINTS = {
  PORTFOLIO: {
    BASE: PORTFOLIO_API_BASE,
    INICIO: `${PORTFOLIO_API_BASE}/portfolio/inicio`,
    CV_ACTIVE: `${PORTFOLIO_API_BASE}/portfolio/cv/active`,
    CV_DOWNLOAD: `${PORTFOLIO_API_BASE}/portfolio/cv/active/download`,
  },
};
