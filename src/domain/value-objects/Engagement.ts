export class Engagement {
  constructor(
    public readonly likes: number,
    public readonly comments: number
  ) {
    if (likes < 0 || comments < 0) {
      throw new Error("Engagement metrics cannot be negative");
    }
  }

  get total(): number {
    return this.likes + this.comments;
  }

  calculateRate(followers: number): number {
    if (followers <= 0) return 0;
    return (this.total / followers) * 100;
  }

  isViralComparedTo(averageEngagement: number, threshold: number = 2.5): boolean {
    if (averageEngagement <= 0) return false;
    return this.total >= averageEngagement * threshold;
  }
}
