const ICE_DOT_PER_STACK = 2;
const ICE_DURATION_TURNS = 3;
const BURN_DAMAGE_PER_TURN = 2;

export class EffectManager {
  private burnActive = false;
  private iceStacks = 0;
  private iceTurnsRemaining = 0;

  applyBurn(): void {
    this.burnActive = true;
  }

  applyIce(stacks = 1): void {
    this.iceStacks += stacks;
    this.iceTurnsRemaining = ICE_DURATION_TURNS;
  }

  hasBurn(): boolean {
    return this.burnActive;
  }

  tickStartOfTurn(): { iceDamage: number; burnDamage: number } {
    let iceDamage = 0;
    let burnDamage = 0;

    if (this.iceTurnsRemaining > 0 && this.iceStacks > 0) {
      iceDamage = ICE_DOT_PER_STACK * this.iceStacks;
      this.iceTurnsRemaining -= 1;
      if (this.iceTurnsRemaining <= 0) {
        this.iceStacks = 0;
      }
    }

    if (this.burnActive) {
      burnDamage = BURN_DAMAGE_PER_TURN;
    }

    return { iceDamage, burnDamage };
  }

  getBurnBonusOnHit(): number {
    return this.burnActive ? BURN_DAMAGE_PER_TURN : 0;
  }

  clearTournamentRoundEffects(): void {
    this.burnActive = false;
  }

  resetBattleEffects(): void {
    this.iceStacks = 0;
    this.iceTurnsRemaining = 0;
  }
}
