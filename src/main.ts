import { Game } from "./game.js";
import { Player } from "./player.js";
import { BoardRenderer } from "./ui/board_renderer.js";

const game = new Game();
setupPlayers(game);

const boardEl = document.getElementById("board")!;
const turnHeader = document.getElementById("turn-header")!;
const diceEl = document.getElementById("dice")!;
const rollBtn = document.getElementById("roll-btn") as HTMLButtonElement;
const endTurnBtn = document.getElementById("end-turn-btn") as HTMLButtonElement;
const statusEl = document.getElementById("status")!;
const logEl = document.getElementById("log")!;

const renderer = new BoardRenderer(game, boardEl);

function setupPlayers(game: Game): void {
    const rawCount = prompt("How many players do you want to play against?");
    const opponentCount = Number(rawCount);

    if (!Number.isInteger(opponentCount) || opponentCount < 1) {
        throw new Error("Please enter a whole number of opponents of at least 1.");
    }

    // Add yourself first
    game.addPlayer(new Player("player-1", "You"));

    for (let i = 1; i <= opponentCount; i++) {
        const nameInput = prompt(`Enter a name for opponent ${i}:`);
        const name = nameInput?.trim() || `Opponent ${i}`;
        game.addPlayer(new Player(`player-${i + 1}`, name));
    }
}

function appendLog(message: string): void {
    logEl.textContent = `${message}\n${logEl.textContent}`;
}

function render(): void {
    const current = game.currentPlayer;
    if (!current) return;

    turnHeader.textContent = `Round ${game.rounds + 1} — ${current.name}'s turn`;
    renderer.render();
    renderer.renderPlayers(statusEl);
}

rollBtn.addEventListener("click", () => {
    const player = game.currentPlayer;
    if (!player) return;

    const steps = game.rollAndMovePlayer();
    const isPair = game.dice.pairCheck();
    const landedTile = game.getTilePlayerOn(player.position);

    diceEl.textContent = `🎲 ${steps}${isPair ? " (double!)" : ""}`;
    appendLog(
        `${player.name} rolled ${steps}${isPair ? " (DOUBLE!)" : ""} -> ${landedTile?.name ?? "Unknown"} (pos ${player.position})`
    );

    // If player rolled a double and wasn't sent to jail, let them roll again
    if (isPair && !player.inJail && game.currentPairCount > 0) {
        rollBtn.disabled = false;
        endTurnBtn.disabled = true;
    } else {
        rollBtn.disabled = true;
        endTurnBtn.disabled = false;
    }

    render();
});

endTurnBtn.addEventListener("click", () => {
    game.nextTurn();
    rollBtn.disabled = false;
    endTurnBtn.disabled = true;
    diceEl.textContent = "";
    appendLog(`--- Next turn: ${game.currentPlayer?.name} ---`);
    render();
});

render();