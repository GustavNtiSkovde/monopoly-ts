// Direct imports (not the root barrel) so game.ts can never take part in an import cycle.
import type { Player } from "./player.js";
import type { Tile, DeckType } from "./tile/index.js";
import { Property } from "./tile/index.js";
import { JAIL_POSITION } from "./tile/index.js";
import { createBoardTiles } from "./map.js";
import { Dice } from "./dice.js";
import { Bank } from "./bank.js";
import type { Deck } from "./deck.js";
import { createChanceDeck, createCommunityDeck } from "./carddeck.js";
import type { JailFreeCard } from "./card/index.js";

// A property the current player may buy. Ui shows after player "moves"
export interface PropertyOffer {
    readonly player: Player;
    readonly property: Property;
}

export class Game {
    private _currentPlayerIndex = 0;
    private _rounds = 0;
    private _currentPairCount = 0;
    private _pendingOffer: PropertyOffer | null = null;
    private _playerList: Player[] = [];
    private _board: Tile[] = createBoardTiles(); // fresh tiles for every game
    private _dice: Dice;
    private _bank: Bank;
    private _chanceDeck: Deck;
    private _communityChestDeck: Deck;

    constructor(
        dice: Dice = new Dice(),
        bank: Bank = new Bank(),
        chanceDeck: Deck = createChanceDeck(),
        communityChestDeck: Deck = createCommunityDeck()
    ) {
        this._dice = dice;
        this._bank = bank;
        this._chanceDeck = chanceDeck;
        this._communityChestDeck = communityChestDeck;

        this._chanceDeck.shuffle();
        this._communityChestDeck.shuffle();
    }

    //======================================================================================================================================
    // Classes

    get dice(): Dice {
        return this._dice;
    }

    get bank(): Bank {
        return this._bank;
    }

    get chanceDeck(): Deck {
        return this._chanceDeck;
    }

    get communityChestDeck(): Deck {
        return this._communityChestDeck;
    }

    //======================================================================================================================================
    // Strings

    //======================================================================================================================================
    // Numbers

    get rounds(): number {
        return this._rounds;
    }

    get currentPlayerIndex(): number {
        return this._currentPlayerIndex;
    }

    get currentPairCount(): number {
        return this._currentPairCount;
    }

    set currentPairCount(value: number) {
        if (value < 0) {
            throw new Error("PairCount cannot be negative");
        }
        this._currentPairCount = value;
    }

    //======================================================================================================================================
    // Bools

    //======================================================================================================================================
    // Lists

    // Get player list
    get playerList(): readonly Player[] {
        return this._playerList;
    }

    // Get board created by map.ts
    get board(): readonly Tile[] {
        return this._board;
    }

    // The property waiting for a buy / don't buy decision (null if none)
    get pendingOffer(): PropertyOffer | null {
        return this._pendingOffer;
    }

    // Get current player
    get currentPlayer(): Player | undefined {
        return this._playerList[this._currentPlayerIndex];
    }

    //======================================================================================================================================
    // Methods

    addPlayer(player: Player): void {
        this._playerList.push(player);
    }

    getPlayerById(id: string): Player | undefined {
        return this._playerList.find((p) => p.id === id);
    }

    getTilePlayerOn(position: number): Tile | undefined {
        return this._board[position];
    }

    // All properties a player owns, looked up from the board
    propertiesOwnedBy(player: Player): Property[] {
        return this._board.filter(
            (tile): tile is Property => tile instanceof Property && tile.ownerId === player.id
        );
    }

    moveCurrentPlayer(steps: number, isPair = false): void {
        const player = this.currentPlayer;
        if (!player) return;

        if (isPair) {
            this._currentPairCount += 1;
        } else {
            this._currentPairCount = 0;
        }

        if (player.inJail) {
            if (isPair || player.roundsInJail >= 3) {
                player.inJail = false;
                player.roundsInJail = 0;
            } else {
                player.roundsInJail += 1;
                return;
            }
        } else if (this._currentPairCount >= 3) {
            this.sendToJail(player); // three doubles in a row
            return;
        }

        if (player.position + steps >= this._board.length) {
            this._bank.payPassGo(player);
        }

        player.position += steps;
        this.resolveTile(player);
    }

    rollAndMovePlayer(): number {
        const steps = this._dice.rollDice();
        const isPair = this._dice.pairCheck();
        this.moveCurrentPlayer(steps, isPair);
        return steps;
    }

    // The tile decides what happens, Game no longer checks tile types
    resolveTile(player: Player): void {
        this.getTilePlayerOn(player.position)?.onLand(player, this);
    }

    sendToJail(player: Player): void {
        player.position = JAIL_POSITION;
        player.inJail = true;
        player.roundsInJail = 0;
        this._currentPairCount = 0;
    }

    drawCard(deckType: DeckType, player: Player): void {
        const deck = deckType === "chance" ? this._chanceDeck : this._communityChestDeck;
        const card = deck.takeCard();

        card.apply(player, this);

        if (card.returnsToDeck) {
            deck.returnCard(card);
        }
    }

    // Use a saved Get Out of Jail Free card: frees the player and returns the card to its own deck
    useJailCard(player: Player): boolean {
        if (!player.inJail) return false;

        const card = player.takeJailCard();
        if (!card) return false;

        player.inJail = false;
        player.roundsInJail = 0;
        this.returnJailCard(card);
        return true;
    }

    returnJailCard(card: JailFreeCard): void {
        const deck = card.deckType === "chance" ? this._chanceDeck : this._communityChestDeck;
        deck.returnCard(card);
    }

    // Called by Property.onLand. Only records the offer, the player decides afterwards.
    offerProperty(player: Player, property: Property): void {
        if (property.owned || player.bankrupt) return;

        if (!player.canPay(property.price)) {
            console.log(`[Game] ${player.name} cannot afford ${property.name} ($${property.price})`);
            return;
        }
        this._pendingOffer = { player, property };
    }

    acceptOffer(): boolean {
        const offer = this._pendingOffer;
        if (!offer) return false;

        this._pendingOffer = null;
        return offer.player.buy(offer.property);
    }

    declineOffer(): void {
        this._pendingOffer = null;
        // TODO: start an auction here
    }

    nextTurn(): void {
        if (this._playerList.length === 0) return;
        this._currentPlayerIndex = (this._currentPlayerIndex + 1) % this._playerList.length;
        this._currentPairCount = 0;
        this._pendingOffer = null;
        if (this._currentPlayerIndex === 0) {
            this._rounds += 1;
        }
    }
}