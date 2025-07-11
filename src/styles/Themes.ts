import {
  DarkTheme as NavDarkTheme,
  DefaultTheme as NavLightTheme,
} from '@react-navigation/native';
import {
  MD3DarkTheme as PaperDarkTheme,
  MD2LightTheme as PaperLightTheme,
} from 'react-native-paper';

export const LightTheme = {
  ...NavLightTheme,
  ...PaperLightTheme,
  colors: {
    ...NavLightTheme.colors,
    ...PaperLightTheme.colors,
    primary: '#6200ee',
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#000000',
    onBackground: '#000000',
    onSurface: '#000000',
    coralRed: '#F96D6F',
  },
};

export const DarkTheme = {
  ...NavDarkTheme,
  ...PaperDarkTheme,
  colors: {
    ...NavDarkTheme.colors,
    ...PaperDarkTheme.colors,
    primary: '#bb86fc',
    background: '#121212',
    surface: '#1e1e1e',
    text: '#ffffff',
    onBackground: '#ffffff',
    onSurface: '#ffffff',
    coralRed: '#F96D6F',
  },
};
