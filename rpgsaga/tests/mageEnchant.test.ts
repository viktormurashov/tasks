import { describe, expect, it } from "vitest";

import { Mage } from "../src/domain/Mage.js";

describe("Mage enchant", () => {
  it("blocks one incoming hit per activation", () => {
    const mage = new Mage("Гэндальф", 50, 10);
    mage.resetBattleState();
    mage.activateEnchant();
    expect(mage.tryConsumeEnchantBlock()).toBe(true);
    expect(mage.tryConsumeEnchantBlock()).toBe(false);
  });

  it("resets enchant on tournament round", () => {
    const mage = new Mage("Гэндальф", 50, 10);
    mage.activateEnchant();
    mage.clearTournamentRoundEffects();
    expect(mage.tryConsumeEnchantBlock()).toBe(false);
  });
});
