export interface InstagramPost {
  id: string;
  caption?: string;
  mediaUrl?: string;
  mediaType: string;
  permalink?: string;
  timestamp: string;
  likesCount: number;
  commentsCount: number;
}

export interface InstagramComment {
  id: string;
  text: string;
  timestamp: string;
  username: string;
}

export interface InstagramProfile {
  id: string;
  username: string;
  followersCount?: number;
}

export interface IInstagramAdapter {
  getProfile(handle: string): Promise<InstagramProfile | null>;
  getRecentPosts(userId: string, since: Date): Promise<InstagramPost[]>;
  getPostComments(postId: string, limit?: number): Promise<InstagramComment[]>;
}

export class InstagramGraphApiAdapter implements IInstagramAdapter {
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  async getProfile(_handle: string): Promise<InstagramProfile | null> {
    throw new Error(
      "Instagram Graph API requires Business/Creator accounts. Mock implementation needed for personal profiles."
    );
  }

  async getRecentPosts(_userId: string, _since: Date): Promise<InstagramPost[]> {
    throw new Error(
      "Instagram Graph API requires Business/Creator accounts. Mock implementation needed."
    );
  }

  async getPostComments(_postId: string, _limit: number = 50): Promise<InstagramComment[]> {
    throw new Error(
      "Instagram Graph API requires Business/Creator accounts. Mock implementation needed."
    );
  }
}

export class MockInstagramAdapter implements IInstagramAdapter {
  async getProfile(handle: string): Promise<InstagramProfile | null> {
    return {
      id: `mock_${handle}`,
      username: handle,
      followersCount: Math.floor(Math.random() * 10000),
    };
  }

  async getRecentPosts(userId: string, since: Date): Promise<InstagramPost[]> {
    const mockPosts: InstagramPost[] = [];
    const now = new Date();

    for (let i = 0; i < 3; i++) {
      const timestamp = new Date(now.getTime() - i * 6 * 60 * 60 * 1000);
      if (timestamp < since) break;

      mockPosts.push({
        id: `mock_post_${userId}_${i}`,
        caption: `Mock post ${i + 1} caption`,
        mediaType: "IMAGE",
        mediaUrl: `https://picsum.photos/400/400?random=${i}`,
        permalink: `https://instagram.com/p/mock_${i}`,
        timestamp: timestamp.toISOString(),
        likesCount: Math.floor(Math.random() * 500),
        commentsCount: Math.floor(Math.random() * 50),
      });
    }

    return mockPosts;
  }

  async getPostComments(postId: string, limit: number = 50): Promise<InstagramComment[]> {
    const sentiments = [
      "Great post!",
      "Love it!",
      "Amazing!",
      "Not sure about this",
      "Could be better",
    ];
    const mockComments: InstagramComment[] = [];

    const count = Math.min(limit, Math.floor(Math.random() * 10) + 5);

    for (let i = 0; i < count; i++) {
      mockComments.push({
        id: `mock_comment_${postId}_${i}`,
        text: sentiments[Math.floor(Math.random() * sentiments.length)],
        timestamp: new Date().toISOString(),
        username: `user_${i}`,
      });
    }

    return mockComments;
  }
}

export function createInstagramAdapter(): IInstagramAdapter {
  const appId = process.env.INSTAGRAM_APP_ID;
  const appSecret = process.env.INSTAGRAM_APP_SECRET;

  if (appId && appSecret) {
    return new InstagramGraphApiAdapter(appSecret);
  }

  console.warn("Using MockInstagramAdapter - configure Instagram API credentials for production");
  return new MockInstagramAdapter();
}
