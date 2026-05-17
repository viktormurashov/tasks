import { DEFAULT_HERO_NAMES } from "./constants.js";
import { Game } from "./game/Game.js";
import { Logger } from "./logging/Logger.js";
import { DefaultRandomProvider } from "./random/DefaultRandomProvider.js";

const playerCount = Number(process.argv[2] ?? 8);

if (!Number.isInteger(playerCount) || playerCount < 2 || playerCount % 2 !== 0) {
  console.error("Usage: npm run start -- <even-player-count>=8");
  process.exit(1);
}

const logger = new Logger();
const game = new Game(
  playerCount,
  DEFAULT_HERO_NAMES,
  new DefaultRandomProvider(),
  logger,
);

game.play();
logger.writeToFile("game-log.txt");
