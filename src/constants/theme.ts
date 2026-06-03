/**
 * Design tokens extracted from hollygraf.com.ua (Weblium theme CSS).
 */
export const colors = {
  brand: '#E04141',
  brandDark: '#B53535',
  dark: '#212020',
  white: '#FFFFFF',
  lightAccent: '#EBEBEB',
  textMuted: '#848484',
  textLight: '#ABABAB',
  border: '#A6A6A6',
} as const;

export const typography = {
  /** Logo, headings, body — Ubuntu on the website */
  heading: 'Ubuntu_500Medium',
  headingRegular: 'Ubuntu_400Regular',
  body: 'Ubuntu_400Regular',
  bodyMedium: 'Ubuntu_500Medium',
  caption: 'Ubuntu_500Medium',
  /** CTA buttons — Roboto uppercase on the website */
  button: 'Roboto_500Medium',
  /** Quotes — Montserrat italic on the website */
  quote: 'Montserrat_400Regular_Italic',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radii = {
  sm: 5,
  md: 8,
  lg: 12,
} as const;

export const fontSizes = {
  caption: 16,
  body: 15,
  subheading: 22,
  heading: 26,
  headingLg: 30,
  logo: 32,
  button: 14,
} as const;

export const theme = { colors, typography, spacing, radii, fontSizes };

export type Theme = typeof theme;
