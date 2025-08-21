import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Line, Pattern, Rect } from 'react-native-svg';
import { BasePatternProps } from './PatternTypes';

const GridPattern: React.FC<BasePatternProps> = ({ color, size, opacity }) => {
  return (
    <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
      <Defs>
        <Pattern
          id="gridPattern"
          patternUnits="userSpaceOnUse"
          width={size * 2}
          height={size * 2}
        >
          <Line
            x1={0}
            y1={0}
            x2={0}
            y2={size * 2}
            stroke={color}
            strokeWidth={1}
            opacity={opacity}
          />
          <Line
            x1={0}
            y1={0}
            x2={size * 2}
            y2={0}
            stroke={color}
            strokeWidth={1}
            opacity={opacity}
          />
          <Line
            x1={size}
            y1={0}
            x2={size}
            y2={size}
            stroke={color}
            strokeWidth={0.5}
            opacity={opacity * 0.6}
          />
          <Line
            x1={0}
            y1={size}
            x2={size}
            y2={size}
            stroke={color}
            strokeWidth={0.5}
            opacity={opacity * 0.6}
          />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#gridPattern)" />
    </Svg>
  );
};

export default GridPattern;
