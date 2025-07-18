import { ViewStyle } from 'react-native';

// Base pattern props interface
export interface BasePatternProps {
  color: string;
  size: number;
  opacity: number;
  randomSizes?: boolean;
}

export enum PatternType {
  dots = 'dots',
  lines = 'lines',
  waves = 'waves',
  triangles = 'triangles',
  grid = 'grid',
  circles = 'circles',
}
// Main component props interface
export interface PatternBackgroundProps {
  children?: React.ReactNode;
  backgroundColor?: string;
  patternColor?: string;
  patternType?: PatternType; //'dots' | 'lines' | 'waves' | 'triangles' | 'grid' | 'circles';
  patternOpacity?: number;
  patternSize?: number;
  randomSizes?: boolean;
  style?: ViewStyle;
}

// Pattern type enum for better type safety
export enum PatternType {
  DOTS = 'dots',
  LINES = 'lines',
  WAVES = 'waves',
  TRIANGLES = 'triangles',
  GRID = 'grid',
  CIRCLES = 'circles',
}
