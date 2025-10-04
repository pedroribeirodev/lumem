import type { Post } from "@/domain/entities/Post";

export interface IPostRepository {
  findById(id: string): Promise<Post | null>;
  findByProfileId(profileId: string): Promise<Post[]>;
  findRecentByProfileId(profileId: string, since: Date): Promise<Post[]>;
  findByInstagramPostId(instagramPostId: string): Promise<Post | null>;
  create(post: Omit<Post, "id" | "createdAt" | "updatedAt">): Promise<Post>;
  update(id: string, data: Partial<Post>): Promise<Post>;
  getAverageEngagement(profileId: string): Promise<number>;
}
