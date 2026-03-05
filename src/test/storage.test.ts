import { describe, it, expect, beforeEach } from "vitest";
import { getAllWords, saveWord, deleteWord, getWordsByGrade, getWordsForRound, getLeaderboard, saveLeaderboardEntry, getLeaderboardForGrade, clearAllData } from "@/lib/storage";

describe("storage: words & leaderboard", () => {
  beforeEach(() => {
    clearAllData();
  });

  it("seeds default words and can fetch them", () => {
    const all = getAllWords();
    expect(all.length).toBeGreaterThan(0);
  });

  it("can save and delete a word", () => {
    const w = { id: "test-w-1", word: "banana", gradeLevel: "1-2", meaning: "fruit", exampleSentence: "I ate a banana.", difficultyLevel: "easy", pronunciationAudioURL: null };
    saveWord(w);
    const all = getAllWords();
    expect(all.find((x: any) => x.id === w.id)).toBeTruthy();

    deleteWord(w.id);
    const after = getAllWords();
    expect(after.find((x: any) => x.id === w.id)).toBeFalsy();
  });

  it("filters by grade and returns words for round", () => {
    const g = "3-5";
    const words = getWordsByGrade(g);
    expect(words.every((w: any) => w.gradeLevel === g)).toBe(true);

    const round = getWordsForRound(g, 2);
    expect(round.length).toBeLessThanOrEqual(2);
    expect(round.every((w: any) => w.gradeLevel === g)).toBe(true);
  });

  it("can save leaderboard entries and query sorted results", () => {
    const now = new Date().toISOString();
    saveLeaderboardEntry({ id: "e1", competitionId: "1", userId: "u1", studentName: "A", grade: "3", score: 20, completionTimeMs: 5000, recordedAt: now });
    saveLeaderboardEntry({ id: "e2", competitionId: "1", userId: "u2", studentName: "B", grade: "3", score: 25, completionTimeMs: 8000, recordedAt: now });
    saveLeaderboardEntry({ id: "e3", competitionId: "1", userId: "u3", studentName: "C", grade: "3", score: 25, completionTimeMs: 4000, recordedAt: now });

    const list = getLeaderboardForGrade("1", "3");
    expect(list.length).toBe(3);
    // First should be e3 (score 25, faster than e2)
    expect(list[0].id).toBe("e3");
    expect(list[1].id).toBe("e2");
    expect(list[2].id).toBe("e1");
  });
});
