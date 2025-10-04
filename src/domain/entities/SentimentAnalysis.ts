export type SentimentType = "positive" | "neutral" | "negative";

export interface SentimentAnalysis {
  id: string;
  postId: string;
  commentText: string;
  sentiment: SentimentType;
  score: number;
  createdAt: Date;
}
