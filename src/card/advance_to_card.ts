import { Card } from "./card.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// "Advance to Boardwalk", "Advance to GO", ...
export class AdvanceToCard extends Card {
    private readonly _target: number;

    constructor(description: string, targetPosition: number) {
        super(description);
        this._target = targetPosition;
    }

    get target(): number {
        return this._target;
    }

    override apply(player: Player, game: Game): void {
        // Moving forward to a lower index means we went around the board
        if (this._target < player.position) {
            game.bank.payPassGo(player);
        }
        player.position = this._target;
        console.log(`[Card] ${player.name} advanced to ${this._target}: "${this.description}"`);
        game.resolveTile(player);
    }
}