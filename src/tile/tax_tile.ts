import { Tile } from "./tile.js";
import type { Player } from "../player.js";
import type { Game } from "../game.js";

export class TaxTile extends Tile {
    private readonly _taxAmount: number;

    constructor(id: string, name: string, taxAmount: number) {
        super(id, name, 0);
        this._taxAmount = taxAmount;
    }

    get taxAmount(): number {
        return this._taxAmount;
    }

    override onLand(player: Player, _game: Game): void {
        this.chargeCurrentPlayer(player);
    }

    chargeCurrentPlayer(player: Player, amount: number = this._taxAmount): void {
        if (amount <= 0) return;

        if (player.balance >= amount) {
            player.balance -= amount;
        } else { // Put the rest into debt if they can't pay
            const shortfall = amount - player.balance;
            player.balance = 0;
            player.debt += shortfall;
        }
    }
}