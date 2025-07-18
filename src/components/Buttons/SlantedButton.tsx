import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SlantedButtonProps } from '../../types/Props';

const SlantedButton: React.FC<SlantedButtonProps> = ({
  title,
  onPress,
  icon = 'arrow-right',
  width = 240,
  height = 48,
  leftColor = '#E57373',
  rightColor = '#FFFFFF',
  textColor = '#FFFFFF',
  iconColor = '#E57373',
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.buttonContainer,
        { width, height, borderRadius: height / 2 },
      ]}
    >
      {/* Left Section */}
      <View style={[styles.leftSection, { backgroundColor: leftColor }]}>
        <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
      </View>

      {/* Right Slanted Section */}
      <View style={[styles.rightSection, { width: height, height }]}>
        <Svg
          width={height}
          height={height}
          style={StyleSheet.absoluteFill}
          viewBox={`0 0 ${height} ${height}`}
        >
          <Polygon
            points={`0,0 ${height},0 ${height},${height}`}
            fill={rightColor}
          />
        </Svg>

        <Icon name={icon} size={20} color={iconColor} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  leftSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  rightSection: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
});

export default SlantedButton;
