import type { SentimentType } from "@/domain/entities/SentimentAnalysis";

export interface SentimentResult {
  sentiment: SentimentType;
  score: number;
}

export class SentimentAnalysisService {
  analyzeComment(text: string): SentimentResult {
    const lowerText = text.toLowerCase();

    const positiveWords = [
      "great",
      "love",
      "amazing",
      "awesome",
      "excellent",
      "fantastic",
      "wonderful",
    ];
    const negativeWords = ["bad", "terrible", "awful", "hate", "horrible", "poor", "worst"];

    let positiveCount = 0;
    let negativeCount = 0;

    positiveWords.forEach((word) => {
      if (lowerText.includes(word)) positiveCount++;
    });

    negativeWords.forEach((word) => {
      if (lowerText.includes(word)) negativeCount++;
    });

    if (positiveCount > negativeCount) {
      return {
        sentiment: "positive",
        score: Math.min(0.5 + positiveCount * 0.15, 1.0),
      };
    } else if (negativeCount > positiveCount) {
      return {
        sentiment: "negative",
        score: Math.max(0.5 - negativeCount * 0.15, 0.0),
      };
    }

    return {
      sentiment: "neutral",
      score: 0.5,
    };
  }

  analyzeBatch(comments: string[]): SentimentResult[] {
    return comments.map((comment) => this.analyzeComment(comment));
  }

  aggregateSentiment(results: SentimentResult[]): {
    positive: number;
    neutral: number;
    negative: number;
    averageScore: number;
  } {
    const total = results.length;
    if (total === 0) {
      return { positive: 0, neutral: 0, negative: 0, averageScore: 0.5 };
    }

    const counts = {
      positive: results.filter((r) => r.sentiment === "positive").length,
      neutral: results.filter((r) => r.sentiment === "neutral").length,
      negative: results.filter((r) => r.sentiment === "negative").length,
    };

    const averageScore = results.reduce((sum, r) => sum + r.score, 0) / total;

    return {
      positive: (counts.positive / total) * 100,
      neutral: (counts.neutral / total) * 100,
      negative: (counts.negative / total) * 100,
      averageScore,
    };
  }
}
