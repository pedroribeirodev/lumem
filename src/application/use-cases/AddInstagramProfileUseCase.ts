import type { IProfileRepository } from "@/domain/repositories/IProfileRepository";
import type { InstagramProfile } from "@/domain/entities/InstagramProfile";
import { createInstagramAdapter } from "@/infrastructure/externals/instagram/instagram-adapter";

export interface AddInstagramProfileInput {
  userId: string;
  handle: string;
}

export class AddInstagramProfileUseCase {
  constructor(private profileRepository: IProfileRepository) {}

  async execute(input: AddInstagramProfileInput): Promise<InstagramProfile> {
    const existingProfile = await this.profileRepository.findByHandle(input.userId, input.handle);

    if (existingProfile) {
      throw new Error(`Profile @${input.handle} already exists`);
    }

    const instagramAdapter = createInstagramAdapter();
    const instagramProfile = await instagramAdapter.getProfile(input.handle);

    if (!instagramProfile) {
      throw new Error(`Instagram profile @${input.handle} not found`);
    }

    const profile = await this.profileRepository.create({
      userId: input.userId,
      handle: input.handle,
      instagramUserId: instagramProfile.id,
      averageEngagement: 0,
    });

    return profile;
  }
}
