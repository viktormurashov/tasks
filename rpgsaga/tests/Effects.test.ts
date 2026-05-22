import { HeroFactory } from '../factory/HeroFactory';
import { DamageInfo, DamageType } from '../models/DamageInfo';
import { IceEffect } from '../effects/IceEffect';
import { Logger } from '../core/Logger';

const dummyLogger = new Logger();

describe('Тестирование механики Баффов и Дебаффов', () => {

    test('Эффект обморожения должен наносить урон при вызове processEffects', () => {
        const knight = HeroFactory.createHero('Knight', 'Рыцарь', 100, 15);
        
        // Вешаем ледяную стрелу на Рыцаря (базовый урон эффекта = 3)
        knight.takeDamage(new DamageInfo(0, DamageType.Ice, new IceEffect()), dummyLogger);
        
        // Симулируем начало хода
        knight.processEffects(dummyLogger);
        expect(knight.health).toBe(97); // 100 - 3 урона
    });

    test('Эффект обморожения должен суммировать стаки и увеличивать урон', () => {
        const archer = HeroFactory.createHero('Archer', 'Лучник', 100, 15);
        
        // Попадаем ледяной стрелой дважды
        const ice = new IceEffect();
        archer.takeDamage(new DamageInfo(0, DamageType.Ice, ice), dummyLogger);
        archer.takeDamage(new DamageInfo(0, DamageType.Ice, ice), dummyLogger);

        // На первом ходу урон должен быть удвоенным (3 * 2 стака = 6)
        archer.processEffects(dummyLogger);
        expect(archer.health).toBe(94); // 100 - 6 урона
    });
});