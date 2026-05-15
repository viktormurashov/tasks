import type { Effect } from '../effects/Effect';
import { Logger } from '../utils/Logger';
import { FreezingEffect } from '../effects/Effect';

export abstract class Hero {
  protected _health: number;
  protected _maxHealth: number;
  protected _strength: number;
  protected _name: string;
  protected _effects: Effect[] = [];
  
  // Флаги состояний для кастомной логики базовых способностей
  public skipNextTurn: boolean = false;
  protected iceArrowsLeft: number = 1;

  constructor(name: string, health: number, strength: number) {
    this._name = name;
    this._health = health;
    this._maxHealth = health;
    this._strength = strength;
  }

  // Только геттеры, никаких сеттеров снаружи
  public get name(): string { return this._name; }
  public get health(): number { return this._health; }
  public get strength(): number { return this._strength; }
  public get isAlive(): boolean { return this._health > 0; }
  public abstract get className(): string;

  public addEffect(effect: Effect): void {
    this._effects.push(effect);
  }

  // Метод обработки начала хода (тики яда, горения и т.д.)
  public processTurnEffects(): void {
    if (!this.isAlive) return;
    
    // Выполняем эффекты
    this._effects.forEach(effect => effect.applyTick(this));
    
    // Фильтруем отработавшие эффекты
    this._effects = this._effects.filter(effect => effect.duration > 0);
  }

  // Метод прямого урона от эффектов (в обход брони/уклонения)
  public reduceHealthDirectly(amount: number): void {
    this._health = Math.max(0, this._health - amount);
  }

  // Централизованный метод получения урона (сюда можно встроить иммунитеты)
  public takeDamage(amount: number): void {
    if (!this.isAlive) return;
    this._health = Math.max(0, this._health - amount);
    Logger.log(`(${this.className}) ${this.name} получает урон ${amount}. Осталось HP: ${this._health}`);
  }

  // Обычная атака
  public attack(target: Hero): void {
  Logger.log(`(${this.className}) ${this.name} атакует (${target.className}) ${target.name} на ${this.strength} урона.`);
  target.takeDamage(this.strength);
}

  // Использование Ледяных стрел (доступно всем, но с разным лимитом)
  public useIceArrow(target: Hero): void {
    if (this.iceArrowsLeft <= 0) {
      this.attack(target);
      return;
    }
    this.iceArrowsLeft--;
    Logger.log(`(${this.className}) ${this.name} использует Ледяную Стрелу на (${target.className}) ${target.name}!`);
    
    // Наносит базовый урон и вешает эффект обморожения на 3 хода
    target.takeDamage(this.strength);
    
    // Проверяем "кумулятивность" (суммирование эффекта)
    const existingIce = target._effects.find(e => e.name === 'Обморожение') as FreezingEffect;
    if (existingIce && existingIce.duration > 0) {
      existingIce.extraDamage *= 2; // Удваиваем доп. урон, если уже заморожен
      existingIce.duration = 3;     // Обновляем длительность
      Logger.log(` -> Эффект обморожения на (${target.name}) усилился (урон удвоен)!`);
    } else {
      target.addEffect(new FreezingEffect(3, 2));
    }
  }

  // Абстрактный метод для уникальной классовой способности
  public abstract useSpecialAbility(target: Hero): void;
}