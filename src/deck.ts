import type { Card } from "./card/card.js";
import type { DeckType } from "./tile/index.js";

export class Deck {
    private _deckType: DeckType;
    private _cards: Card[];

    constructor(type: DeckType, cards: Card[] = []) {
        this._deckType = type;
        this._cards = cards;
    }

    get deckType(): DeckType {
        return this._deckType;
    }

    shuffle(): void {
        for (let i = this._cards.length - 1; i > 0; i--) {
            const a = Math.floor(Math.random() * (i + 1));
            const cardI = this._cards[i];
            const cardA = this._cards[a];

            if (cardI && cardA) {
                this._cards[i] = cardA;
                this._cards[a] = cardI;
            }
        }
    }

    returnCard(card: Card): void {
        this._cards.push(card);
    }

    takeCard(): Card {
        const card = this._cards.shift();
        if (!card) {
            throw new Error(`No cards left in ${this._deckType} deck`);
        }
        return card;
    }
}