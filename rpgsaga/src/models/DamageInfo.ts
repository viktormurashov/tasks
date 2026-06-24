import { IEffect } from '../interfaces/IEffect';

export enum DamageType {
    Physical,
    Fire,
    Ice,
    Magic
}

export class DamageInfo {
    constructor(
        public amount: number,
        public type: DamageType,
        public attachedEffect?: IEffect
    ) {}
}