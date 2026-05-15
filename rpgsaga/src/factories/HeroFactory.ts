import { Hero } from '../models/Hero';
import { Knight, Mage, Archer } from '../models/Heroes';

export class HeroFactory {
  private static names = ['Арагорн', 'Леголас', 'Гимли', 'Саурон', 'Фродо', 'Гэндальф'];

  // Метод 1: Конкретный герой
  public static createHero(type: string, name: string, hp: number, str: number): Hero {
    switch (type.toLowerCase()) {
      case 'knight': return new Knight(name, hp, str);
      case 'mage': return new Mage(name, hp, str);
      case 'archer': return new Archer(name, hp, str);
      default: throw new Error('Unknown hero type');
    }
  }

  // Метод 2: Рандомайзер массива (как просили в доп. требованиях)
  public static createRandomArmy(count: number): Hero[] {
    const army: Hero[] = [];
    const types = ['knight', 'mage', 'archer'];
    for (let i = 0; i < count; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const name = this.names[Math.floor(Math.random() * this.names.length)] + ` ${i + 1}`;
      const hp = Math.floor(Math.random() * 50) + 50; // 50-100
      const str = Math.floor(Math.random() * 10) + 10; // 10-20
      army.push(this.createHero(type, name, hp, str));
    }
    return army;
  }
}