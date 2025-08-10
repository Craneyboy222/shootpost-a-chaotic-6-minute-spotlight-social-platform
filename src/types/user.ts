/* User types */

/**
 * Represents a user in the application.
 */
export interface User {
  id: number;
  username: string;
  profileDecoration: string;
  createdAt: Date;
}

/**
 * Represents a friend relationship between users.
 */
export interface Friend {
  userId: number;
  friendId: number;
}