/* Image utilities */

/**
 * Resizes an image to the given width and height.
 * @param imagePath - Path to the image.
 * @param width - The desired width.
 * @param height - The desired height.
 * @returns A promise that resolves with the resized image path.
 */
export async function resizeImage(imagePath: string, width: number, height: number): Promise<string> {
  // Implementation with a library like sharp
  const sharp = require('sharp');
  const outputPath = `${imagePath}_resized`;
  await sharp(imagePath)
    .resize(width, height)
    .toFile(outputPath);
  return outputPath;
}

/**
 * Converts an image to grayscale.
 * @param imagePath - Path to the image.
 * @returns A promise that resolves with the new image path.
 */
export async function convertToGrayscale(imagePath: string): Promise<string> {
  const sharp = require('sharp');
  const outputPath = `${imagePath}_grayscale`;
  await sharp(imagePath)
    .grayscale()
    .toFile(outputPath);
  return outputPath;
}