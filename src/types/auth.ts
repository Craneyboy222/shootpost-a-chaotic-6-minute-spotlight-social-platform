/* Authentication types */

/**
 * Represents user credentials for authentication.
 */
export interface UserCredentials {
  username: string;
  password: string;
}

/**
 * Represents an authenticated session.
 */
export interface AuthSession {
  token: string;
  user: User;
  expiresAt: Date;
}