import { describe, it, expect } from "vitest";
import { ViralDetectionService } from "@/domain/services/ViralDetectionService";

describe("ViralDetectionService", () => {
  const service = new ViralDetectionService(2.5);

  it("should detect viral post when engagement exceeds threshold", () => {
    const result = service.isPostViral(250, 100);
    expect(result).toBe(true);
  });

  it("should not detect viral post when engagement is below threshold", () => {
    const result = service.isPostViral(200, 100);
    expect(result).toBe(false);
  });

  it("should calculate engagement correctly", () => {
    const engagement = service.calculateEngagement(100, 50);
    expect(engagement).toBe(150);
  });
});
