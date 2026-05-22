import { Hero } from '../models/Hero';
import { Knight } from '../heroes/Knight';
import { Mage } from '../heroes/Mage';
import { Archer } from '../heroes/Archer';

export type HeroType = 'Knight' | 'Mage' | 'Archer';

export class HeroFactory {
    private static namesPool = ["Артур", "Эльдар", "Гэндальф", "Мерлин", "Робин", "Ланселот", "Леголас", "Вильямс"];

    // Метод 1: Создание точечного героя по параметрам
    public static createHero(type: HeroType, name: string, health: number, strength: number): Hero {
        switch (type) {
            case 'Knight': return new Knight(name, health, strength);
            case 'Mage': return new Mage(name, health, strength);
            case 'Archer': return new Archer(name, health, strength);
            default: throw new Error("Неизвестный класс героя");
        }
    }

    // Метод 2: Рандомайзер массива персонажей (только четное количество)
    public static createRandomParty(count: number): Hero[] {
        if (count % 2 !== 0) throw new Error("Количество участников турнира должно быть четным!");
        
        const party: Hero[] = [];
        const types: HeroType[] = ['Knight', 'Mage', 'Archer'];

        for (let i = 0; i < count; i++) {
            const randomType = types[Math.floor(Math.random() * types.length)];
            const randomName = this.namesPool[Math.floor(Math.random() * this.namesPool.length)] + ` #${i+1}`;
            
            // Генерируем статы: HP (80-140), Сила (12-25)
            const randomHP = Math.floor(Math.random() * 61) + 80;
            const randomStr = Math.floor(Math.random() * 14) + 12;

            party.push(this.createHero(randomType, randomName, randomHP, randomStr));
        }

        return party;
    }
}