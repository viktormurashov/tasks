import { Hero } from '../models/Hero';
import { HeroFactory } from '../factory/HeroFactory';
import { Logger } from './Logger';

export class Game {
    private logger = new Logger();
    private players: Hero[] = [];

    constructor(playerCount: number) {
        // Создаем турнирную сетку через Фабрику
        this.players = HeroFactory.createRandomParty(playerCount);
    }

    public startTournament(): void {
        this.logger.log("==========================================");
        boxLog(this.logger, "ДОБРО ПОЖАЛОВАТЬ В AKVELON RPG SAGA");
        this.logger.log("==========================================\nУчастники турнира:");
        
        this.players.forEach(p => this.logger.log(` - [${p.className}] ${p.name} (HP: ${p.health}, STR: ${p.strength})`));
        this.logger.log("\nДа начнется бой!\n");

        let roundCounter = 1;

        // Турнир идет, пока не останется 1 выживший
        while (this.players.length > 1) {
            boxLog(this.logger, `КОН ${roundCounter}`);
            const winners: Hero[] = [];

            // Перемешиваем игроков перед разбиением на пары
            this.shuffle(this.players);

            for (let i = 0; i < this.players.length; i += 2) {
                const p1 = this.players[i];
                const p2 = this.players[i + 1];

                const winner = this.playDuel(p1, p2);
                winners.push(winner);
            }

            this.players = winners;
            roundCounter++;
        }

        boxLog(this.logger, `ЧЕМПИОН ТУРНИРА: [${this.players[0].className}] ${this.players[0].name} 🎉`);
    }

    // Симуляция дуэли 1 на 1
    private playDuel(h1: Hero, h2: Hero): Hero {
        this.logger.log(`\n⚔️  (${h1.className}) ${h1.name} VS (${h2.className}) ${h2.name} ⚔️`);
        
        // Восстанавливаем здоровье и сбрасываем баффы перед дуэлью
        h1.resetBeforeMatch();
        h2.resetBeforeMatch();

        let attacker = h1;
        let defender = h2;

        while (!h1.isDead && !h2.isDead) {
            // 1. Атакующий проживает эффекты (горение, заморозка)
            attacker.processEffects(this.logger);
            
            if (attacker.isDead) break;

            // 2. Если не оглушен — делает ход
            if (!attacker.isStunned) {
                attacker.takeTurn(defender, this.logger);
            } else {
                this.logger.log(`  -> (${attacker.className}) ${attacker.name} пропускает ход из-за Заворожения!`);
            }

            if (defender.isDead) {
                this.logger.log(`💀 (${defender.className}) ${defender.name} погибает!`);
                break;
            }

            // Меняемся ролями
            const temp = attacker;
            attacker = defender;
            defender = temp;
        }

        const winner = h1.isDead ? h2 : h1;
        this.logger.log(`🏆 Победитель дуэли: ${winner.name}\n----------------------------------`);
        return winner;
    }

    private shuffle(array: any[]): void {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
}

function boxLog(logger: Logger, text: string) {
    logger.log(`\n┌${'─'.repeat(text.length + 2)}┐\n│ ${text} │\n└${'─'.repeat(text.length + 2)}┘\n`);
}