import { describe, expect, it } from "vitest";

import { Archer } from "../src/domain/Archer.js";
import { HeroFactory } from "../src/domain/factory/HeroFactory.js";
import { HeroType } from "../src/domain/HeroType.js";
import { Knight } from "../src/domain/Knight.js";
import { Mage } from "../src/domain/Mage.js";
import { SeededRandom } from "./helpers/SeededRandom.js";

describe("HeroFactory", () => {
  it("creates knight with given stats", () => {
    const hero = HeroFactory.create(HeroType.Knight, "Артур", 100, 20);
    expect(hero).toBeInstanceOf(Knight);
    expect(hero.Name).toBe("Артур");
    expect(hero.Health).toBe(100);
    expect(hero.Strength).toBe(20);
  });

  it("creates archer and mage", () => {
    expect(HeroFactory.create(HeroType.Archer, "A", 1, 1)).toBeInstanceOf(
      Archer,
    );
    expect(HeroFactory.create(HeroType.Mage, "M", 1, 1)).toBeInstanceOf(Mage);
  });

  it("createRandom returns requested count with unique names", () => {
    const heroes = HeroFactory.createRandom(
      4,
      ["a", "b", "c", "d"],
      new SeededRandom(1),
    );
    expect(heroes).toHaveLength(4);
    const names = new Set(heroes.map((h) => h.Name));
    expect(names.size).toBe(4);
  });
});
