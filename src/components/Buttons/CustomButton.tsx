import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { CustomButtonProps } from '../../types/Props';

const BUTTON_HEIGHT = 45;
const BORDER_RADIUS = 24;

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  leftColor = '#ccc',
  rightColor = '#fff',
  textColor = '#fff',
  borderColor,
  icon,
  iconColor = '#fff',
  iconSize = 22,
  onPress,
  style,
  iconDirection = 'right',
  fontSize = 16,
  borderWidth = 0,
  fontFamily,
  borderRadius = BORDER_RADIUS,
  iconOnly = false,
  showRight = false,
  width = 250,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.container,
        {
          borderRadius,
          borderColor,
          borderWidth,
          width,
          backgroundColor: borderWidth > 0 ? '#fff' : leftColor,
        },
        style,
      ]}
    >
      <View style={[styles.content]}>
        {!iconOnly && iconDirection === 'left' && icon && (
          <Icon
            name={icon}
            size={iconSize}
            color={iconColor}
            style={styles.icon}
          />
        )}
        {!iconOnly && (
          <Text
            style={[styles.text, { color: textColor, fontSize, fontFamily }]}
          >
            {title}
          </Text>
        )}
        {!iconOnly && iconDirection === 'right' && icon && (
          <Icon
            name={icon}
            size={iconSize}
            color={iconColor}
            style={styles.icon}
          />
        )}
        {iconOnly && icon && (
          <Icon name={icon} size={iconSize} color={iconColor} />
        )}
      </View>

      {showRight && (
        <View
          style={[
            styles.rightSegment,
            {
              backgroundColor: rightColor,
              borderTopRightRadius: borderRadius,
              borderBottomRightRadius: borderRadius,
            },
          ]}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: BUTTON_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontWeight: 'bold',
    letterSpacing: 1,
    marginHorizontal: 4,
  },
  icon: {
    marginHorizontal: 4,
  },
  rightSegment: {
    width: 40,
    height: '100%',
  },
});

export default CustomButton;
