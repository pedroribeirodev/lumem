import { describe, it, expect } from "vitest";
import { SentimentAnalysisService } from "@/domain/services/SentimentAnalysisService";

describe("SentimentAnalysisService", () => {
  const service = new SentimentAnalysisService();

  it("should detect positive sentiment", () => {
    const result = service.analyzeComment("This is great and amazing!");
    expect(result.sentiment).toBe("positive");
    expect(result.score).toBeGreaterThan(0.5);
  });

  it("should detect negative sentiment", () => {
    const result = service.analyzeComment("This is terrible and awful!");
    expect(result.sentiment).toBe("negative");
    expect(result.score).toBeLessThan(0.5);
  });

  it("should detect neutral sentiment", () => {
    const result = service.analyzeComment("This is a comment");
    expect(result.sentiment).toBe("neutral");
    expect(result.score).toBe(0.5);
  });

  it("should aggregate sentiment results", () => {
    const results = [
      { sentiment: "positive" as const, score: 0.8 },
      { sentiment: "positive" as const, score: 0.7 },
      { sentiment: "negative" as const, score: 0.3 },
    ];

    const aggregate = service.aggregateSentiment(results);
    expect(aggregate.positive).toBeCloseTo(66.67, 1);
    expect(aggregate.negative).toBeCloseTo(33.33, 1);
    expect(aggregate.averageScore).toBeCloseTo(0.6, 1);
  });
});
