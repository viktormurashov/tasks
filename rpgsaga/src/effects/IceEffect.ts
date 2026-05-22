import { IEffect } from '../interfaces/IEffect';
import { Hero } from '../models/Hero';
import { Logger } from '../core/Logger';

export class IceEffect implements IEffect {
    public name = "Обморожение";
    public duration = 3;
    private stacks = 1;
    private baseDamage = 3; // Базовый доп. урон за ход

    public get isExpired(): boolean {
        return this.duration <= 0;
    }

    public stack(): void {
        this.stacks++;
        this.duration = 3; // Обновляем длительность при повторном попадании
    }

    public getStacks(): number {
        return this.stacks;
    }

    public apply(target: Hero, logger: Logger): void {
        const totalDamage = this.baseDamage * this.stacks;
        target.modifyHealthByEffect(-totalDamage);
        logger.log(`  [Эффект] (${target.className}) ${target.name} обморожен (x${this.stacks}) и теряет ${totalDamage} HP. Осталось HP: ${target.health}`);
        this.duration--;
    }
}