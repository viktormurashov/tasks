import { describe, expect, it } from "vitest";

import { Game } from "../src/game/Game.js";
import { Logger } from "../src/logging/Logger.js";
import { SeededRandom } from "./helpers/SeededRandom.js";

describe("Game", () => {
  it("requires even player count", () => {
    expect(
      () =>
        new Game(3, ["a", "b", "c", "d"], new SeededRandom(1), new Logger()),
    ).toThrow(/even/i);
  });

  it("produces a single champion", () => {
    const logger = new Logger();
    const champion = new Game(
      4,
      ["Эльдар", "Артур", "Гэндальф", "Вильямс"],
      new SeededRandom(99),
      logger,
    ).play();

    expect(champion.IsAlive).toBe(true);
    expect(
      logger.getLines().some((line) => line.startsWith("Кон 1.")),
    ).toBe(true);
    expect(
      logger.getLines().some((line) => line.includes("Победитель турнира")),
    ).toBe(true);
  });
});
