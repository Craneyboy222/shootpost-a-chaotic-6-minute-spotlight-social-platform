/* TypeScript types */
export type UserProfile = {
  id: number;
  username: string;
  profileDecoration: string;
  createdAt: string;
};

export type Post = {
  id: number;
  userId: number;
  content: string;
  createdAt: string;
  spotlightEnd: string;
};

export type Comment = {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: string;
};