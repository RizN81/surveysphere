import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

export type LoginProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type SignupProps = NativeStackScreenProps<RootStackParamList, 'Signup'>;
export type WelcomeProps = NativeStackScreenProps<
  RootStackParamList,
  'Welcome'
>;
