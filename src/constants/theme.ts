/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';


export const Colors = {
  light: {
    // Main surfaces
    background: '#F7F3EA',
    backgroundElement: '#EAE2D3',
    backgroundSelected: '#DDD2C0',
    surface: '#FFFCF6',
    surfaceElevated: '#FFFFFF',

    // Text
    text: '#40372F',
    textSecondary: '#82776B',
    textMuted: '#A69A8D',

    // Brand colors
    primary: '#A66F50',
    primaryLight: '#EAD5C5',
    secondary: '#65765B',
    secondaryLight: '#E1E8DA',

    // Status colors
    success: '#65765B',
    successLight: '#E1E8DA',
    warning: '#B88949',
    warningLight: '#F3E7D2',
    error: '#B65F50',
    errorLight: '#F4DFDA',

    // Borders and accents
    border: '#E2D9CB',
    divider: '#EAE2D3',
    tint: '#A66F50',
  },
  dark: {
    // Main surfaces
    background: '#211F1B',
    backgroundElement: '#302C26',
    backgroundSelected: '#403930',
    surface: '#39332C',
    surfaceElevated: '#474037',

    // Text
    text: '#F0E9DC',
    textSecondary: '#B8AD9F',
    textMuted: '#8F8375',

    // Brand colors
    primary: '#C18A68',
    primaryLight: '#594234',
    secondary: '#91A184',
    secondaryLight: '#394536',

    // Status colors
    success: '#91A184',
    successLight: '#394536',
    warning: '#D2AA6D',
    warningLight: '#4C3F2C',
    error: '#D18170',
    errorLight: '#52332D',

    // Borders and accents
    border: '#4B433A',
    divider: '#403930',
    tint: '#C18A68',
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
