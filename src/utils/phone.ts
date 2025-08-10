/* Phone utilities */

/**
 * Validates if a phone number is valid based on a regex pattern.
 * @param phoneNumber - The phone number to validate.
 * @returns True if valid, false otherwise.
 */
export function validatePhoneNumber(phoneNumber: string): boolean {
  const phoneRegex = /^[+]?[0-9]{10,15}$/;
  return phoneRegex.test(phoneNumber);
}

/**
 * Formats a phone number to a standard format.
 * @param phoneNumber - The phone number to format.
 * @returns The formatted phone number.
 */
export function formatPhoneNumber(phoneNumber: string): string {
  // Assume the format is E.164
  return phoneNumber.replace(/[^0-9]/g, '').replace(/^/, '+');
}