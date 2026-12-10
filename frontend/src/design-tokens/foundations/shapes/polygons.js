/**
 * Tokens geométricos dedicados a polígonos HUD, cortes diagonales y adornos romboidales.
 */
export const polygons = {
  stageBottomCut: 'polygon(0% 0%, 100% 0%, 100% calc(100% - 42px), 0% 100%)',
  trayectoriaBand: 'polygon(0% 42px, 100% 0%, 100% calc(100% - 42px), 0% 100%)',
  portraitBanner: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
  cardChamfer:
    'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
  diamondIndicator: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
  infoBar: {
    width: 'clamp(290px, 43%, 355px)',
    height: '22px',
    radius: '999px',
    fontSize: '0.68rem',
  },
  /* Geometría escalonada con centro dividido en 2 + 2 triángulos (viewBox 280x392) */
  portraitFourFrames: {
    viewBox: '0 0 280 392',
    leftBox: { x: 18, y: 104, width: 66, height: 154 },
    leftGridBoxes: [
      { x: 18, y: 104, width: 20, height: 49 },
      { x: 41, y: 104, width: 20, height: 49 },
      { x: 64, y: 104, width: 20, height: 49 },
      { x: 18, y: 157, width: 20, height: 48 },
      { x: 41, y: 157, width: 20, height: 48 },
      { x: 64, y: 157, width: 20, height: 48 },
      { x: 18, y: 209, width: 20, height: 49 },
      { x: 41, y: 209, width: 20, height: 49 },
      { x: 64, y: 209, width: 20, height: 49 },
    ],
    centerBox: { x: 92, y: 12, width: 96, height: 300 },
    centerTopBox: { x: 92, y: 12, width: 96, height: 142 },
    centerBottomBox: { x: 92, y: 170, width: 96, height: 142 },
    rightTopBox: { x: 196, y: 28, width: 66, height: 150 },
    rightTopSquare: { x: 178, y: 54, width: 66, height: 66 },
    rightTopRect: { x: 196, y: 106, width: 66, height: 72 },
    bottomBackBox: { x: 152, y: 232, width: 68, height: 146 },
    topLeftTriangle: '18,94 84,94 84,34',
    bottomRightTriangle: '196,188 262,188 196,248',
    hexagons: [
      '46,338 56.4,344 56.4,356 46,362 35.6,356 35.6,344',
      '74,352 84.4,358 84.4,370 74,376 63.6,370 63.6,358',
      '236,361 247.3,367.5 247.3,380.5 236,387 224.7,380.5 224.7,367.5',
    ],
  },
  statRow: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
  triangleRight: 'polygon(0% 0%, 100% 50%, 0% 100%)',
};
