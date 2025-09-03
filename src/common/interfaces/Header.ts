import { ViewStyle } from 'react-native';

export interface CustomHeaderProps {
  title?: string;
  style?: ViewStyle;
  showFilter?: boolean;
  showSearch?: boolean;
  onSearchPress?: () => void;
  onProfilePress?: () => void;
  onFilterPress?: () => void;
}
