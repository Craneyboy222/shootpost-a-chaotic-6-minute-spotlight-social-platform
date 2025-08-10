/* Common types */

/**
 * Represents a search result item.
 */
export interface SearchResult {
  id: number;
  type: 'user' | 'post';
  content: string;
}

/**
 * Represents a view count.
 */
export interface ViewCount {
  postId: number;
  count: number;
}