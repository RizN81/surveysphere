import React from 'react';
import { Text, View } from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { TextStyle, ViewStyle } from 'react-native/types_generated/index';
import { UserAvatarProps } from '../../common/interfaces/User';

const UserAvatar: React.FC<UserAvatarProps> = ({
  username,
  size = 40,
  style = 'initials',
  textStyle = {},
  containerStyle = {},
}) => {
  // Generate initials from username
  const getInitials = (name: string): string => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((word: string) => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Generate consistent color from username
  const getColorFromUsername = (name: string): string => {
    if (!name) return '#6B7280';

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    const colors = [
      '#EF4444',
      '#F97316',
      '#F59E0B',
      '#EAB308',
      '#84CC16',
      '#22C55E',
      '#10B981',
      '#14B8A6',
      '#06B6D4',
      '#0EA5E9',
      '#3B82F6',
      '#6366F1',
      '#8B5CF6',
      '#A855F7',
      '#D946EF',
      '#EC4899',
    ];

    return colors[Math.abs(hash) % colors.length];
  };

  // Generate gradient colors
  const getGradientColors = (name: string): [string, string] => {
    if (!name) return ['#6B7280', '#9CA3AF'];

    const color1 = getColorFromUsername(name);
    const color2 = getColorFromUsername(name + 'gradient');
    return [color1, color2];
  };

  const initials = getInitials(username);

  const baseContainerStyle: ViewStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    justifyContent: 'center',
    alignItems: 'center',
    ...containerStyle,
  };

  const baseTextStyle: TextStyle = {
    fontSize: size * 0.4,
    fontWeight: '600',
    color: 'white',
    ...textStyle,
  };

  // Render based on style
  const renderAvatar = () => {
    switch (style) {
      case 'colored':
        return (
          <View
            style={[
              baseContainerStyle,
              { backgroundColor: getColorFromUsername(username) },
            ]}
          >
            <Text style={baseTextStyle}>{initials}</Text>
          </View>
        );

      case 'gradient':
        const [color1, color2] = getGradientColors(username);
        return (
          <LinearGradient
            colors={[color1, color2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={baseContainerStyle}
          >
            <Text style={baseTextStyle}>{initials}</Text>
          </LinearGradient>
        );

      default: // 'initials'
        return (
          <View style={[baseContainerStyle, { backgroundColor: '#6B7280' }]}>
            <Text style={baseTextStyle}>{initials}</Text>
          </View>
        );
    }
  };

  return renderAvatar();
};

export default UserAvatar;
