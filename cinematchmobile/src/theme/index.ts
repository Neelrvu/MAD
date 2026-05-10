import { MD3DarkTheme, configureFonts } from 'react-native-paper';

export const COLORS = {
  primary: '#FFD700', // Gold
  secondary: '#E50914', // Netflix Red
  background: '#0F0F0F', // Deep Charcoal
  surface: '#1E1E1E', // Lighter Charcoal
  text: '#FFFFFF',
  textMuted: '#A0A0A0',
  accent: '#FFD700',
  error: '#FF5252',
  success: '#4CAF50',
  card: '#1A1A1A',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const TYPOGRAPHY = {
  h1: { fontSize: 28, fontWeight: 'bold' as const, color: COLORS.text },
  h2: { fontSize: 22, fontWeight: 'bold' as const, color: COLORS.text },
  h3: { fontSize: 18, fontWeight: '600' as const, color: COLORS.text },
  body: { fontSize: 16, color: COLORS.text },
  caption: { fontSize: 12, color: COLORS.textMuted },
};

export const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    background: COLORS.background,
    surface: COLORS.surface,
    error: COLORS.error,
    onPrimary: '#000000',
    onSecondary: '#FFFFFF',
    onSurface: '#FFFFFF',
    onBackground: '#FFFFFF',
    outline: COLORS.textMuted,
  },
};
