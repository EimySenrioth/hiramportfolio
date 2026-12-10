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
