import type { IPostRepository } from "@/domain/repositories/IPostRepository";
import { SentimentAnalysisService } from "@/domain/services/SentimentAnalysisService";
import { createInstagramAdapter } from "@/infrastructure/externals/instagram/instagram-adapter";
import { prisma } from "@/infrastructure/db/prisma";

export class AnalyzeSentimentUseCase {
  private sentimentService: SentimentAnalysisService;

  constructor(private postRepository: IPostRepository) {
    this.sentimentService = new SentimentAnalysisService();
  }

  async execute(postId: string, sampleLimit: number = 50): Promise<void> {
    const post = await this.postRepository.findById(postId);
    if (!post) {
      throw new Error("Post not found");
    }

    const instagramAdapter = createInstagramAdapter();
    const comments = await instagramAdapter.getPostComments(post.instagramPostId, sampleLimit);

    for (const comment of comments) {
      const result = this.sentimentService.analyzeComment(comment.text);

      await prisma.sentimentAnalysis.create({
        data: {
          postId: post.id,
          commentText: comment.text,
          sentiment: result.sentiment,
          score: result.score,
        },
      });
    }
  }
}
