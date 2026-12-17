export const PORTFOLIO_SERVICE_BASE_URL =
  process.env.VITE_API_URL || 'http://localhost:3001/api/v1';

export const PORTFOLIO_ENDPOINTS = {
  health: {
    method: 'GET' as const,
    path: '/health',
    fullPath: 'http://localhost:3001/health',
  },
  inicio: {
    get: {
      method: 'GET' as const,
      path: '/portfolio/inicio',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/inicio`,
    },
    upsert: {
      method: 'PUT' as const,
      path: '/portfolio/inicio',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/inicio`,
    },
  },
  projects: {
    list: {
      method: 'GET' as const,
      path: '/portfolio/projects',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/projects`,
    },
    getById: {
      method: 'GET' as const,
      path: '/portfolio/projects/:id',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/projects/:id`,
    },
    getTechDetail: {
      method: 'GET' as const,
      path: '/portfolio/projects/:id/technologies/:slug',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/projects/:id/technologies/:slug`,
    },
    getPdfMaster: {
      method: 'GET' as const,
      path: '/portfolio/projects/:id/pdf-master',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/projects/:id/pdf-master`,
    },
    create: {
      method: 'POST' as const,
      path: '/portfolio/projects',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/projects`,
    },
    update: {
      method: 'PUT' as const,
      path: '/portfolio/projects/:id',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/projects/:id`,
    },
    delete: {
      method: 'DELETE' as const,
      path: '/portfolio/projects/:id',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/projects/:id`,
    },
  },
  testing: {
    list: {
      method: 'GET' as const,
      path: '/portfolio/testing',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/testing`,
    },
    create: {
      method: 'POST' as const,
      path: '/portfolio/testing',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/testing`,
    },
    update: {
      method: 'PUT' as const,
      path: '/portfolio/testing/:id',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/testing/:id`,
    },
    delete: {
      method: 'DELETE' as const,
      path: '/portfolio/testing/:id',
      fullPath: `${PORTFOLIO_SERVICE_BASE_URL}/portfolio/testing/:id`,
    },
  },
} as const;

export interface InicioProfileResponse {
  id: number;
  fullName: string;
  professionalProfile: string;
  age: number | null;
  country: string;
  email: string;
  phone: string | null;
  cvSummary: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpsertInicioPayload {
  fullName: string;
  professionalProfile: string;
  age?: number;
  country: string;
  email: string;
  phone?: string;
  cvSummary: string;
}
