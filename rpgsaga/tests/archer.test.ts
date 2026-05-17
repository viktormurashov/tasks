import { describe, expect, it } from "vitest";

import { Archer } from "../src/domain/Archer.js";

describe("Archer", () => {
  it("can use fire arrows only once per battle", () => {
    const archer = new Archer("Эльдар", 50, 10);
    archer.resetBattleState();
    expect(archer.canUseFireArrows()).toBe(true);
    archer.markFireArrowsUsed();
    expect(archer.canUseFireArrows()).toBe(false);
  });

  it("can use ice arrows twice per battle", () => {
    const archer = new Archer("Эльдар", 50, 10);
    archer.resetBattleState();
    expect(archer.canUseIceArrows()).toBe(true);
    archer.markIceArrowsUsed();
    expect(archer.canUseIceArrows()).toBe(true);
    archer.markIceArrowsUsed();
    expect(archer.canUseIceArrows()).toBe(false);
  });
});
