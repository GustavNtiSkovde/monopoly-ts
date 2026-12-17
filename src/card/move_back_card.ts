import { Card } from "./card.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// "Go Back 3 Spaces"
export class MoveBackCard extends Card {
    private readonly _spaces: number;

    constructor(description: string, spaces: number) {
        super(description);
        this._spaces = spaces;
    }

    override apply(player: Player, game: Game): void {
        player.position = player.position - this._spaces; // setter wraps around the board
        console.log(`[Card] ${player.name} moved back ${this._spaces} to ${player.position}: "${this.description}"`);
        game.resolveTile(player);
    }
}