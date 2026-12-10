/**
 * Escala tipográfica basada en Lagu Sans (local) y JetBrains Mono (auxiliar técnica).
 */
export const typography = {
  families: {
    sans: '"Lagu Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, monospace',
  },
  weights: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  sizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.375rem',
    sectionTitle: 'clamp(1.5rem, 2.4vw, 2.15rem)',
    bannerTitle: 'clamp(1.35rem, 2.2vw, 1.95rem)',
  },
};
