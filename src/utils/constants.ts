/* Constants */

export const MAX_SPOTLIGHT_DURATION = 6 * 60 * 1000; // 6 minutes in milliseconds
export const SUPPORTED_IMAGE_FORMATS = ['jpg', 'jpeg', 'png', 'gif'];
export const DEFAULT_PROFILE_DECORATION = 'none';
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydb';
export const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';