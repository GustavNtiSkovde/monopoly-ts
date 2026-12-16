import { Tile } from "./tile.js";
import type { Player } from "../player.js";
import type { Game } from "../game.js";

export class GoTile extends Tile {
    constructor(id = "go", name = "GO") {
        super(id, name, 0);
    }

    // Passing GO is paid in Game.moveCurrentPlayer, landing on it does nothing extra
    override onLand(_player: Player, _game: Game): void {}
}