import { describe, expect, it } from "vitest";

import { EffectManager } from "../src/domain/effects/EffectManager.js";

describe("EffectManager", () => {
  it("stacks ice damage over turns", () => {
    const effects = new EffectManager();
    effects.applyIce(1);
    effects.applyIce(1);
    expect(effects.tickStartOfTurn().iceDamage).toBe(4);
    expect(effects.tickStartOfTurn().iceDamage).toBe(4);
    expect(effects.tickStartOfTurn().iceDamage).toBe(4);
    expect(effects.tickStartOfTurn().iceDamage).toBe(0);
  });

  it("adds burn bonus on hit", () => {
    const effects = new EffectManager();
    effects.applyBurn();
    expect(effects.getBurnBonusOnHit()).toBe(2);
    effects.clearTournamentRoundEffects();
    expect(effects.getBurnBonusOnHit()).toBe(0);
  });
});
