import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';
import { BasePatternProps } from './PatternTypes';
import {
  getRandomOpacity,
  getRandomPosition,
  getRandomSize,
} from './PatternUtils';

const CirclePattern: React.FC<BasePatternProps> = ({
  color,
  size,
  opacity,
  randomSizes,
}) => {
  const generateRandomCircles = () => {
    if (!randomSizes) {
      return (
        <Pattern
          id="circlePattern"
          patternUnits="userSpaceOnUse"
          width={size * 4}
          height={size * 4}
        >
          <Circle
            cx={size * 2}
            cy={size * 2}
            r={size}
            stroke={color}
            strokeWidth={2}
            fill="none"
            opacity={opacity}
          />
          <Circle
            cx={size}
            cy={size}
            r={size * 0.3}
            stroke={color}
            strokeWidth={1}
            fill="none"
            opacity={opacity * 0.6}
          />
          <Circle
            cx={size * 3}
            cy={size}
            r={size * 0.5}
            stroke={color}
            strokeWidth={1}
            fill="none"
            opacity={opacity * 0.4}
          />
          <Circle
            cx={size * 3.5}
            cy={size * 3}
            r={size * 0.2}
            fill={color}
            opacity={opacity * 0.8}
          />
        </Pattern>
      );
    }

    const patternWidth = size * 6;
    const patternHeight = size * 6;
    const circles = [];

    // Generate random circles (mix of filled and stroked)
    for (let i = 0; i < 18; i++) {
      const { x, y } = getRandomPosition(patternWidth, patternHeight);
      const radius = getRandomSize(size / 2, 0.2, 1.2);
      const circleOpacity = getRandomOpacity(opacity, 0.4, 0.8);
      const isFilled = Math.random() > 0.6;

      if (isFilled) {
        circles.push(
          <Circle
            key={i}
            cx={x}
            cy={y}
            r={radius}
            fill={color}
            opacity={circleOpacity}
          />,
        );
      } else {
        circles.push(
          <Circle
            key={i}
            cx={x}
            cy={y}
            r={radius}
            stroke={color}
            strokeWidth={Math.max(1, radius * 0.1)}
            fill="none"
            opacity={circleOpacity}
          />,
        );
      }
    }

    return (
      <Pattern
        id="circlePattern"
        patternUnits="userSpaceOnUse"
        width={patternWidth}
        height={patternHeight}
      >
        {circles}
      </Pattern>
    );
  };

  return (
    <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
      <Defs>{generateRandomCircles()}</Defs>
      <Rect width="100%" height="100%" fill="url(#circlePattern)" />
    </Svg>
  );
};

export default CirclePattern;
