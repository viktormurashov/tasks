import { EffectManager } from "./effects/EffectManager.js";
import { HeroType } from "./HeroType.js";

export abstract class Hero {
  private health: number;
  private readonly strengthValue: number;
  private readonly heroName: string;
  private readonly heroType: HeroType;
  private readonly effectManager = new EffectManager();
  private iceArrowsUsed = 0;
  private readonly maxIceArrowsUses: number;

  protected constructor(
    type: HeroType,
    name: string,
    health: number,
    strength: number,
    maxIceArrowsUses = 1,
  ) {
    this.heroType = type;
    this.heroName = name;
    this.health = health;
    this.strengthValue = strength;
    this.maxIceArrowsUses = maxIceArrowsUses;
  }

  get Name(): string {
    return this.heroName;
  }

  get Health(): number {
    return this.health;
  }

  get Strength(): number {
    return this.strengthValue;
  }

  get Type(): HeroType {
    return this.heroType;
  }

  get IsAlive(): boolean {
    return this.health > 0;
  }

  get DisplayLabel(): string {
    return `(${this.heroType}) ${this.heroName}`;
  }

  get Effects(): EffectManager {
    return this.effectManager;
  }

  isImmuneToIce(): boolean {
    return false;
  }

  canUseIceArrows(): boolean {
    return this.iceArrowsUsed < this.maxIceArrowsUses;
  }

  markIceArrowsUsed(): void {
    this.iceArrowsUsed += 1;
  }

  resetBattleState(): void {
    this.iceArrowsUsed = 0;
    this.effectManager.resetBattleEffects();
    this.onBattleStart();
  }

  clearTournamentRoundEffects(): void {
    this.effectManager.clearTournamentRoundEffects();
  }

  receiveDamage(amount: number): void {
    if (amount <= 0) {
      return;
    }
    this.health = Math.max(0, this.health - amount);
  }

  protected abstract onBattleStart(): void;

  abstract getClassAbilityName(): string;
}
