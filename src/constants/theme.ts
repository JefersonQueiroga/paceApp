/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

/**
 * Tokens do design system do Pace (docs/prototipo/.../DESIGN.md).
 * Fonte canônica de cores, tipografia e raios — nunca use valores soltos nas telas.
 */
export const Palette = {
  primary: '#FF5A1F',
  primaryDark: '#AE3200',
  onPrimary: '#FFFFFF',
  primaryContainer: '#FFDBD0',
  background: '#FBF9F9',
  surface: '#FFFFFF',
  surfaceVariant: '#F7F7F5',
  title: '#1A1A1A',
  textSecondary: '#777777',
  outline: '#EEEEEE',
  error: '#BA1A1A',
  nivel: {
    iniciante: '#16A34A',
    intermediario: '#FF5A1F',
    avancado: '#B91C1C',
  },
} as const;

export const Radius = {
  sm: 4,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

/** Quicksand para títulos, Be Vietnam Pro para corpo/dados — carregadas no _layout raiz. */
export const FontFamily = {
  heading: 'Quicksand_700Bold',
  headingSemi: 'Quicksand_600SemiBold',
  body: 'BeVietnamPro_400Regular',
  bodyMedium: 'BeVietnamPro_500Medium',
  label: 'BeVietnamPro_600SemiBold',
} as const;
