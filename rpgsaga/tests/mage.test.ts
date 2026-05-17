import { describe, expect, it } from "vitest";

import { Mage } from "../src/domain/Mage.js";

describe("Mage", () => {
  it("is immune to ice", () => {
    const mage = new Mage("Гэндальф", 50, 10);
    expect(mage.isImmuneToIce()).toBe(true);
  });
});
