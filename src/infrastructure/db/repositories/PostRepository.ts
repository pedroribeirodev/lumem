import type { IPostRepository } from "@/domain/repositories/IPostRepository";
import type { Post } from "@/domain/entities/Post";
import { prisma } from "@/infrastructure/db/prisma";

type PrismaPostArray = Awaited<ReturnType<typeof prisma.post.findMany>>;
type PrismaPost = PrismaPostArray[number];

export class PostRepository implements IPostRepository {
  private toDomain(prismaPost: PrismaPost): Post {
    return {
      id: prismaPost.id,
      profileId: prismaPost.profileId,
      instagramPostId: prismaPost.instagramPostId,
      caption: prismaPost.caption ?? undefined,
      mediaUrl: prismaPost.mediaUrl ?? undefined,
      mediaType: prismaPost.mediaType ?? undefined,
      permalink: prismaPost.permalink ?? undefined,
      timestamp: prismaPost.timestamp,
      likesCount: prismaPost.likesCount,
      commentsCount: prismaPost.commentsCount,
      engagement: prismaPost.engagement,
      isViral: prismaPost.isViral,
      createdAt: prismaPost.createdAt,
      updatedAt: prismaPost.updatedAt,
    };
  }

  async findById(id: string): Promise<Post | null> {
    const post = await prisma.post.findUnique({
      where: { id },
    });
    return post ? this.toDomain(post) : null;
  }

  async findByProfileId(profileId: string): Promise<Post[]> {
    const posts = await prisma.post.findMany({
      where: { profileId },
      orderBy: { timestamp: "desc" },
    });
    return posts.map((post) => this.toDomain(post));
  }

  async findRecentByProfileId(profileId: string, since: Date): Promise<Post[]> {
    const posts = await prisma.post.findMany({
      where: {
        profileId,
        timestamp: {
          gte: since,
        },
      },
      orderBy: { timestamp: "desc" },
    });
    return posts.map((post) => this.toDomain(post));
  }

  async findByInstagramPostId(instagramPostId: string): Promise<Post | null> {
    const post = await prisma.post.findUnique({
      where: { instagramPostId },
    });
    return post ? this.toDomain(post) : null;
  }

  async create(post: Omit<Post, "id" | "createdAt" | "updatedAt">): Promise<Post> {
    const created = await prisma.post.create({
      data: {
        profileId: post.profileId,
        instagramPostId: post.instagramPostId,
        caption: post.caption ?? null,
        mediaUrl: post.mediaUrl ?? null,
        mediaType: post.mediaType ?? null,
        permalink: post.permalink ?? null,
        timestamp: post.timestamp,
        likesCount: post.likesCount,
        commentsCount: post.commentsCount,
        engagement: post.engagement,
        isViral: post.isViral,
      },
    });
    return this.toDomain(created);
  }

  async update(id: string, data: Partial<Post>): Promise<Post> {
    const updateData: Record<string, unknown> = {};
    if (data.profileId !== undefined) updateData.profileId = data.profileId;
    if (data.instagramPostId !== undefined) updateData.instagramPostId = data.instagramPostId;
    if (data.caption !== undefined) updateData.caption = data.caption ?? null;
    if (data.mediaUrl !== undefined) updateData.mediaUrl = data.mediaUrl ?? null;
    if (data.mediaType !== undefined) updateData.mediaType = data.mediaType ?? null;
    if (data.permalink !== undefined) updateData.permalink = data.permalink ?? null;
    if (data.timestamp !== undefined) updateData.timestamp = data.timestamp;
    if (data.likesCount !== undefined) updateData.likesCount = data.likesCount;
    if (data.commentsCount !== undefined) updateData.commentsCount = data.commentsCount;
    if (data.engagement !== undefined) updateData.engagement = data.engagement;
    if (data.isViral !== undefined) updateData.isViral = data.isViral;

    const updated = await prisma.post.update({
      where: { id },
      data: updateData,
    });
    return this.toDomain(updated);
  }

  async getAverageEngagement(profileId: string): Promise<number> {
    const result = await prisma.post.aggregate({
      where: { profileId },
      _avg: {
        engagement: true,
      },
    });

    return result._avg.engagement || 0;
  }
}
