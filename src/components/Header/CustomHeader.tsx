import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ViewStyle } from 'react-native';
import { Appbar } from 'react-native-paper';
import { RootStackParamList } from '../../types/types';
interface CustomHeaderProps {
  title?: string;
  style?: ViewStyle;
  onProfilePress?: () => void;
}
export type HomeScreenNavigationProp = DrawerNavigationProp<RootStackParamList>;
const CustomHeader: React.FC<CustomHeaderProps> = ({
  title = '',
  style,
  onProfilePress,
}) => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <Appbar.Header style={style}>
      {/* Left: Hamburger Menu */}
      <Appbar.Action icon="menu" onPress={() => navigation.toggleDrawer()} />

      {/* Title */}
      <Appbar.Content title={title} />

      {/* Right: Profile Icon */}
      <Appbar.Action icon="account-circle" onPress={onProfilePress} />
    </Appbar.Header>
  );
};

export default CustomHeader;
