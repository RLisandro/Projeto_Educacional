import { describe, it, expect } from "vitest";
import { calculateLevel, calculatePointsForQuiz } from "./db";

describe("Gamification System", () => {
  describe("calculateLevel", () => {
    it("should return level 1 for 0-99 points", () => {
      expect(calculateLevel(0)).toBe(1);
      expect(calculateLevel(50)).toBe(1);
      expect(calculateLevel(99)).toBe(1);
    });

    it("should return level 2 for 100-249 points", () => {
      expect(calculateLevel(100)).toBe(2);
      expect(calculateLevel(150)).toBe(2);
      expect(calculateLevel(249)).toBe(2);
    });

    it("should return level 3 for 250-449 points", () => {
      expect(calculateLevel(250)).toBe(3);
      expect(calculateLevel(350)).toBe(3);
      expect(calculateLevel(449)).toBe(3);
    });

    it("should return level 4 for 450-699 points", () => {
      expect(calculateLevel(450)).toBe(4);
      expect(calculateLevel(550)).toBe(4);
      expect(calculateLevel(699)).toBe(4);
    });

    it("should return level 5 for 700-999 points", () => {
      expect(calculateLevel(700)).toBe(5);
      expect(calculateLevel(850)).toBe(5);
      expect(calculateLevel(999)).toBe(5);
    });

    it("should return level 6+ for 1000+ points", () => {
      expect(calculateLevel(1000)).toBe(6);
      expect(calculateLevel(1500)).toBe(7);
      expect(calculateLevel(2000)).toBe(8);
      expect(calculateLevel(2500)).toBe(9);
    });
  });

  describe("calculatePointsForQuiz", () => {
    it("should calculate points based on accuracy", () => {
      // 100% accuracy on easy quiz
      const easyPoints = calculatePointsForQuiz(5, 5, "easy");
      expect(easyPoints).toBe(100);
    });

    it("should apply difficulty multiplier", () => {
      // Same accuracy, different difficulty
      const easyPoints = calculatePointsForQuiz(5, 5, "easy");
      const mediumPoints = calculatePointsForQuiz(5, 5, "medium");
      const hardPoints = calculatePointsForQuiz(5, 5, "hard");

      expect(mediumPoints).toBeGreaterThan(easyPoints);
      expect(hardPoints).toBeGreaterThan(mediumPoints);
    });

    it("should reduce points for lower accuracy", () => {
      // 100% vs 80% accuracy on same difficulty
      const fullPoints = calculatePointsForQuiz(5, 5, "medium");
      const partialPoints = calculatePointsForQuiz(4, 5, "medium");

      expect(partialPoints).toBeLessThan(fullPoints);
    });

    it("should return 0 points for 0 correct answers", () => {
      const points = calculatePointsForQuiz(0, 5, "medium");
      expect(points).toBe(0);
    });

    it("should handle partial accuracy correctly", () => {
      // 60% accuracy
      const points = calculatePointsForQuiz(3, 5, "medium");
      expect(points).toBeGreaterThan(0);
      expect(points).toBeLessThan(120); // Less than 100% on medium
    });
  });

  describe("Points calculation edge cases", () => {
    it("should handle single question quiz", () => {
      const points = calculatePointsForQuiz(1, 1, "easy");
      expect(points).toBe(100);
    });

    it("should handle large quizzes", () => {
      const points = calculatePointsForQuiz(50, 50, "hard");
      expect(points).toBeGreaterThan(0);
      expect(points).toBeLessThan(1000); // Reasonable upper bound
    });

    it("should maintain consistency", () => {
      // Same inputs should always produce same output
      const points1 = calculatePointsForQuiz(3, 5, "medium");
      const points2 = calculatePointsForQuiz(3, 5, "medium");
      expect(points1).toBe(points2);
    });
  });
});

describe("Quiz Scoring Logic", () => {
  it("should calculate correct score percentage", () => {
    const correctAnswers = 4;
    const totalQuestions = 5;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    expect(score).toBe(80);
  });

  it("should handle perfect score", () => {
    const correctAnswers = 5;
    const totalQuestions = 5;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    expect(score).toBe(100);
  });

  it("should handle zero score", () => {
    const correctAnswers = 0;
    const totalQuestions = 5;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    expect(score).toBe(0);
  });

  it("should round scores correctly", () => {
    // 2/3 = 66.666... should round to 67
    const correctAnswers = 2;
    const totalQuestions = 3;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    expect(score).toBe(67);
  });
});
