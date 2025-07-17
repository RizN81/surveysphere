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
import { AppColors, AppColorsDark } from './Colors';

export const LightTheme: MD3Theme = {
  ...NavigationLightTheme,
  ...PaperLightTheme,
  colors: {
    ...NavigationLightTheme.colors,
    ...PaperLightTheme.colors,
    primary: '#6200ee',
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#000000',
    onSurface: '#000000',
    onBackground: '#000000',
    coralRed: '#F96D6F',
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
    text: '#ffffff',
    onSurface: '#ffffff',
    onBackground: '#ffffff',
    coralRed: '#F96D6F',
  },
};

export const COLORS_LIGHT: Colors = {
  secondary: '#212427',
  primary: '#F5F5F5',
  Blue: AppColors.Blue,
  Light_Green: AppColors.Light_Green,
  Coral_Red: AppColors.Coral_Red,
  Yellow: AppColors.Yellow,
  Purple: AppColors.Purple,
};

export const COLORS_DARK: Colors = {
  secondary: '#F5F5F5',
  primary: '#212427',
  Blue: AppColorsDark.Blue,
  Light_Green: AppColorsDark.Light_Green,
  Coral_Red: AppColorsDark.Coral_Red,
  Yellow: AppColorsDark.Yellow,
  Purple: AppColorsDark.Purple,
};

export enum COLOR_SCHEME {
  LIGHT = 'light',
  DARK = 'dark',
}

export const COLORS = {
  [COLOR_SCHEME.LIGHT]: COLORS_LIGHT,
  [COLOR_SCHEME.DARK]: COLORS_DARK,
};
