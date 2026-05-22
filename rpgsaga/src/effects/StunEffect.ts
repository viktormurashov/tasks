import { IEffect } from '../interfaces/IEffect';
import { Hero } from '../models/Hero';
import { Logger } from '../core/Logger';

export class StunEffect implements IEffect {
    public name = "Заворожение";
    public duration = 1;

    public get isExpired(): boolean {
        return this.duration <= 0;
    }

    public apply(target: Hero, logger: Logger): void {
        target.isStunned = true;
        this.duration--;
    }
}