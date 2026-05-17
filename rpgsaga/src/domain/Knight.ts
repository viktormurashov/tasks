import { Hero } from "./Hero.js";
import { HeroType } from "./HeroType.js";

export class Knight extends Hero {
  constructor(name: string, health: number, strength: number) {
    super(HeroType.Knight, name, health, strength, 1);
  }

  protected onBattleStart(): void {
    // no battle-local state
  }

  getClassAbilityName(): string {
    return "Удар возмездия";
  }

  calculateRetributionDamage(): number {
    const bonus = Math.floor(this.Strength * 0.3);
    return this.Strength + bonus;
  }
}
