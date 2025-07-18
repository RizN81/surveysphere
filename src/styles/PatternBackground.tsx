import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

interface PatternBackgroundProps {
  children?: React.ReactNode;
  backgroundColor?: string;
  patternColor?: string;
  patternType?: 'blob' | 'circle' | 'grid';
  style?: StyleProp<ViewStyle>;
}

const PatternBackground: React.FC<PatternBackgroundProps> = ({
  children,
  backgroundColor = '#FF7F50', // Default coral orange
  patternColor = '#FF966D', // Slightly lighter orange
  patternType = 'blob',
  style,
}) => {
  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      <Svg
        width="100%"
        height="100%"
        style={StyleSheet.absoluteFill}
        preserveAspectRatio="xMidYMid slice"
      >
        {patternType === 'blob' && (
          <>
            <Path
              d="M100 0 C120 60, 40 60, 60 120 S180 180, 100 220"
              fill={patternColor}
              opacity={0.2}
              transform="scale(1.5) translate(-50, -50)"
            />
            <Path
              d="M200 200 C220 260, 140 260, 160 320 S280 380, 200 420"
              fill={patternColor}
              opacity={0.15}
              transform="scale(1.2) translate(-80, -100)"
            />
          </>
        )}
        {patternType === 'circle' && (
          <>
            <Circle cx="80" cy="120" r="60" fill={patternColor} opacity={0.1} />
            <Circle
              cx="250"
              cy="400"
              r="100"
              fill={patternColor}
              opacity={0.15}
            />
          </>
        )}
        {patternType === 'grid' && (
          <>
            {[...Array(10)].map((_, i) =>
              [...Array(20)].map((_, j) => (
                <Rect
                  key={`${i}-${j}`}
                  x={i * 40}
                  y={j * 40}
                  width={20}
                  height={20}
                  fill={patternColor}
                  opacity={0.05}
                />
              )),
            )}
          </>
        )}
      </Svg>
      <View style={styles.content}>{children}</View>
    </View>
  );
};

export default PatternBackground;
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
});
