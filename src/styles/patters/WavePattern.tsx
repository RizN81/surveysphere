import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Path, Pattern, Rect } from 'react-native-svg';
import { BasePatternProps } from './PatternTypes';

const WavePattern: React.FC<BasePatternProps> = ({ color, size, opacity }) => {
  return (
    <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
      <Defs>
        <Pattern
          id="wavePattern"
          patternUnits="userSpaceOnUse"
          width={size * 4}
          height={size * 2}
        >
          <Path
            d={`M0,${size} Q${size},${size * 0.5} ${size * 2},${size} T${
              size * 4
            },${size}`}
            stroke={color}
            strokeWidth={2}
            fill="none"
            opacity={opacity}
          />
          <Path
            d={`M0,${size * 1.5} Q${size * 1.5},${size * 1.2} ${size * 3},${
              size * 1.5
            }`}
            stroke={color}
            strokeWidth={1}
            fill="none"
            opacity={opacity * 0.6}
          />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#wavePattern)" />
    </Svg>
  );
};

export default WavePattern;
