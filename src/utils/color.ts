/* Color utilities */

/**
 * Converts a hex color to RGB.
 * @param hex - The hex color string.
 * @returns The RGB representation as an object.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r, g, b };
}

/**
 * Converts RGB to hex.
 * @param r - Red component.
 * @param g - Green component.
 * @param b - Blue component.
 * @returns The hex color string.
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}