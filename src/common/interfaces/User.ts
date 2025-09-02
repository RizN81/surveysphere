import { TextStyle, ViewStyle } from 'react-native';

export interface User {
  uid: string | any;
  email: string | null;
  displayName: string | null;
  name?: string;
  photoURL?: string;
  createdAt?: Date;
  address?: string;
  country?: string;
  state?: string;
  city?: string;
  pincode?: string;
  phoneNumber?: string;
  isProfileVisible?: boolean;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
export interface UserAvatarProps {
  username: string;
  size?: number;
  style?: 'initials' | 'colored' | 'gradient';
  textStyle?: TextStyle;
  containerStyle?: ViewStyle;
}
