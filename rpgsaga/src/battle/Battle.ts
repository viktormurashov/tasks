import { Archer } from "../domain/Archer.js";
import type { Hero } from "../domain/Hero.js";
import { Knight } from "../domain/Knight.js";
import { Mage } from "../domain/Mage.js";
import type { Logger } from "../logging/Logger.js";
import type { IRandomProvider } from "../random/IRandomProvider.js";
import { BattleAction } from "./BattleAction.js";

export class Battle {
  constructor(
    private readonly first: Hero,
    private readonly second: Hero,
    private readonly logger: Logger,
    private readonly random: IRandomProvider,
  ) {}

  fight(): Hero {
    this.first.resetBattleState();
    this.second.resetBattleState();

    this.logger.log(
      `${this.first.DisplayLabel} vs ${this.second.DisplayLabel}`,
    );
    this.logger.logEmptyLine();

    let attacker = this.random.next() < 0.5 ? this.first : this.second;
    let defender = attacker === this.first ? this.second : this.first;

    while (this.first.IsAlive && this.second.IsAlive) {
      this.applyStartOfTurnEffects(attacker);
      if (!attacker.IsAlive) {
        break;
      }

      const action = this.pickAction(attacker);
      this.executeAction(attacker, defender, action);

      if (!defender.IsAlive) {
        this.logger.log(`${defender.DisplayLabel} погибает`);
        this.logger.logEmptyLine();
        break;
      }

      [attacker, defender] = [defender, attacker];
    }

    return this.first.IsAlive ? this.first : this.second;
  }

  private applyStartOfTurnEffects(hero: Hero): void {
    const { iceDamage, burnDamage } = hero.Effects.tickStartOfTurn();

    if (iceDamage > 0) {
      hero.receiveDamage(iceDamage);
      this.logger.log(
        `${hero.DisplayLabel} получает ${iceDamage} урона от ледяных стрел`,
      );
      if (!hero.IsAlive) {
        this.logger.log(`${hero.DisplayLabel} погибает`);
        this.logger.logEmptyLine();
      }
    }

    if (burnDamage > 0 && hero.IsAlive) {
      hero.receiveDamage(burnDamage);
      this.logger.log(
        `${hero.DisplayLabel} получает ${burnDamage} урона от огня`,
      );
      if (!hero.IsAlive) {
        this.logger.log(`${hero.DisplayLabel} погибает`);
        this.logger.logEmptyLine();
      }
    }
  }

  private pickAction(attacker: Hero): BattleAction {
    const options: BattleAction[] = [BattleAction.BasicAttack];

    if (this.canUseClassAbility(attacker)) {
      options.push(BattleAction.ClassAbility);
    }
    if (attacker.canUseIceArrows()) {
      options.push(BattleAction.IceArrows);
    }

    return this.random.pick(options);
  }

  private canUseClassAbility(attacker: Hero): boolean {
    if (attacker instanceof Archer) {
      return attacker.canUseFireArrows();
    }
    return true;
  }

  private executeAction(
    attacker: Hero,
    defender: Hero,
    action: BattleAction,
  ): void {
    switch (action) {
      case BattleAction.BasicAttack:
        this.performBasicAttack(attacker, defender);
        break;
      case BattleAction.ClassAbility:
        this.performClassAbility(attacker, defender);
        break;
      case BattleAction.IceArrows:
        this.performIceArrows(attacker, defender);
        break;
      default: {
        const exhaustive: never = action;
        return exhaustive;
      }
    }
  }

  private performBasicAttack(attacker: Hero, defender: Hero): void {
    this.dealDamage(attacker, defender, attacker.Strength);
  }

  private performClassAbility(attacker: Hero, defender: Hero): void {
    if (attacker instanceof Knight) {
      const damage = attacker.calculateRetributionDamage();
      this.dealDamage(attacker, defender, damage, attacker.getClassAbilityName());
      return;
    }

    if (attacker instanceof Mage) {
      attacker.activateEnchant();
      this.logger.log(
        `${attacker.DisplayLabel} использует (${attacker.getClassAbilityName()})`,
      );
      return;
    }

    if (attacker instanceof Archer) {
      attacker.markFireArrowsUsed();
      defender.Effects.applyBurn();
      this.logger.log(
        `${attacker.DisplayLabel} использует (${attacker.getClassAbilityName()}) против ${defender.DisplayLabel}`,
      );
      this.logger.log(
        `${defender.DisplayLabel} загорается и будет получать урон от огня`,
      );
    }
  }

  private performIceArrows(attacker: Hero, defender: Hero): void {
    attacker.markIceArrowsUsed();

    if (defender.isImmuneToIce()) {
      this.logger.log(
        `${attacker.DisplayLabel} использует (Ледяные стрелы), но ${defender.DisplayLabel} невосприимчив к льду`,
      );
      this.dealDamage(attacker, defender, attacker.Strength, "Ледяные стрелы");
      return;
    }

    defender.Effects.applyIce(1);
    this.dealDamage(attacker, defender, attacker.Strength, "Ледяные стрелы");
  }

  private dealDamage(
    attacker: Hero,
    defender: Hero,
    baseDamage: number,
    abilityName?: string,
  ): void {
    if (defender instanceof Mage && defender.tryConsumeEnchantBlock()) {
      this.logger.log(
        `${attacker.DisplayLabel} атакует ${defender.DisplayLabel}, но ${defender.DisplayLabel} пропускает урон (Заворожение)`,
      );
      return;
    }

    let damage = baseDamage + defender.Effects.getBurnBonusOnHit();

    if (damage <= 0) {
      return;
    }

    defender.receiveDamage(damage);

    if (abilityName) {
      this.logger.log(
        `${attacker.DisplayLabel} использует (${abilityName}) и наносит урон ${damage} противнику ${defender.DisplayLabel}`,
      );
    } else {
      this.logger.log(
        `${attacker.DisplayLabel} наносит урон ${damage} противнику ${defender.DisplayLabel}`,
      );
    }
  }
}
