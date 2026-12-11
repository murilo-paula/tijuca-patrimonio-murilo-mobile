/**
 * Design tokens do ativosTijuca.
 * Fonte única de verdade para cores, espaçamento, raios e tipografia.
 */

export type ThemeMode = 'light' | 'dark';

export const brand = {
  navy: '#1A2B4C',
  teal: '#0FA3B1',
  orange: '#F29F05',
} as const;

export const fonts = {
  /** Montserrat — títulos e destaques */
  display: 'Montserrat_800ExtraBold',
  heading: 'Montserrat_700Bold',
  /** Inter — textos, formulários e elementos funcionais */
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  pill: 999,
} as const;

export type ThemeColors = {
  page: string;
  surface: string;
  surfaceRaised: string;
  surfaceMuted: string;
  border: string;
  text: string;
  textMuted: string;

  brand: string;
  brandSoft: string;
  onBrand: string;

  hero: string;
  heroText: string;
  heroMuted: string;
  heroLine: string;
  heroPill: string;

  success: string;
  successSoft: string;
  successText: string;

  warning: string;
  warningSoft: string;
  warningText: string;

  info: string;
  infoSoft: string;
  infoText: string;

  danger: string;
  dangerSoft: string;
  dangerText: string;

  overlay: string;
  tabActive: string;
  tabActiveText: string;
  disabled: string;
};

export const lightColors: ThemeColors = {
  page: '#FFFFFF',
  surface: '#F1F5F9',
  surfaceRaised: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  border: '#E2E8F0',
  text: '#1E293B',
  textMuted: '#64748B',

  brand: '#0FA3B1',
  brandSoft: 'rgba(15, 163, 177, 0.12)',
  onBrand: '#1A2B4C',

  hero: '#1A2B4C',
  heroText: '#FFFFFF',
  heroMuted: 'rgba(255, 255, 255, 0.74)',
  heroLine: 'rgba(255, 255, 255, 0.16)',
  heroPill: 'rgba(255, 255, 255, 0.10)',

  success: '#16A34A',
  successSoft: 'rgba(22, 163, 74, 0.14)',
  successText: '#15803D',

  warning: '#F29F05',
  warningSoft: 'rgba(242, 159, 5, 0.16)',
  warningText: '#8A5A00',

  info: '#0FA3B1',
  infoSoft: 'rgba(15, 163, 177, 0.14)',
  infoText: '#0B7C87',

  danger: '#DC2626',
  dangerSoft: 'rgba(220, 38, 38, 0.10)',
  dangerText: '#B91C1C',

  overlay: 'rgba(26, 43, 76, 0.55)',
  tabActive: 'rgba(15, 163, 177, 0.12)',
  tabActiveText: '#0B7C87',
  disabled: 'rgba(30, 41, 59, 0.45)',
};

export const darkColors: ThemeColors = {
  page: '#222327',
  surface: '#2D333B',
  surfaceRaised: '#2D333B',
  surfaceMuted: '#3A424D',
  border: '#4A535F',
  text: '#F2F4F6',
  textMuted: '#BBC3CC',

  brand: '#23B5C0',
  brandSoft: 'rgba(35, 181, 192, 0.16)',
  onBrand: '#1A2B4C',

  hero: '#1A2B4C',
  heroText: '#FFFFFF',
  heroMuted: 'rgba(255, 255, 255, 0.72)',
  heroLine: 'rgba(255, 255, 255, 0.14)',
  heroPill: 'rgba(255, 255, 255, 0.10)',

  success: '#4ADE80',
  successSoft: 'rgba(74, 222, 128, 0.14)',
  successText: '#86EFAC',

  warning: '#F29F05',
  warningSoft: 'rgba(242, 159, 5, 0.18)',
  warningText: '#FBD38D',

  info: '#23B5C0',
  infoSoft: 'rgba(35, 181, 192, 0.16)',
  infoText: '#7FE3EA',

  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.14)',
  dangerText: '#FCA5A5',

  overlay: 'rgba(10, 16, 32, 0.7)',
  tabActive: 'rgba(35, 181, 192, 0.16)',
  tabActiveText: '#23B5C0',
  disabled: 'rgba(242, 244, 246, 0.4)',
};

export const palettes: Record<ThemeMode, ThemeColors> = {
  light: lightColors,
  dark: darkColors,
};
