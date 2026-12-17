import { Card } from "./card.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// "Bank pays you dividend of $50"
export class CollectCard extends Card {
    private readonly _amount: number;

    constructor(description: string, amount: number) {
        super(description);
        this._amount = amount;
    }

    get amount(): number {
        return this._amount;
    }

    override apply(player: Player, game: Game): void {
        game.bank.payCurrentPlayer(player, this._amount);
        console.log(`[Card] ${player.name} received $${this._amount}: "${this.description}"`);
    }
}