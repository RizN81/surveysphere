import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Pattern, Polygon, Rect } from 'react-native-svg';
import { BasePatternProps } from './PatternTypes';
import {
  getRandomOpacity,
  getRandomPosition,
  getRandomSize,
} from './PatternUtils';

const TrianglePattern: React.FC<BasePatternProps> = ({
  color,
  size,
  opacity,
  randomSizes,
}) => {
  const generateRandomTriangles = () => {
    if (!randomSizes) {
      return (
        <Pattern
          id="trianglePattern"
          patternUnits="userSpaceOnUse"
          width={size * 3}
          height={size * 3}
        >
          <Polygon
            points={`${size * 1.5},${size * 0.5} ${size * 0.5},${size * 1.5} ${
              size * 2.5
            },${size * 1.5}`}
            fill={color}
            opacity={opacity}
          />
          <Polygon
            points={`${size * 0.5},${size * 2.5} ${size * 1.5},${
              size * 2.5
            } ${size},${size * 1.8}`}
            fill={color}
            opacity={opacity * 0.5}
          />
          <Polygon
            points={`${size * 2.5},${size * 2.5} ${size * 2.8},${size * 2} ${
              size * 2.2
            },${size * 2}`}
            fill={color}
            opacity={opacity * 0.7}
          />
        </Pattern>
      );
    }

    const patternWidth = size * 5;
    const patternHeight = size * 5;
    const triangles = [];

    // Generate random triangles
    for (let i = 0; i < 12; i++) {
      const { x: centerX, y: centerY } = getRandomPosition(
        patternWidth,
        patternHeight,
      );
      const triangleSize = getRandomSize(size / 2, 0.3, 1.5);
      const triangleOpacity = getRandomOpacity(opacity, 0.5, 0.9);

      // Generate triangle points (equilateral triangle)
      const height = (triangleSize * Math.sqrt(3)) / 2;
      const points = `${centerX},${centerY - height / 2} ${
        centerX - triangleSize / 2
      },${centerY + height / 2} ${centerX + triangleSize / 2},${
        centerY + height / 2
      }`;

      triangles.push(
        <Polygon
          key={i}
          points={points}
          fill={color}
          opacity={triangleOpacity}
        />,
      );
    }

    return (
      <Pattern
        id="trianglePattern"
        patternUnits="userSpaceOnUse"
        width={patternWidth}
        height={patternHeight}
      >
        {triangles}
      </Pattern>
    );
  };

  return (
    <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
      <Defs>{generateRandomTriangles()}</Defs>
      <Rect width="100%" height="100%" fill="url(#trianglePattern)" />
    </Svg>
  );
};

export default TrianglePattern;
