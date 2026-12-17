import { Card } from "./card.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// "It is your birthday. Collect $10 from every player"
export class CollectFromPlayersCard extends Card {
    private readonly _amount: number;

    constructor(description: string, amountPerPlayer: number) {
        super(description);
        this._amount = amountPerPlayer;
    }

    override apply(player: Player, game: Game): void {
        for (const other of game.playerList) {
            if (other.id === player.id || other.bankrupt) continue;
            other.pay(this._amount, player); // each other player pays the card owner
        }
        console.log(`[Card] ${player.name} collected $${this._amount} from each player: "${this.description}"`);
    }
}