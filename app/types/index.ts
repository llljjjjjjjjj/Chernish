// Re-export all types from module files
export * from './product';
export * from './common';

// Animation Types
export type AnimationVariant = {
  initial: Record<string, number | string>;
  animate: Record<string, number | string>;
};
