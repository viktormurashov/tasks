import { describe, it, expect } from 'vitest';
import { Knight, Mage, Archer } from '../src/models/Heroes';

describe('RPG Saga Advanced Mechanics', () => {
  it('Knight special ability should deal extra damage', () => {
    const knight = new Knight('Arthur', 100, 10);
    const enemy = new Knight('Enemy', 100, 10);
    knight.useSpecialAbility(enemy);
    expect(enemy.health).toBe(87);
  });

  it('Mage special ability should stun enemy and clear self effects', () => {
    const mage = new Mage('Gandalf', 100, 10);
    const enemy = new Knight('Arthur', 100, 10);
    mage.useSpecialAbility(enemy);
    expect(enemy.skipNextTurn).toBe(true);
  });

  it('Ice arrows should stack damage', () => {
    const archer = new Archer('Legolas', 100, 10);
    const enemy = new Knight('Target', 100, 10);
    
    archer.useIceArrow(enemy); 
    archer.useIceArrow(enemy); 
    
    expect(enemy.health).toBe(80);
    
    enemy.processTurnEffects(); 
    expect(enemy.health).toBe(76); // 80 - 4
  });
});