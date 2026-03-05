import { describe, it, expect, beforeEach } from "vitest";
import { clearAllData, getCurrentUser, saveRegistration, getRegistration, isRegistered, getUserRegistrations } from "@/lib/storage";

describe("registration flow (storage)", () => {
  beforeEach(() => {
    clearAllData();
  });

  it("initializes a default user", () => {
    const user = getCurrentUser();
    expect(user).toBeTruthy();
    expect(user?.id).toBeDefined();
  });

  it("saves registration and prevents duplicates", () => {
    const user = getCurrentUser()!;
    const reg = { id: "r1", competitionId: "1", competitionSlug: "spell-bee-bangalore", userId: user.id, studentName: "Test Kid", grade: "4", school: "Demo", parentName: "Parent", phone: "123", email: "a@b.com", city: "X", registeredAt: new Date().toISOString(), unlocked: true, paymentStatus: "completed" };
    saveRegistration(reg as any);
    expect(isRegistered("1", user.id)).toBe(true);

    const fetched = getRegistration("1", user.id);
    expect(fetched?.studentName).toBe("Test Kid");

    // Save again with same user+competition should overwrite not duplicate
    const reg2 = { ...reg, studentName: "Test Kid 2" };
    saveRegistration(reg2 as any);
    const all = getUserRegistrations(user.id);
    const matches = all.filter(r => r.competitionId === "1");
    expect(matches.length).toBe(1);
    expect(getRegistration("1", user.id)?.studentName).toBe("Test Kid 2");
  });
});
