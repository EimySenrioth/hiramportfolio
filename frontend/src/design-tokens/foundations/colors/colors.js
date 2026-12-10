/**
 * Paletas base extraídas de las referencias cromáticas (Imagen 1: Cyan/Glitch, Imagen 2: Furina)
 * y tokens semánticos del interfaz Terminal HUD.
 */
export const paletteCyanGlitch = {
  1: '#d8b9c4',
  2: '#35c7d4',
  3: '#777c8b',
  4: '#eac2cd',
  5: '#b0cdd4',
  6: '#ebc0cb',
  7: '#d4929f',
  8: '#d720d5',
  9: '#35386d',
  10: '#a93c89',
  11: '#04fad7',
  12: '#d49aad',
  13: '#406e85',
  14: '#25dbd5',
  15: '#1e1631',
  16: '#2fa4a9',
  17: '#eeedb7',
  18: '#d16a9e',
  19: '#92aaa9',
  20: '#15f1da',
  21: '#d6b6c3',
  22: '#ecc2ce',
  23: '#9b92a2',
  24: '#5fd690',
  25: '#bde4a3',
  26: '#6aee8a',
  27: '#e799af',
  28: '#e6b4c4',
  29: '#dfacb4',
  30: '#b3aca6',
  31: '#8c7494',
  32: '#53c2b6',
  33: '#4fafac',
  34: '#549695',
  35: '#d7bbc5',
  36: '#27cca5',
  37: '#b7c0b9',
  38: '#12f0bb',
};

export const paletteFurina = {
  1: '#081326',
  2: '#6292cc',
  3: '#585961',
  4: '#040822',
  5: '#333f4d',
  6: '#444a5e',
  7: '#132745',
  8: '#354c62',
  9: '#01010a',
  10: '#1c385f',
  11: '#192b3d',
  12: '#192d50',
  13: '#121432',
  14: '#385b80',
  15: '#060811',
  16: '#23384a',
  17: '#091333',
  18: '#191e3c',
  19: '#3d444e',
  20: '#122137',
  21: '#203448',
  22: '#62656f',
  23: '#233e4c',
  24: '#fbfdfe',
  25: '#121b36',
  26: '#a4b1c8',
  27: '#050b33',
  28: '#cdd5de',
  29: '#091d4c',
  30: '#0a1a33',
  31: '#081542',
  32: '#9295a7',
  33: '#132857',
  34: '#1d2945',
  35: '#132739',
  36: '#6d6c77',
  37: '#2d2c46',
  38: '#214367',
};

export const semanticColors = {
  bgAbyss: paletteFurina[9], // #01010a
  bgCanvas: paletteFurina[15], // #060811
  bgPrimary: paletteFurina[1], // #081326
  bgVioletDeep: paletteCyanGlitch[15], // #1e1631
  bgSurface: paletteFurina[20], // #122137
  bgElevated: paletteFurina[7], // #132745
  bgHighlight: paletteFurina[10], // #1c385f
  borderSubtle: paletteFurina[14], // #385b80
  textPrimary: paletteFurina[24], // #fbfdfe
  textSecondary: paletteFurina[28], // #cdd5de
  textMuted: paletteFurina[26], // #a4b1c8
  textInkDark: paletteFurina[1], // #081326
  accentCyan: paletteCyanGlitch[2], // #35c7d4
  accentNeon: paletteCyanGlitch[20], // #15f1da
  accentMintNeon: paletteCyanGlitch[11], // #04fad7
  accentBlue: paletteFurina[2], // #6292cc
  accentGlitch: paletteCyanGlitch[8], // #d720d5
  accentBerry: paletteCyanGlitch[18], // #d16a9e
  accentChampagne: paletteCyanGlitch[17], // #eeedb7
  accentRose: paletteCyanGlitch[4], // #eac2cd
  statusLive: paletteCyanGlitch[24], // #5fd690
  statusWip: paletteCyanGlitch[17], // #eeedb7
  statusPrivate: paletteCyanGlitch[4], // #eac2cd
};
