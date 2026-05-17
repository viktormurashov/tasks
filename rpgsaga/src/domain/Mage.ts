import { Hero } from "./Hero.js";
import { HeroType } from "./HeroType.js";

export class Mage extends Hero {
  private enchantActive = false;

  constructor(name: string, health: number, strength: number) {
    super(HeroType.Mage, name, health, strength, 1);
  }

  protected onBattleStart(): void {
    this.enchantActive = false;
  }

  activateEnchant(): void {
    this.enchantActive = true;
  }

  tryConsumeEnchantBlock(): boolean {
    if (!this.enchantActive) {
      return false;
    }
    this.enchantActive = false;
    return true;
  }

  getClassAbilityName(): string {
    return "Заворожение";
  }

  override isImmuneToIce(): boolean {
    return true;
  }

  override clearTournamentRoundEffects(): void {
    super.clearTournamentRoundEffects();
    this.enchantActive = false;
  }
}
