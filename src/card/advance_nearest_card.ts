import { Card } from "./card.js";
import { Station, Util } from "../tile/index.js";
import type { Tile } from "../tile/index.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

export type NearestKind = "station" | "utility";

// "Advance to the nearest Railroad / Utility"
export class AdvanceNearestCard extends Card {
    private readonly _kind: NearestKind;

    constructor(description: string, kind: NearestKind) {
        super(description);
        this._kind = kind;
    }

    private matches(tile: Tile | undefined): boolean {
        return this._kind === "station" ? tile instanceof Station : tile instanceof Util;
    }

    override apply(player: Player, game: Game): void {
        const board = game.board;
        const from = player.position;

        // Walk forward from the player's tile, so no hard-coded positions are needed
        for (let step = 1; step <= board.length; step++) {
            const index = (from + step) % board.length;
            if (!this.matches(board[index])) continue;

            if (index < from) {
                game.bank.payPassGo(player);
            }
            player.position = index;
            console.log(`[Card] ${player.name} advanced to nearest ${this._kind} (${index}): "${this.description}"`);
            // TODO: official rules: railroad pays double rent, utility pays 10x dice
            game.resolveTile(player);
            return;
        }
    }
}