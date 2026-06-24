import { Hero } from '../models/Hero';
import { Logger } from '../core/Logger';
import { DamageInfo, DamageType } from '../models/DamageInfo';
import { StunEffect } from '../effects/StunEffect';
import { IceEffect } from '../effects/IceEffect';

export class Mage extends Hero {
    public takeTurn(target: Hero, logger: Logger): void {
        const choice = Math.random();

        // 1. Проверяем Ледяные стрелы
        if (this.iceArrowsLeft > 0 && choice < 0.25) {
            this.iceArrowsLeft--;
            logger.log(`(${this.className}) ${this.name} стреляет ледяным заклинанием в (${target.className}) ${target.name}`);
            target.takeDamage(new DamageInfo(Math.floor(this.strength * 0.5), DamageType.Ice, new IceEffect()), logger);
            return;
        }

        // 2. Уникальная способность: Заворожение (Оглушение, 0 мгновенного урона)
        if (choice > 0.25 && choice < 0.6) {
            logger.log(`(${this.className}) ${this.name} накладывает [Заворожение]. Противник (${target.className}) ${target.name} пропустит следующий ход!`);
            target.takeDamage(new DamageInfo(0, DamageType.Magic, new StunEffect()), logger);
            return;
        }

        // 3. Обычная атака
        this.attack(target, logger);
    }
}