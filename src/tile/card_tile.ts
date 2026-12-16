import { Tile } from "./tile.js";
import type { Player } from "../player.js";
import type { Game } from "../game.js";

export type DeckType = "chance" | "community";

export class CardTile extends Tile {
    private readonly _deck: DeckType;

    constructor(id: string, name: string, deck: DeckType) {
        super(id, name, 0);
        this._deck = deck;
    }

    get deck(): DeckType {
        return this._deck;
    }

    override onLand(player: Player, game: Game): void {
        game.drawCard(this._deck, player);
    }
}