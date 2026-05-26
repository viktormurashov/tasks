import { describe, expect, test } from 'vitest';
import { calculateY } from '../../src/Lab/4';

describe('Тестирование лабораторной работы №4', () => {
    const a = -2.5;
    const b = 3.4;

    describe('Проверка ветки условий (x < 5)', () => {
        test('Должна корректно считать Y при x = 3.5', () => {
            const result = calculateY(3.5, a, b);
            expect(result).toBeCloseTo(0.978130, 5);
        });

        test('Должна корректно считать Y при x = 2.89', () => {
            const result = calculateY(2.89, a, b);
            expect(result).toBeCloseTo(6.071122, 5);
        });
    });

    describe('Проверка ветки условий (x >= 5)', () => {
        test('Должна корректно считать Y при x = 5.21', () => {
            const result = calculateY(5.21, a, b);
            expect(result).toBeCloseTo(5448.712269, 5);
        });

        test('Должна корректно считать Y на граничном значении x = 5.0', () => {
            const result = calculateY(5.0, a, b);
            expect(result).toBeCloseTo(4155.788360, 5);
        });
    });
});