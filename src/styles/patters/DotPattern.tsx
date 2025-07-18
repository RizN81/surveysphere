import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';
import { BasePatternProps } from './PatternTypes';
import {
  getRandomOpacity,
  getRandomPosition,
  getRandomSize,
} from './PatternUtils';

const DotPattern: React.FC<BasePatternProps> = ({
  color,
  size,
  opacity,
  randomSizes,
}) => {
  const generateRandomDots = () => {
    if (!randomSizes) {
      return (
        <Pattern
          id="dotPattern"
          patternUnits="userSpaceOnUse"
          width={size * 4}
          height={size * 4}
        >
          <Circle
            cx={size * 2}
            cy={size * 2}
            r={size / 2}
            fill={color}
            opacity={opacity}
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={size / 4}
            fill={color}
            opacity={opacity * 0.6}
          />
          <Circle
            cx={size * 3.5}
            cy={size / 2}
            r={size / 4}
            fill={color}
            opacity={opacity * 0.4}
          />
        </Pattern>
      );
    }

    const patternWidth = size * 6;
    const patternHeight = size * 6;
    const dots = [];

    // Generate random dots
    for (let i = 0; i < 15; i++) {
      const { x, y } = getRandomPosition(patternWidth, patternHeight);
      const radius = getRandomSize(size / 3, 0.2, 2);
      const dotOpacity = getRandomOpacity(opacity, 0.4, 0.8);

      dots.push(
        <Circle
          key={i}
          cx={x}
          cy={y}
          r={radius}
          fill={color}
          opacity={dotOpacity}
        />,
      );
    }

    return (
      <Pattern
        id="dotPattern"
        patternUnits="userSpaceOnUse"
        width={patternWidth}
        height={patternHeight}
      >
        {dots}
      </Pattern>
    );
  };

  return (
    <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
      <Defs>{generateRandomDots()}</Defs>
      <Rect width="100%" height="100%" fill="url(#dotPattern)" />
    </Svg>
  );
};

export default DotPattern;
