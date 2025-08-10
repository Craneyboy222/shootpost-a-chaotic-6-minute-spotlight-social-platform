/* API types */

/**
 * API response structure.
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * API request for creating a post.
 */
export interface CreatePostRequest {
  userId: number;
  content: string;
}

/**
 * API request for adding a comment.
 */
export interface AddCommentRequest {
  postId: number;
  userId: number;
  content: string;
}