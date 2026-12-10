/**
 * Tokens de delineado dorado/champán estilo HUD (referencia Utterance of Marvels)
 * compatibles con recortes poligonales en las puntas (clip-path).
 */
export const outlineTokens = {
  goldHud: {
    width: '1.5px',
    bottomWidth: '2px',
    gradient:
      'linear-gradient(180deg, rgba(214, 194, 134, 0.58) 0%, rgba(168, 152, 106, 0.34) 55%, rgba(238, 237, 183, 0.92) 100%)',
    bottomHighlight:
      'linear-gradient(90deg, rgba(196, 176, 120, 0.55) 0%, #eeedb7 50%, rgba(196, 176, 120, 0.55) 100%)',
    glow: 'drop-shadow(0 0 6px rgba(238, 237, 183, 0.24))',
  },
  doubleWhiteGlass: {
    surface: 'rgba(6, 8, 14, 0.64)',
    surfaceHover: 'rgba(16, 20, 32, 0.8)',
    outerBorder: '1px solid rgba(255, 255, 255, 0.88)',
    innerBorder: '1px solid rgba(255, 255, 255, 0.42)',
    gap: '3px',
    radius: '4px',
  },
  blackPill: {
    surface: '#141416',
    outerBorder: '2px solid #000000',
    innerBorder: '1px solid rgba(255, 255, 255, 0.08)',
    shadow: '0 8px 22px rgba(0, 0, 0, 0.58)',
  },
};
