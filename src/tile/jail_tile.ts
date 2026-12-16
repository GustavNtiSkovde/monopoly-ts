import { Tile } from "./tile.js";
import type { Player } from "../player.js";
import type { Game } from "../game.js";

export const JAIL_POSITION = 10;

// The "Jail / Just Visiting" corner. Landing here is harmless.
export class JailTile extends Tile {
    constructor(id = "jail", name = "Jail / Just Visiting") {
        super(id, name, 0);
    }

    override onLand(_player: Player, _game: Game): void {}
}