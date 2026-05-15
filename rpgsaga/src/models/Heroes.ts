import { Hero } from './Hero';
import { Logger } from '../utils/Logger';
import { BurningEffect } from '../effects/Effect';

export class Knight extends Hero {
  public get className(): string { return 'Рыцарь'; }

  public useSpecialAbility(target: Hero): void {
    // Удар возмездия: +30% к текущей силе рыцаря
    const bonusDamage = Math.round(this.strength * 1.3);
    Logger.log(`(${this.className}) ${this.name} использует [Удар возмездия] и наносит повышенный урон ${bonusDamage} противнику (${target.className}) ${target.name}`);
    target.takeDamage(bonusDamage);
  }
}

export class Mage extends Hero {
  public get className(): string { return 'Маг'; }

  public useSpecialAbility(target: Hero): void {
    Logger.log(`(${this.className}) ${this.name} использует [Заворожение] на (${target.className}) ${target.name}!`);
    target.skipNextTurn = true;
    // Опционально: Очищение себя от негативных эффектов (соответствие доп. требованиям)
    if (this._effects.length > 0) {
      this._effects = [];
      Logger.log(` -> Маг ${this.name} полностью исцеляет себя от всех негативных эффектов!`);
    }
  }
}

export class Archer extends Hero {
  private fireArrowUsed: boolean = false;

  constructor(name: string, health: number, strength: number) {
    super(name, health, strength);
    this.iceArrowsLeft = 2; // Лучник может использовать ледяные стрелы 2 раза за бой
  }

  public get className(): string { return 'Лучник'; }

  public useSpecialAbility(target: Hero): void {
    if (this.fireArrowUsed) {
      this.attack(target); // Если уже использовано, просто атакует
      return;
    }
    this.fireArrowUsed = true;
    Logger.log(`(${this.className}) ${this.name} использует [Огненные стрелы] на (${target.className}) ${target.name}`);
    // При использовании способности лучник сам урон не наносит, но поджигает врага навсегда
    target.addEffect(new BurningEffect());
  }
}