export interface Post {
  id: string;
  profileId: string;
  instagramPostId: string;
  caption?: string;
  mediaUrl?: string;
  mediaType?: string;
  permalink?: string;
  timestamp: Date;
  likesCount: number;
  commentsCount: number;
  engagement: number;
  isViral: boolean;
  createdAt: Date;
  updatedAt: Date;
}
