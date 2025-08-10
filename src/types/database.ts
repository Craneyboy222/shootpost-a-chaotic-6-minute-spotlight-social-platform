/* Database types */

/**
 * Represents a post in the application.
 */
export interface Post {
  id: number;
  userId: number;
  content: string;
  createdAt: Date;
  spotlightEnd: Date;
}

/**
 * Represents a comment on a post.
 */
export interface Comment {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: Date;
}