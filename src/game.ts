// Direct imports (not the root barrel) so game.ts can never take part in an import cycle.
import type { Player } from "./player.js";
import type { Tile, DeckType } from "./tile/index.js";
import { Property } from "./tile/index.js";
import { JAIL_POSITION } from "./tile/index.js";
import { createBoardTiles } from "./map.js";
import { Dice } from "./dice.js";
import { Bank } from "./bank.js";
import { Deck } from "./deck.js";
import { CHANS_DECK, COMMUNITY_DECK } from "./carddeck.js";

export class Game {
    private _currentPlayerIndex = 0;
    private _rounds = 0;
    private _currentPairCount = 0;
    private _playerList: Player[] = [];
    private _board: Tile[] = createBoardTiles(); // fresh tiles for every game
    private _dice: Dice;
    private _bank: Bank;
    private _chanceDeck: Deck;
    private _communityChestDeck: Deck;

    constructor(
        dice: Dice = new Dice(),
        bank: Bank = new Bank(),
        chanceDeck: Deck = new Deck("chance", [...CHANS_DECK]),
        communityChestDeck: Deck = new Deck("community-chest", [...COMMUNITY_DECK])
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
            if (isPair) {
                player.inJail = false;
                player.roundsInJail = 0;
            } else if (player.roundsInJail >= 3) {
                player.pay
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

        card.useCard(player, this);

        if (card.cardType !== "get-out-of-jail") {
            deck.returnCard(card);
        }
    }

    // Placeholder until Player.pay() and bankruptcy handling exist.
    // Whatever the payer can't afford becomes debt.
    transfer(from: Player, to: Player, amount: number): void {
        if (amount <= 0) return;

        const paid = Math.min(from.balance, amount);
        from.balance -= paid;
        to.balance += paid;

        const shortfall = amount - paid;
        if (shortfall > 0) {
            from.debt += shortfall;
        }
        console.log(`[Game] ${from.name} paid $${paid} to ${to.name}${shortfall > 0 ? ` (debt +$${shortfall})` : ""}`);
    }

    nextTurn(): void {
        if (this._playerList.length === 0) return;
        this._currentPlayerIndex = (this._currentPlayerIndex + 1) % this._playerList.length;
        this._currentPairCount = 0;
        if (this._currentPlayerIndex === 0) {
            this._rounds += 1;
        }
    }
}