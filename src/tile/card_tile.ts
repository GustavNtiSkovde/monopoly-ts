import { Tile } from "../index.js";

export class CardTile extends Tile {
    private readonly _deck: "chance" | "community";

    constructor(id: string, name: string, deck: "chance" | "community") {
        super(id, name, 0);
        this._deck = deck;
    }

    get deck(): "chance" | "community" {
        return this._deck;
    }
}