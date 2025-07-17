import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StackNavigationProp } from '@react-navigation/stack';
import { GestureResponderEvent } from 'react-native';
import { RootStackParamList } from './types';

export type LoginProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type SignupProps = NativeStackScreenProps<RootStackParamList, 'Signup'>;
export type WelcomeProps = NativeStackScreenProps<
  RootStackParamList,
  'Welcome'
>;
export type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type SplashProps = {
  navigation: StackNavigationProp<any, any>;
};

export interface CustomButtonProps {
  title: string;
  backgroundColor: string;
  icon?: string;
  onPress: (event: GestureResponderEvent) => void;
}
