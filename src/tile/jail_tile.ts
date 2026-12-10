import { Tile, Player } from "../index.js";

export class ToJail extends Tile {
    private readonly _isGoToJail: boolean;

    constructor(id: string, name: string, isGoToJail = false) {
        super(id, name, 0);
        this._isGoToJail = isGoToJail;
    }

    get isGoToJail(): boolean {
        return this._isGoToJail;
    }

    moveToJail(player: Player, jailPosition = 10): void {
        if (!this._isGoToJail) return;

        player.position = jailPosition;
        player.inJail = true;
        player.roundsInJail = 0;
    }
}