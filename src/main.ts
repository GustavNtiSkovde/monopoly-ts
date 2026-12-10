import { Game, Player } from "./index.js";

function setupPlayers(game: Game): void {
    const rawCount = prompt("How many players do you want to play against?");
    const opponentCount = Number(rawCount);

    if (!Number.isInteger(opponentCount) || opponentCount < 1) {
        throw new Error("Please enter a whole number of opponents of at least 1.");
    }

    // Optional: add yourself first
    game.addPlayer(new Player("player-1", "You"));

    for (let i = 1; i <= opponentCount; i++) {
        const nameInput = prompt(`Enter a name for opponent ${i}:`);
        const name = nameInput?.trim() || `Opponent ${i}`;
        game.addPlayer(new Player(`player-${i + 1}`, name));
    }
}

const game = new Game();
setupPlayers(game);
console.log(game.playerList)