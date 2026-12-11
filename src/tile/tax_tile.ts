import { Tile } from "../index.js";
import type { Player } from "../index.js";

export class TaxTile extends Tile {
    private _taxAmount: number;

    constructor(id: string, name: string, taxAmount: number) {
        super(id, name);
        this._taxAmount = taxAmount;
    }

    get taxAmount(): number {
        return this._taxAmount;
    }

    chargeCurrentPlayer(player: Player, amount: number = this._taxAmount): void{
        if (amount <= 0) return;

        if (player.balance >= amount) {
            player.balance -= amount;
        } else { // Put into debt value if cant pay
            const shortfall = amount - player.balance;
            player.balance = 0;
            player.debt += shortfall;
        }
    }
}