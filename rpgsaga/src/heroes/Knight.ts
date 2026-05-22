import { Hero } from '../models/Hero';
import { Logger } from '../core/Logger';
import { DamageInfo, DamageType } from '../models/DamageInfo';
import { IceEffect } from '../effects/IceEffect';

export class Knight extends Hero {
    private usedVengeance = false;

    public takeTurn(target: Hero, logger: Logger): void {
        const choice = Math.random();

        // 1. Проверяем Ледяные стрелы (доступно всем 1 раз)
        if (this.iceArrowsLeft > 0 && choice < 0.25) {
            this.iceArrowsLeft--;
            logger.log(`(${this.className}) ${this.name} использует Ледяную стрелу против (${target.className}) ${target.name}`);
            target.takeDamage(new DamageInfo(Math.floor(this.strength * 0.5), DamageType.Ice, new IceEffect()), logger);
            return;
        }

        // 2. Уникальная способность: Удар возмездия (+30% урона)
        if (choice > 0.25 && choice < 0.6) {
            const bonusDamage = Math.floor(this.strength * 1.3);
            logger.log(`(${this.className}) ${this.name} использует [Удар возмездия] и наносит урон ${bonusDamage} противнику (${target.className}) ${target.name}`);
            target.takeDamage(new DamageInfo(bonusDamage, DamageType.Physical), logger);
            return;
        }

        // 3. Обычная атака
        this.attack(target, logger);
    }
}