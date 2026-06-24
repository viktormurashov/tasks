import { Hero } from '../models/Hero';
import { Logger } from '../core/Logger';

export interface IEffect {
    name: string;
    duration: number; // Длительность в ходах
    isExpired: boolean;
    
    // Метод, который срабатывает каждый ход на герое
    apply(target: Hero, logger: Logger): void;
    
    // Метод для складывания эффектов (например, для ледяных стрел)
    stack?(): void;
    getStacks?(): number;
}