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

    override onLand(player: Player, game: Game): void {
        player.pay(this._taxAmount, game.bank); // any shortfall becomes debt
    }
}