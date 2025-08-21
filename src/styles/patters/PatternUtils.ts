// Utility function to generate random sizes
export const getRandomSize = (
  baseSize: number,
  min: number = 0.3,
  max: number = 1.8,
): number => {
  return baseSize * (Math.random() * (max - min) + min);
};

// Utility function to generate random opacity
export const getRandomOpacity = (
  baseOpacity: number,
  min: number = 0.4,
  max: number = 1,
): number => {
  return baseOpacity * (Math.random() * (max - min) + min);
};

// Utility function to generate random position
export const getRandomPosition = (
  maxWidth: number,
  maxHeight: number,
): { x: number; y: number } => {
  return {
    x: Math.random() * maxWidth,
    y: Math.random() * maxHeight,
  };
};
