import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ViewStyle } from 'react-native';
import { Appbar } from 'react-native-paper';

interface CustomHeaderProps {
  title?: string;
  style?: ViewStyle;
  onProfilePress?: () => void;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({
  title = '',
  style,
  onProfilePress,
}) => {
  const navigation = useNavigation();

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
