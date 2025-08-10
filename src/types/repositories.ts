import { User, Post, Comment, Friend } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  create(user: Pick<User, 'username' | 'profile_decoration'>): Promise<User>;
  decorateProfile(userId: number, decoration: string): Promise<void>;
}

export interface PostRepository {
  findSpotlightPost(): Promise<Post | null>;
  createPost(userId: number, content: string): Promise<Post>;
}

export interface CommentRepository {
  addComment(postId: number, userId: number, content: string): Promise<Comment>;
}

export interface FriendRepository {
  addFriend(userId: number, friendId: number): Promise<Friend>;
}