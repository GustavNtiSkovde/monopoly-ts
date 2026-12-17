import { Card } from "./card.js";
import type { DeckType } from "../tile/index.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// The player keeps this card until used, then it goes back to the deck it came from
export class JailFreeCard extends Card {
    private readonly _deckType: DeckType;

    constructor(description: string, deckType: DeckType) {
        super(description);
        this._deckType = deckType;
    }

    get deckType(): DeckType {
        return this._deckType;
    }

    override get returnsToDeck(): boolean {
        return false;
    }

    override apply(player: Player, _game: Game): void {
        player.addSavedCard(this);
        console.log(`[Card] ${player.name} keeps "${this.description}" (saved: ${player.savedCards.length})`);
    }
}