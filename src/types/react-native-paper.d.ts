import 'react-native-paper';

declare module 'react-native-paper' {
  interface MD3Colors {
    text: string;
    onBackground: string;
    onSurface: string;
    coralRed: string;
  }

  interface Theme {
    colors: ThemeColors;
  }
}
