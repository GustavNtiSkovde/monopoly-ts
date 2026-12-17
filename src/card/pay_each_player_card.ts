import { Card } from "./card.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// "You have been elected Chairman of the Board. Pay each player $50"
export class PayEachPlayerCard extends Card {   // <- not CollectFromPlayersCard
    private readonly _amount: number;

    constructor(description: string, amountPerPlayer: number) {
        super(description);
        this._amount = amountPerPlayer;
    }

    override apply(player: Player, game: Game): void {
        for (const other of game.playerList) {
            if (other.id === player.id || other.bankrupt) continue;
            player.pay(this._amount, other); // the card owner pays each other player
        }
        console.log(`[Card] ${player.name} paid $${this._amount} to each player: "${this.description}"`);
    }
}