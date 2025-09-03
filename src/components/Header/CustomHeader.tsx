import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Appbar, useTheme } from 'react-native-paper';
import { CustomHeaderProps } from '../../common/interfaces/Header';
import { RootStackParamList } from '../../types/types';

export type HomeScreenNavigationProp = DrawerNavigationProp<RootStackParamList>;
const CustomHeader: React.FC<CustomHeaderProps> = ({
  title = '',
  style,
  onProfilePress,
  onFilterPress,
  onSearchPress,
  showFilter = false,
  showSearch = false,
}) => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const theme = useTheme();
  return (
    <Appbar.Header style={style}>
      {/* Left: Hamburger Menu */}
      <Appbar.Action icon="menu" onPress={() => navigation.toggleDrawer()} />

      {/* Title */}
      <Appbar.Content title={title} />

      {/* Right: Search Icon (only if showFilter = true) */}
      {showSearch && (
        <Appbar.Action
          icon="magnify"
          style={{ marginRight: -15 }}
          color={theme.colors.onSurface}
          onPress={onSearchPress}
        />
      )}
      {/* Right: Filter Icon (only if showFilter = true) */}
      {showFilter && (
        <Appbar.Action
          icon="filter-variant"
          style={{ marginRight: -10 }}
          color={theme.colors.onSurface}
          onPress={onFilterPress}
        />
      )}
      {/* Right: Profile Icon */}
      <Appbar.Action
        icon="account-circle"
        color={theme.colors.onSurface}
        onPress={onProfilePress}
      />
    </Appbar.Header>
  );
};

export default CustomHeader;
