import { Logger } from '../utils/Logger';
export interface Effect {
  readonly name: string;
  duration: number;
  applyTick(hero: any): void;
}

export class BurningEffect implements Effect {
  readonly name = 'Горение';
  constructor(public duration: number = Infinity) {}

  applyTick(hero: any): void {
    Logger.log(` -> эффект [Горение]: ${hero.name} теряет 2 HP от огня.`);
    hero.reduceHealthDirectly(2);
  }
}

export class FreezingEffect implements Effect {
  readonly name = 'Обморожение';
  constructor(public duration: number = 3, public extraDamage: number = 2) {}

  applyTick(hero: any): void {
    Logger.log(` -> эффект [Обморожение]: ${hero.name} получает ${this.extraDamage} доп. урона.`);
    hero.reduceHealthDirectly(this.extraDamage);
    this.duration--;
  }
}