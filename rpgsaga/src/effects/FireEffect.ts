import { IEffect } from '../interfaces/IEffect';
import { Hero } from '../models/Hero';
import { Logger } from '../core/Logger';

export class FireEffect implements IEffect {
    public name = "Горение";
    public duration = 999; // Действует до конца боя по условию

    public get isExpired(): boolean {
        return this.duration <= 0;
    }

    public apply(target: Hero, logger: Logger): void {
        target.modifyHealthByEffect(-2);
        logger.log(`  [Эффект] (${target.className}) ${target.name} горит и теряет 2 HP. Осталось HP: ${target.health}`);
    }
}