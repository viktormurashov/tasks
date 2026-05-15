import { HeroFactory } from './factories/HeroFactory';
import { Game } from './core/Game';
import { Logger } from './utils/Logger';

// 1. Генерируем 4 случайных героя (четное кол-во)
const participants = HeroFactory.createRandomArmy(4);

Logger.log("=== НАЧАЛО ТУРНИРА RPG SAGA ===");
participants.forEach(p => Logger.log(`${p.className} ${p.name} (HP: ${p.health}, STR: ${p.strength})`));

// 2. Запускаем игру
const game = new Game(participants);
game.start();