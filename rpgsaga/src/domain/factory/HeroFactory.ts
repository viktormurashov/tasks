import { Archer } from "../Archer.js";
import type { Hero } from "../Hero.js";
import { HeroType } from "../HeroType.js";
import { Knight } from "../Knight.js";
import { Mage } from "../Mage.js";
import type { IRandomProvider } from "../../random/IRandomProvider.js";

const HERO_TYPES: readonly HeroType[] = [
  HeroType.Knight,
  HeroType.Archer,
  HeroType.Mage,
];

export class HeroFactory {
  static create(
    type: HeroType,
    name: string,
    health: number,
    strength: number,
  ): Hero {
    switch (type) {
      case HeroType.Knight:
        return new Knight(name, health, strength);
      case HeroType.Archer:
        return new Archer(name, health, strength);
      case HeroType.Mage:
        return new Mage(name, health, strength);
      default: {
        const exhaustive: never = type;
        return exhaustive;
      }
    }
  }

  static createRandom(
    count: number,
    names: readonly string[],
    random: IRandomProvider,
    healthRange: readonly [number, number] = [50, 100],
    strengthRange: readonly [number, number] = [5, 25],
  ): Hero[] {
    if (count <= 0) {
      throw new Error("Count must be positive");
    }
    if (names.length < count) {
      throw new Error("Not enough unique names for heroes");
    }

    const availableNames = random.shuffle(names).slice(0, count);
    const heroes: Hero[] = [];

    for (let i = 0; i < count; i++) {
      const type = random.pick(HERO_TYPES);
      const health = random.nextInt(healthRange[0], healthRange[1]);
      const strength = random.nextInt(strengthRange[0], strengthRange[1]);
      heroes.push(this.create(type, availableNames[i]!, health, strength));
    }

    return heroes;
  }
}
