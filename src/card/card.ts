// Type-only imports: erased at compile time, so no import cycle with game.ts / player.ts
import type { Game } from "../game.js";
import type { Player } from "../player.js";

export abstract class Card {
    private readonly _description: string;

    constructor(description: string) {
        this._description = description;
    }

    get description(): string {
        return this._description;
    }

    // Most cards go back to the bottom of the deck after use.
    // JailFreeCard overrides this because the player keeps it.
    get returnsToDeck(): boolean {
        return true;
    }

    // Every card decides for itself what it does
    abstract apply(player: Player, game: Game): void;
}