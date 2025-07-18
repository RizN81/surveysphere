import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Line, Pattern, Rect } from 'react-native-svg';
import { BasePatternProps } from './PatternTypes';

const LinePattern: React.FC<BasePatternProps> = ({ color, size, opacity }) => {
  return (
    <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
      <Defs>
        <Pattern
          id="linePattern"
          patternUnits="userSpaceOnUse"
          width={size * 3}
          height={size * 3}
        >
          <Line
            x1={0}
            y1={size}
            x2={size * 3}
            y2={size}
            stroke={color}
            strokeWidth={2}
            opacity={opacity}
          />
          <Line
            x1={0}
            y1={size * 2.5}
            x2={size * 2}
            y2={size * 2.5}
            stroke={color}
            strokeWidth={1}
            opacity={opacity * 0.7}
          />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#linePattern)" />
    </Svg>
  );
};

export default LinePattern;
