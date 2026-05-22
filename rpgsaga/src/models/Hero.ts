import { DamageInfo, DamageType } from './DamageInfo';
import { IEffect } from '../interfaces/IEffect';
import { Logger } from '../core/Logger';

export abstract class Hero {
    private _name: string;
    private _health: number;
    private _maxHealth: number;
    private _strength: number;
    
    // Защищенный список эффектов и флаг пропуска хода
    protected activeEffects: IEffect[] = [];
    public isStunned: boolean = false;

    // Счётчики использования ледяных стрел за бой
    public iceArrowsLeft: number = 1; 

    constructor(name: string, health: number, strength: number) {
        this._name = name;
        this._health = health;
        this._maxHealth = health;
        this._strength = strength;
    }

    // Геттеры (сеттеры не нужны по условию)
    public get name(): string { return this._name; }
    public get health(): number { return this._health; }
    public get strength(): number { return this._strength; }
    public get isDead(): boolean { return this._health <= 0; }
    public get className(): string { return this.constructor.name; }

    // Полное исцеление и сброс эффектов перед новым боем в турнире
    public resetBeforeMatch(): void {
        this._health = this._maxHealth;
        this.activeEffects = [];
        this.isStunned = false;
        this.iceArrowsLeft = this.className === 'Archer' ? 2 : 1;
    }

    // Метод нанесения обычного физического урона
    public attack(target: Hero, logger: Logger): void {
        logger.log(`(${this.className}) ${this.name} наносит урон ${this.strength} противнику (${target.className}) ${target.name}`);
        target.takeDamage(new DamageInfo(this.strength, DamageType.Physical), logger);
    }

    // Абстрактный метод хода — каждый класс реализует сам
    public abstract takeTurn(target: Hero, logger: Logger): void;

    // Инкапсулированное получение урона
    public takeDamage(damage: DamageInfo, logger: Logger): void {
        if (this.isDead) return;

        // Проверка уникального иммунитета Мага к Ледяным стрелам
        if (damage.type === DamageType.Ice && this.className === 'Mage') {
            logger.log(`  -> Но (${this.className}) ${this.name} невосприимчив к ледяным стрелам!`);
            return;
        }

        this._health -= damage.amount;
        if (this._health < 0) this._health = 0;

        // Если к атаке привязан негативный эффект — накладываем его
        if (damage.attachedEffect) {
            this.addEffect(damage.attachedEffect, logger);
        }
    }

    // Логика добавления и группировки эффектов
    private addEffect(newEffect: IEffect, logger: Logger): void {
        // Проверяем, есть ли уже такой эффект (например, Лед для суммирования)
        const existing = this.activeEffects.find(e => e.name === newEffect.name);
        if (existing && existing.stack) {
            existing.stack();
            logger.log(`  -> Эффект ${newEffect.name} на (${this.className}) ${this.name} усилился! Стаков: ${existing.getStacks?.()}`);
        } else {
            this.activeEffects.push(newEffect);
            logger.log(`  -> На (${this.className}) ${this.name} наложен эффект: ${newEffect.name}`);
        }
    }

    // Обработка горения/заморозки в начале своего хода
    public processEffects(logger: Logger): void {
        this.isStunned = false; // Сбрасываем оглушение перед проверкой
        
        // Перебираем эффекты с конца массива, чтобы безопасно удалять истекшие
        for (let i = this.activeEffects.length - 1; i >= 0; i--) {
            const effect = this.activeEffects[i];
            effect.apply(this, logger);
            
            if (effect.isExpired) {
                this.activeEffects.splice(i, 1);
                logger.log(`  -> Эффект ${effect.name} на (${this.className}) ${this.name} закончился.`);
            }
        }
    }

    // Прямое изменение здоровья (разрешено ТОЛЬКО для периодических дебаффов и лечения внутри сущности)
    public modifyHealthByEffect(amount: number): void {
        this._health += amount;
        if (this._health < 0) this._health = 0;
        if (this._health > this._maxHealth) this._health = this._maxHealth;
    }
}