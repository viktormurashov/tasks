import { Hero } from "./Hero.js";
import { HeroType } from "./HeroType.js";

export class Archer extends Hero {
  private fireArrowsUsed = false;

  constructor(name: string, health: number, strength: number) {
    super(HeroType.Archer, name, health, strength, 2);
  }

  protected onBattleStart(): void {
    this.fireArrowsUsed = false;
  }

  getClassAbilityName(): string {
    return "Огненные стрелы";
  }

  canUseFireArrows(): boolean {
    return !this.fireArrowsUsed;
  }

  markFireArrowsUsed(): void {
    this.fireArrowsUsed = true;
  }
}
