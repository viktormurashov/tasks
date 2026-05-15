import { Hero } from '../models/Hero';
import { Logger } from '../utils/Logger';

export class Game {
  constructor(private heroes: Hero[]) {}

  public start() {
    let round = 1;
    while (this.heroes.length > 1) {
      Logger.log(`--- Кон ${round} ---`);
      const winners: Hero[] = [];
      
      for (let i = 0; i < this.heroes.length; i += 2) {
        winners.push(this.duel(this.heroes[i], this.heroes[i+1]));
      }
      this.heroes = winners;
      round++;
    }
    Logger.log(`ПОБЕДИТЕЛЬ ТУРНИРА: ${this.heroes[0].name}`);
  }

  private duel(h1: Hero, h2: Hero): Hero {
    Logger.log(`${h1.name} vs ${h2.name}`);
    while (h1.isAlive && h2.isAlive) {
      this.turn(h1, h2);
      if (h2.isAlive) this.turn(h2, h1);
    }
    const winner = h1.isAlive ? h1 : h2;
    Logger.log(`${winner.name} победил в дуэли!`);
    return winner;
  }

  private turn(attacker: Hero, defender: Hero) {
    attacker.processTurnEffects();
    if (!attacker.isAlive) return;

    if (attacker.skipNextTurn) {
      Logger.log(`${attacker.name} пропускает ход!`);
      attacker.skipNextTurn = false;
      return;
    }

    // Случайный выбор: 70% обычная атака, 20% спец, 10% ледяная стрела
    const rand = Math.random();
    if (rand < 0.7) attacker.attack?.(defender); // если добавишь метод attack в Hero
    else if (rand < 0.9) attacker.useSpecialAbility(defender);
    else attacker.useIceArrow(defender);
  }
}