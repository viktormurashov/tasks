import { HeroFactory } from '../factory/HeroFactory';
import { DamageInfo, DamageType } from '../models/DamageInfo';
import { Logger } from '../core/Logger';

const dummyLogger = new Logger(); // Создаем пустой логгер для тестов

describe('Тестирование базовой логики Героев и Фабрики', () => {
    
    test('Фабрика должна корректно создавать конкретный тип героя', () => {
        const knight = HeroFactory.createHero('Knight', 'Тест-Рыцарь', 100, 20);
        expect(knight.className).toBe('Knight');
        expect(knight.health).toBe(100);
        expect(knight.strength).toBe(20);
    });

    test('Фабрика должна генерировать четную случайную партию', () => {
        const party = HeroFactory.createRandomParty(6);
        expect(party.length).toBe(6);
        expect(party[0]).toBeDefined();
    });

    test('Инкапсулированный метод получения урона должен уменьшать здоровье', () => {
        const mage = HeroFactory.createHero('Mage', 'Маг', 50, 10);
        mage.takeDamage(new DamageInfo(20, DamageType.Physical), dummyLogger);
        expect(mage.health).toBe(30);
    });

    test('Маг должен обладать иммунитетом к ледяному типу урона', () => {
        const mage = HeroFactory.createHero('Mage', 'Иммунный Маг', 50, 10);
        mage.takeDamage(new DamageInfo(20, DamageType.Ice), dummyLogger);
        expect(mage.health).toBe(50); // Здоровье не изменилось!
    });
});