import { Battle } from "../battle/Battle.js";
import type { Hero } from "../domain/Hero.js";
import { HeroFactory } from "../domain/factory/HeroFactory.js";
import type { Logger } from "../logging/Logger.js";
import type { IRandomProvider } from "../random/IRandomProvider.js";

export class Game {
  constructor(
    private readonly playerCount: number,
    private readonly heroNames: readonly string[],
    private readonly random: IRandomProvider,
    private readonly logger: Logger,
  ) {
    if (playerCount < 2) {
      throw new Error("At least 2 players are required");
    }
    if (playerCount % 2 !== 0) {
      throw new Error("Player count must be even");
    }
    if (heroNames.length < playerCount) {
      throw new Error("Not enough names for all players");
    }
  }

  play(): Hero {
    let participants = HeroFactory.createRandom(
      this.playerCount,
      this.heroNames,
      this.random,
    );

    let round = 1;

    while (participants.length > 1) {
      this.logger.log(`Кон ${round}.`);
      this.logger.logEmptyLine();

      const shuffled = this.random.shuffle(participants);
      const winners: Hero[] = [];

      for (let i = 0; i < shuffled.length; i += 2) {
        const left = shuffled[i]!;
        const right = shuffled[i + 1]!;
        const battle = new Battle(left, right, this.logger, this.random);
        winners.push(battle.fight());
      }

      for (const hero of participants) {
        hero.clearTournamentRoundEffects();
      }

      participants = winners;
      round += 1;
    }

    const champion = participants[0]!;
    this.logger.log(`Победитель турнира: ${champion.DisplayLabel}`);
    return champion;
  }
}
