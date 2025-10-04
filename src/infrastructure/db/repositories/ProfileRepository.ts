import type { IProfileRepository } from "@/domain/repositories/IProfileRepository";
import type { InstagramProfile } from "@/domain/entities/InstagramProfile";
import { prisma } from "@/infrastructure/db/prisma";

type PrismaProfileArray = Awaited<ReturnType<typeof prisma.instagramProfile.findMany>>;
type PrismaProfile = PrismaProfileArray[number];

export class ProfileRepository implements IProfileRepository {
  private toDomain(prismaProfile: PrismaProfile): InstagramProfile {
    return {
      id: prismaProfile.id,
      userId: prismaProfile.userId,
      handle: prismaProfile.handle,
      instagramUserId: prismaProfile.instagramUserId ?? undefined,
      averageEngagement: prismaProfile.averageEngagement,
      createdAt: prismaProfile.createdAt,
      updatedAt: prismaProfile.updatedAt,
    };
  }

  async findById(id: string): Promise<InstagramProfile | null> {
    const profile = await prisma.instagramProfile.findUnique({
      where: { id },
    });
    return profile ? this.toDomain(profile) : null;
  }

  async findByUserId(userId: string): Promise<InstagramProfile[]> {
    const profiles = await prisma.instagramProfile.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return profiles.map((profile) => this.toDomain(profile));
  }

  async findByHandle(userId: string, handle: string): Promise<InstagramProfile | null> {
    const profile = await prisma.instagramProfile.findUnique({
      where: {
        userId_handle: {
          userId,
          handle,
        },
      },
    });
    return profile ? this.toDomain(profile) : null;
  }

  async create(
    profile: Omit<InstagramProfile, "id" | "createdAt" | "updatedAt">
  ): Promise<InstagramProfile> {
    const created = await prisma.instagramProfile.create({
      data: {
        userId: profile.userId,
        handle: profile.handle,
        instagramUserId: profile.instagramUserId ?? null,
        averageEngagement: profile.averageEngagement,
      },
    });
    return this.toDomain(created);
  }

  async update(id: string, data: Partial<InstagramProfile>): Promise<InstagramProfile> {
    const updateData: Record<string, unknown> = {};
    if (data.userId !== undefined) updateData.userId = data.userId;
    if (data.handle !== undefined) updateData.handle = data.handle;
    if (data.instagramUserId !== undefined) updateData.instagramUserId = data.instagramUserId ?? null;
    if (data.averageEngagement !== undefined) updateData.averageEngagement = data.averageEngagement;

    const updated = await prisma.instagramProfile.update({
      where: { id },
      data: updateData,
    });
    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.instagramProfile.delete({
      where: { id },
    });
  }
}
