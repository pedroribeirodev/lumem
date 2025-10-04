export interface ProfileDTO {
  id: string;
  handle: string;
  averageEngagement: number;
  postsCount: number;
  viralPostsCount: number;
}

export interface PostDTO {
  id: string;
  caption?: string;
  mediaUrl?: string;
  permalink?: string;
  timestamp: Date;
  likesCount: number;
  commentsCount: number;
  engagement: number;
  isViral: boolean;
  sentimentSummary?: {
    positive: number;
    neutral: number;
    negative: number;
  };
}
