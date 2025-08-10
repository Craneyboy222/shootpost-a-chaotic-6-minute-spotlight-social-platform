/* Address utilities */

/**
 * Validates an address object.
 * @param address - The address object to validate.
 * @returns True if the address is valid, false otherwise.
 */
export function validateAddress(address: { street: string; city: string; zip: string; country: string }): boolean {
  const { street, city, zip, country } = address;
  return Boolean(street && city && zip && country);
}

/**
 * Formats an address object into a single line string.
 * @param address - The address object.
 * @returns A formatted address string.
 */
export function formatAddress(address: { street: string; city: string; zip: string; country: string }): string {
  return `${address.street}, ${address.city}, ${address.zip}, ${address.country}`;
}