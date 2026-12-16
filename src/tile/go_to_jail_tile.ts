import { Tile } from "./tile.js";
import type { Player } from "../player.js";
import type { Game } from "../game.js";

export class GoToJailTile extends Tile {
    constructor(id = "go-to-jail", name = "Go To Jail") {
        super(id, name, 0);
    }

    override onLand(player: Player, game: Game): void {
        game.sendToJail(player);
    }
}