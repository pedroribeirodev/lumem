import { Engagement } from "@/domain/value-objects/Engagement";

export class ViralDetectionService {
  private readonly viralThreshold: number;

  constructor(viralThreshold: number = 2.5) {
    this.viralThreshold = viralThreshold;
  }

  isPostViral(postEngagement: number, profileAverageEngagement: number): boolean {
    if (profileAverageEngagement <= 0) return false;
    return postEngagement >= profileAverageEngagement * this.viralThreshold;
  }

  calculateEngagement(likes: number, comments: number): number {
    const engagement = new Engagement(likes, comments);
    return engagement.total;
  }
}
