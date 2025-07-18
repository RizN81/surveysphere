import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  CirclePattern,
  DotPattern,
  GridPattern,
  LinePattern,
  TrianglePattern,
  WavePattern,
} from './patters';
import { PatternBackgroundProps, PatternType } from './patters/PatternTypes';

const PatternBackground: React.FC<PatternBackgroundProps> = ({
  children,
  backgroundColor = '#FF6B47',
  patternColor = '#FFFFFF',
  patternType = PatternType.DOTS,
  patternOpacity = 0.15,
  patternSize = 20,
  randomSizes = false,
  style,
}) => {
  const renderPattern = () => {
    const patternProps = {
      color: patternColor,
      size: patternSize,
      opacity: patternOpacity,
      randomSizes,
    };

    switch (patternType) {
      case PatternType.DOTS:
        return <DotPattern {...patternProps} />;
      case PatternType.LINES:
        return <LinePattern {...patternProps} />;
      case PatternType.WAVES:
        return <WavePattern {...patternProps} />;
      case PatternType.TRIANGLES:
        return <TrianglePattern {...patternProps} />;
      case PatternType.GRID:
        return <GridPattern {...patternProps} />;
      case PatternType.CIRCLES:
        return <CirclePattern {...patternProps} />;
      default:
        return <DotPattern {...patternProps} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      {renderPattern()}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
});

export default PatternBackground;
