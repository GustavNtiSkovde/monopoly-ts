import { Tile, ToJail, BOARD_TILES, Dice, Bank, TaxTile } from "./index.js";
import type { Player } from "./player.js";

export class Game {
    private _currentPlayerIndex = 0;
    private _rounds = 0;
    private _currentPairCount = 0;
    private _playerList: Player[] = [];
    private _board: Tile[] = [...BOARD_TILES];
    private _dice: Dice;
    private _bank: Bank;

    constructor(dice: Dice = new Dice(), bank: Bank = new Bank()) {
        this._dice = dice;
        this._bank = bank;
    }

    //======================================================================================================================================
	// Classes

    get dice(): Dice {
        return this._dice;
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

    //Get player List
	get playerList(): readonly Player[] {
		return this._playerList;
	}

    //Get board from map.ts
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

    getTilePlayerOn(position: number): Tile | undefined {
        return this._board[position];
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
            player.position = 10;
            player.inJail = true;
            player.roundsInJail = 0;
            this._currentPairCount = 0;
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

    resolveTile(player: Player): void {
        const tile = this.getTilePlayerOn(player.position);

        if (tile instanceof ToJail && tile.isGoToJail) {
            tile.moveToJail(player);
            this._currentPairCount = 0;
        } else if (tile instanceof TaxTile) {
            tile.chargeCurrentPlayer(player);
        }
    }

    nextTurn(): void {
        if (this._playerList.length === 0) return;
        this._currentPlayerIndex = (this._currentPlayerIndex + 1) % this._playerList.length;
        this._currentPairCount = 0
        if (this._currentPlayerIndex === 0) {
            this._rounds += 1;
        }
    }

}