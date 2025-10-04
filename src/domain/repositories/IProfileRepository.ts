import type { InstagramProfile } from "@/domain/entities/InstagramProfile";

export interface IProfileRepository {
  findById(id: string): Promise<InstagramProfile | null>;
  findByUserId(userId: string): Promise<InstagramProfile[]>;
  findByHandle(userId: string, handle: string): Promise<InstagramProfile | null>;
  create(
    profile: Omit<InstagramProfile, "id" | "createdAt" | "updatedAt">
  ): Promise<InstagramProfile>;
  update(id: string, data: Partial<InstagramProfile>): Promise<InstagramProfile>;
  delete(id: string): Promise<void>;
}
