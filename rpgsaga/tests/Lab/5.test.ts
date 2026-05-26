import { describe, expect, test } from 'vitest';
import { Computer } from '../../src/Lab/5';

describe('Тестирование класса Computer (Лабораторная №5)', () => {
    
    test('Конструктор должен правильно инициализировать объект', () => {
        const comp = new Computer('Asus', 'ROG', 512);
        
        expect(comp.brand).toBe('Asus');
        expect(comp.model).toBe('ROG');
        expect(comp.getHDD()).toBe(512);
    });

    test('Геттер getHDD должен возвращать актуальный объем диска', () => {
        const comp = new Computer('HP', 'Pavilion', 256);
        
        expect(comp.getHDD()).toBe(256);
    });

    describe('Тестирование сеттера setHDD', () => {
        test('Должен успешно изменять объем диска при корректном значении', () => {
            const comp = new Computer('Lenovo', 'ThinkPad', 256);
            
            comp.setHDD(1024);
            expect(comp.getHDD()).toBe(1024);
        });

        test('Не должен изменять объем диска, если передано отрицательное число', () => {
            const comp = new Computer('Dell', 'XPS', 512);
            
            // Пытаемся поставить некорректное значение
            comp.setHDD(-100);
            
            // Значение должно остаться прежним (512)
            expect(comp.getHDD()).toBe(512);
        });

        test('Не должен изменять объем диска, если передан ноль', () => {
            const comp = new Computer('Apple', 'MacBook', 128);
            
            // Пытаемся поставить 0
            comp.setHDD(0);
            
            // Значение должно остаться прежним (128)
            expect(comp.getHDD()).toBe(128);
        });
    });
});