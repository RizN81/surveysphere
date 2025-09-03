import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationLightTheme,
} from '@react-navigation/native';
import {
  MD3Theme,
  MD3DarkTheme as PaperDarkTheme,
  MD3LightTheme as PaperLightTheme,
} from 'react-native-paper';

import { Colors } from '../types/types';

export const LightTheme: MD3Theme = {
  ...NavigationLightTheme,
  ...PaperLightTheme,
  colors: {
    ...NavigationLightTheme.colors,
    ...PaperLightTheme.colors,
    primary: '#6200ee',
    background: '#ffffff',
    surface: '#f5f5f5',
    onSurface: '#000000',
    onBackground: '#000000',
    onPrimary: '#000000',
  },
};

export const DarkTheme: MD3Theme = {
  ...NavigationDarkTheme,
  ...PaperDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    ...PaperDarkTheme.colors,
    primary: '#bb86fc',
    background: '#121212',
    surface: '#1e1e1e',
    onSurface: '#ffffff',
    onBackground: '#ffffff',
    onPrimary: '#ffffff',
  },
};

export const COLORS_LIGHT: Colors = {
  secondary: '#212427',
  primary: '#6200ee',
  Blue: '#2196F3',
  Light_Green: '#7BE495',
  Coral_Red: '#F96D6F',
  Yellow: '#FFC233',
  Purple: '#736D99',
  black: '#000000',
  white: '#ffffff',
  // Navigation Drawer
  drawerBackground: '#FEFBFF',
  drawerContainer: '#F7F2FA',

  // Drawer Items
  drawerItemActiveLabel: '#6750A4',
  drawerItemInactiveLabel: '#49454F',
  drawerItemActiveIcon: '#6750A4',
  drawerItemInactiveIcon: '#49454F',

  // Section and Dividers
  drawerSectionLine: '#CAC4D0',
  drawerSectionTitle: '#49454F',

  // User Info
  drawerUsername: '#1C1B1F',
  drawerEmail: '#49454F',

  // Backgrounds
  drawerActiveBackground: '#E8DEF8',
  drawerInactiveBackground: 'transparent',
};

export const COLORS_DARK: Colors = {
  primary: '#bb86fc',
  secondary: '#F5F5F5',
  Blue: '#64B5F6',
  Light_Green: '#81C784',
  Coral_Red: '#EF5350',
  Yellow: '#FFD54F',
  Purple: '#B39DDB',
  black: '#121212',
  white: '#6200ee',

  // Navigation Drawer
  drawerBackground: '#1C1B1F',
  drawerContainer: '#1D1B20',

  // Drawer Items
  drawerItemActiveLabel: '#E6E1E5',
  drawerItemInactiveLabel: '#CAC4D0',
  drawerItemActiveIcon: '#E6E1E5', //'#D0BCFF',
  drawerItemInactiveIcon: '#CAC4D0',

  // Section and Dividers
  drawerSectionLine: '#49454F',
  drawerSectionTitle: '#CAC4D0',

  // User Info
  drawerUsername: '#E6E1E5',
  drawerEmail: '#CAC4D0',

  // Backgrounds
  drawerActiveBackground: '#4F378B',
  drawerInactiveBackground: 'transparent',
};

export enum COLOR_SCHEME {
  LIGHT = 'light',
  DARK = 'dark',
}

export const COLORS = {
  [COLOR_SCHEME.LIGHT]: COLORS_LIGHT,
  [COLOR_SCHEME.DARK]: COLORS_DARK,
};
