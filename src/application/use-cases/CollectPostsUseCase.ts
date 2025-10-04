import type { IProfileRepository } from "@/domain/repositories/IProfileRepository";
import type { IPostRepository } from "@/domain/repositories/IPostRepository";
import { createInstagramAdapter } from "@/infrastructure/externals/instagram/instagram-adapter";
import { ViralDetectionService } from "@/domain/services/ViralDetectionService";

export class CollectPostsUseCase {
  private viralDetectionService: ViralDetectionService;

  constructor(
    private profileRepository: IProfileRepository,
    private postRepository: IPostRepository
  ) {
    this.viralDetectionService = new ViralDetectionService();
  }

  async execute(profileId: string): Promise<void> {
    const profile = await this.profileRepository.findById(profileId);
    if (!profile || !profile.instagramUserId) {
      throw new Error("Profile not found");
    }

    const since = new Date();
    since.setHours(since.getHours() - 24);

    const instagramAdapter = createInstagramAdapter();
    const posts = await instagramAdapter.getRecentPosts(profile.instagramUserId, since);

    const averageEngagement = await this.postRepository.getAverageEngagement(profileId);

    for (const igPost of posts) {
      const existingPost = await this.postRepository.findByInstagramPostId(igPost.id);

      if (!existingPost) {
        const engagement = this.viralDetectionService.calculateEngagement(
          igPost.likesCount,
          igPost.commentsCount
        );

        const isViral = this.viralDetectionService.isPostViral(engagement, averageEngagement);

        await this.postRepository.create({
          profileId: profile.id,
          instagramPostId: igPost.id,
          caption: igPost.caption,
          mediaUrl: igPost.mediaUrl,
          mediaType: igPost.mediaType,
          permalink: igPost.permalink,
          timestamp: new Date(igPost.timestamp),
          likesCount: igPost.likesCount,
          commentsCount: igPost.commentsCount,
          engagement,
          isViral,
        });
      }
    }

    const newAverage = await this.postRepository.getAverageEngagement(profileId);
    await this.profileRepository.update(profileId, {
      averageEngagement: newAverage,
    });
  }
}
