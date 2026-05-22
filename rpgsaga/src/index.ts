import { Game } from './core/Game';

// Задаем изначальное ЧЕТНОЕ количество героев (например, 4 или 8)
const TOTAL_HEROES = 4;

const game = new Game(TOTAL_HEROES);
game.startTournament();