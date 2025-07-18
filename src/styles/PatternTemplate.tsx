import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  Path,
  Pattern,
  Polygon,
  Rect,
} from 'react-native-svg';

// Props interface
export interface PatternTemplateProps {
  children?: React.ReactNode;
  backgroundColor?: string;
  patternColor?: string;
  patternType?: 'dots' | 'lines' | 'waves' | 'triangles' | 'grid' | 'circles';
  patternOpacity?: number;
  patternSize?: number;
  randomSizes?: boolean;
  style?: ViewStyle;
}

// Utility function to generate random sizes
const getRandomSize = (
  baseSize: number,
  min: number = 0.3,
  max: number = 1.8,
): number => {
  return baseSize * (Math.random() * (max - min) + min);
};

// Pattern components
const DotPattern: React.FC<{
  color: string;
  size: number;
  opacity: number;
  randomSizes?: boolean;
}> = ({ color, size, opacity, randomSizes }) => {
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
      const x = Math.random() * patternWidth;
      const y = Math.random() * patternHeight;
      const radius = getRandomSize(size / 3, 0.2, 2);
      const dotOpacity = opacity * (Math.random() * 0.6 + 0.4);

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

const LinePattern: React.FC<{
  color: string;
  size: number;
  opacity: number;
  randomSizes?: boolean;
}> = ({ color, size, opacity }) => (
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

const WavePattern: React.FC<{
  color: string;
  size: number;
  opacity: number;
  randomSizes?: boolean;
}> = ({ color, size, opacity }) => (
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

const TrianglePattern: React.FC<{
  color: string;
  size: number;
  opacity: number;
  randomSizes?: boolean;
}> = ({ color, size, opacity, randomSizes }) => {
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
      const centerX = Math.random() * patternWidth;
      const centerY = Math.random() * patternHeight;
      const triangleSize = getRandomSize(size / 2, 0.3, 1.5);
      const triangleOpacity = opacity * (Math.random() * 0.5 + 0.5);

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

const GridPattern: React.FC<{
  color: string;
  size: number;
  opacity: number;
  randomSizes?: boolean;
}> = ({ color, size, opacity }) => (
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

const CirclePattern: React.FC<{
  color: string;
  size: number;
  opacity: number;
  randomSizes?: boolean;
}> = ({ color, size, opacity, randomSizes }) => {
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
      const x = Math.random() * patternWidth;
      const y = Math.random() * patternHeight;
      const radius = getRandomSize(size / 2, 0.2, 1.2);
      const circleOpacity = opacity * (Math.random() * 0.6 + 0.4);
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

// Main component
const PatternTemplate: React.FC<PatternTemplateProps> = ({
  children,
  backgroundColor = '#FF6B47',
  patternColor = '#FFFFFF',
  patternType = 'dots',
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
      case 'dots':
        return <DotPattern {...patternProps} />;
      case 'lines':
        return <LinePattern {...patternProps} />;
      case 'waves':
        return <WavePattern {...patternProps} />;
      case 'triangles':
        return <TrianglePattern {...patternProps} />;
      case 'grid':
        return <GridPattern {...patternProps} />;
      case 'circles':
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

export default PatternTemplate;
