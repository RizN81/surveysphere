import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
export interface IconProps {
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
export const SurveyIcon = ({ color, size }: IconProps) => (
  <FontAwesome name="wpforms" color={color} size={size} />
);

export const SupportIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons
    name="account-check-outline"
    color={color}
    size={size}
  />
);

export const TermsAndCondtionIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons
    name="information-outline"
    color={color}
    size={size}
  />
);

export const DisclaimerIcon = ({ color, size }: IconProps) => (
  <AntDesign name="warning" color={color} size={size} />
);
export const AttributionIcon = ({ color, size }: IconProps) => (
  <AntDesign name="link" color={color} size={size} />
);
export const AboutIcon = ({ color, size }: IconProps) => (
  <Ionicons name="help-outline" color={color} size={size} />
);
export const SignOutIcon = ({ color, size }: IconProps) => (
  <MaterialCommunityIcons name="exit-to-app" color={color} size={size} />
);
