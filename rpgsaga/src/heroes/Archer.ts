import { Hero } from '../models/Hero';
import { Logger } from '../core/Logger';
import { DamageInfo, DamageType } from '../models/DamageInfo';
import { FireEffect } from '../effects/FireEffect';
import { IceEffect } from '../effects/IceEffect';

export class Archer extends Hero {
    private fireArrowsLeft = 1;

    public resetBeforeMatch(): void {
        super.resetBeforeMatch();
        this.fireArrowsLeft = 1; // Сброс уникальной способности лучника
    }

    public takeTurn(target: Hero, logger: Logger): void {
        const choice = Math.random();

        // 1. Проверяем Ледяные стрелы (У лучника 2 заряда вместо 1!)
        if (this.iceArrowsLeft > 0 && choice < 0.3) {
            this.iceArrowsLeft--;
            logger.log(`(${this.className}) ${this.name} пускает [Ледяную стрелу] (Осталось: ${this.iceArrowsLeft}) во врага (${target.className}) ${target.name}`);
            target.takeDamage(new DamageInfo(Math.floor(this.strength * 0.4), DamageType.Ice, new IceEffect()), logger);
            return;
        }

        // 2. Уникальная способность: Огненные стрелы (1 раз за бой, 0 моментального урона)
        if (this.fireArrowsLeft > 0 && choice >= 0.3 && choice < 0.6) {
            this.fireArrowsLeft--;
            logger.log(`(${this.className}) ${this.name} стреляет [Огненной стрелой]! Противник (${target.className}) ${target.name} загорается!`);
            target.takeDamage(new DamageInfo(0, DamageType.Fire, new FireEffect()), logger);
            return;
        }

        // 3. Обычная атака
        this.attack(target, logger);
    }
}