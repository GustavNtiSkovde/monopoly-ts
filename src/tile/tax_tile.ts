import { Tile, Player } from "../index.js";

export class TaxTile extends Tile {
    constructor(id: string, name: string, taxAmount: number) {
        super(id, name, taxAmount);
    }

    chargeCurrentPlayer(): void{

    }
}