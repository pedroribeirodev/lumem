import type { InstagramProfile } from "@/domain/entities/InstagramProfile";
import type { ProfileDTO } from "@/application/dto/ProfileDTO";

export class ProfileMapper {
  static toDTO(profile: InstagramProfile, postsCount: number, viralPostsCount: number): ProfileDTO {
    return {
      id: profile.id,
      handle: profile.handle,
      averageEngagement: profile.averageEngagement,
      postsCount,
      viralPostsCount,
    };
  }
}
