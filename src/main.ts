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
const offerEl = document.getElementById("offer")!;
const offerText = document.getElementById("offer-text")!;
const buyBtn = document.getElementById("buy-btn") as HTMLButtonElement;
const declineBtn = document.getElementById("decline-btn") as HTMLButtonElement;
const statusEl = document.getElementById("status")!;
const logEl = document.getElementById("log")!;

const renderer = new BoardRenderer(game, boardEl);

// true = the current player may roll (start of turn, or after a double)
let canRoll = true;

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

// Buttons depend on: is there a buy offer waiting, and may the player still roll?
function updateControls(): void {
    const offer = game.pendingOffer;

    offerEl.hidden = offer === null;
    if (offer) {
        offerText.textContent = `${offer.player.name}, buy ${offer.property.name} for $${offer.property.price}?`;
    }

    rollBtn.disabled = offer !== null || !canRoll;
    endTurnBtn.disabled = offer !== null || canRoll;
}

function render(): void {
    const current = game.currentPlayer;
    if (!current) return;

    turnHeader.textContent = `Round ${game.rounds + 1} — ${current.name}'s turn`;
    renderer.render();
    renderer.renderPlayers(statusEl);
    updateControls();
}

rollBtn.addEventListener("click", () => {
    const player = game.currentPlayer;
    if (!player || !canRoll || game.pendingOffer) return;

    const steps = game.rollAndMovePlayer();
    const isPair = game.dice.pairCheck();
    const landedTile = game.getTilePlayerOn(player.position);

    diceEl.textContent = `🎲 ${steps}${isPair ? " (double!)" : ""}`;
    appendLog(
        `${player.name} rolled ${steps}${isPair ? " (DOUBLE!)" : ""} -> ${landedTile?.name ?? "Unknown"} (pos ${player.position})`
    );

    // A double lets the player roll again, unless they were sent to jail
    canRoll = isPair && !player.inJail && game.currentPairCount > 0;

    // The token is drawn first. If the tile is for sale, the Buy / Don't buy prompt appears with it.
    render();
});

buyBtn.addEventListener("click", () => {
    const offer = game.pendingOffer;
    if (!offer) return;

    const bought = game.acceptOffer();
    appendLog(
        bought
            ? `${offer.player.name} bought ${offer.property.name} for $${offer.property.price}`
            : `${offer.player.name} could not buy ${offer.property.name}`
    );
    render();
});

declineBtn.addEventListener("click", () => {
    const offer = game.pendingOffer;
    if (!offer) return;

    game.declineOffer();
    appendLog(`${offer.player.name} declined ${offer.property.name}`);
    render();
});

endTurnBtn.addEventListener("click", () => {
    if (game.pendingOffer) return;

    game.nextTurn();
    canRoll = true;
    diceEl.textContent = "";
    appendLog(`--- Next turn: ${game.currentPlayer?.name} ---`);
    render();
});

render();