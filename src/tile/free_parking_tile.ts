import { Tile } from "./tile.js";
import type { Player } from "../player.js";
import type { Game } from "../game.js";

export class FreeParkingTile extends Tile {
    constructor(id = "free-parking", name = "Free Parking") {
        super(id, name, 0);
    }

    // Nothing happens (a money pot could be added here as a house rule)
    override onLand(_player: Player, _game: Game): void {}
}