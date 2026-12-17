import { Card } from "./card.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// "Speeding fine $15" (amount is positive)
export class PayCard extends Card {
    private readonly _amount: number;

    constructor(description: string, amount: number) {
        super(description);
        this._amount = amount;
    }

    get amount(): number {
        return this._amount;
    }

    override apply(player: Player, game: Game): void {
        const shortfall = player.pay(this._amount, game.bank);
        console.log(`[Card] ${player.name} paid $${this._amount - shortfall}${shortfall > 0 ? ` (debt +$${shortfall})` : ""}: "${this.description}"`);
    }
}