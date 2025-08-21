import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StackNavigationProp } from '@react-navigation/stack';
import { GestureResponderEvent, ViewStyle } from 'react-native';
import { AuthenticatedDrawerParamList, RootStackParamList } from './types';

export type LoginProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type SignupProps = NativeStackScreenProps<RootStackParamList, 'Signup'>;
export type WelcomeProps = NativeStackScreenProps<
  RootStackParamList,
  'Welcome'
>;
export type HomeProps = NativeStackScreenProps<
  AuthenticatedDrawerParamList,
  'Home'
>;
export type SplashProps = {
  navigation: StackNavigationProp<any, any>;
};

export interface CustomButtonProps {
  title?: string; // Text to display on the button
  leftColor?: string; // Background color of the main section (left part)
  rightColor?: string; // Background color of the right segment (if showRight is true)
  textColor?: string; // Color of the text
  borderColor?: string; // Border color (used for outline buttons)
  borderWidth?: number; // Width of the border (used for outline buttons)
  borderRadius?: number; // Border radius of the button
  icon?: string; // Icon name (MaterialCommunityIcons)
  iconColor?: string; // Icon color
  iconSize?: number; // Icon size
  iconDirection?: 'left' | 'right'; // Icon position relative to the text
  iconOnly?: boolean; // Whether to render icon without text
  fontSize?: number; // Font size of the text
  fontFamily?: string; // Custom font family
  onPress: (event: GestureResponderEvent) => void; // Button press handler
  style?: ViewStyle; // Optional external style override
  showRight?: boolean;
  width?: number;
}

export interface SlantedButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  icon?: string;
  width?: number;
  height?: number;
  leftColor?: string;
  rightColor?: string;
  textColor?: string;
  iconColor?: string;
}
