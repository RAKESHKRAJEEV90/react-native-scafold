/**
 * Dimension Utilities
 *
 * React Native provides the Dimensions API to get screen dimensions.
 * This is different from web, where you'd use window.innerWidth/innerHeight.
 *
 * Key difference: Mobile screens have different pixel densities!
 * - Physical pixels vs logical pixels
 * - PixelRatio API to handle different densities
 */

import { Dimensions, PixelRatio } from 'react-native';

/**
 * Get screen dimensions
 *
 * Web equivalent:
 * - window.innerWidth
 * - window.innerHeight
 *
 * React Native:
 * - Dimensions.get('window')
 * - Dimensions.get('screen')
 *
 * Note: 'window' excludes status bar, 'screen' includes it
 */
export function getScreenDimensions() {
  const { width, height } = Dimensions.get('window');
  return { width, height };
}

/**
 * Check if device is a small phone
 *
 * @returns True if screen width is less than 375
 */
export function isSmallDevice(): boolean {
  const { width } = getScreenDimensions();
  return width < 375;
}

/**
 * Check if device is a tablet
 *
 * @returns True if screen width is 768 or greater
 */
export function isTablet(): boolean {
  const { width } = getScreenDimensions();
  return width >= 768;
}

/**
 * Responsive font size based on screen width
 *
 * This is like using vw units in CSS, but more controlled.
 *
 * @param size - Base font size
 * @returns Scaled font size
 */
export function responsiveFontSize(size: number): number {
  const { width } = getScreenDimensions();
  const baseWidth = 375; // iPhone X width as baseline

  const scale = width / baseWidth;
  const newSize = size * scale;

  // Limit scaling to prevent too large/small text
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
}

/**
 * Convert percentage to pixels
 *
 * Web equivalent: CSS percentage widths/heights
 *
 * @param percentage - Percentage as decimal (0.5 = 50%)
 * @param dimension - 'width' or 'height'
 * @returns Pixel value
 */
export function percentageToPx(
  percentage: number,
  dimension: 'width' | 'height' = 'width'
): number {
  const dimensions = getScreenDimensions();
  return dimensions[dimension] * percentage;
}

/**
 * Pixel Ratio
 *
 * Returns the device's pixel density ratio.
 *
 * Examples:
 * - iPhone X: 3
 * - iPhone 6: 2
 * - Standard Android: 2-3
 *
 * Use this for loading high-res images on high-density screens
 */
export function getPixelRatio(): number {
  return PixelRatio.get();
}

/**
 * Convert dp to pixels
 *
 * dp (density-independent pixels) are automatically converted in React Native,
 * but sometimes you need the actual pixel value.
 *
 * @param dp - Density-independent pixels
 * @returns Actual pixels
 */
export function dpToPx(dp: number): number {
  return PixelRatio.roundToNearestPixel(dp * PixelRatio.get());
}
