import { describe, expect, it } from "vitest";

import { Battle } from "../src/battle/Battle.js";
import { Knight } from "../src/domain/Knight.js";
import { Mage } from "../src/domain/Mage.js";
import { Logger } from "../src/logging/Logger.js";
import { SeededRandom } from "./helpers/SeededRandom.js";

describe("Battle", () => {
  it("ends with one winner", () => {
    const knight = new Knight("Артур", 10, 50);
    const mage = new Mage("Гэндальф", 10, 1);
    const logger = new Logger();
    const winner = new Battle(
      knight,
      mage,
      logger,
      new SeededRandom(42),
    ).fight();

    expect(winner.IsAlive).toBe(true);
    expect(knight.IsAlive || mage.IsAlive).toBe(true);
    expect(logger.getLines().length).toBeGreaterThan(0);
  });

  it("logs matchup line", () => {
    const knight = new Knight("Артур", 100, 10);
    const mage = new Mage("Гэндальф", 100, 5);
    const logger = new Logger();
    new Battle(knight, mage, logger, new SeededRandom(7)).fight();

    expect(logger.getLines()[0]).toContain("vs");
  });
});
