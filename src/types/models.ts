export interface User {
  id: number;
  username: string;
  profile_decoration: string;
  created_at: Date;
}

export interface Post {
  id: number;
  user_id: number;
  content: string;
  created_at: Date;
  spotlight_end: Date;
}

export interface Comment {
  id: number;
  post_id: number;
  user_id: number;
  content: string;
  created_at: Date;
}

export interface Friend {
  id: number;
  user_id: number;
  friend_id: number;
}