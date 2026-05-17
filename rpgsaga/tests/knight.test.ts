import { describe, expect, it } from "vitest";

import { Knight } from "../src/domain/Knight.js";

describe("Knight", () => {
  it("retribution adds 30% of strength", () => {
    const knight = new Knight("Артур", 100, 20);
    expect(knight.calculateRetributionDamage()).toBe(26);
  });
});
