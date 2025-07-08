import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface IconProps {
  color: string;
  size: number;
}
export const HomeIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons name="home-outline" color={color} size={size} />
);

export const ProfileIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons name="account-outline" color={color} size={size} />
);

export const BookmarkIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons name="bookmark-outline" color={color} size={size} />
);

export const SettingsIcon = ({ color, size }: IconProps) => (
  <Ionicons name="settings-outline" color={color} size={size} />
);

export const SupportIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons
    name="account-check-outline"
    color={color}
    size={size}
  />
);

export const SignOutIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons name="exit-to-app" color={color} size={size} />
);
