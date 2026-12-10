import { Tile, ToJail, BOARD_TILES, Dice } from "./index.js";
import type { Player } from "./player.js";

export class Game {
    private _currentPlayerIndex = 0;
    private _rounds = 0;
    private _currentPairCount = 0;
    private _playerList: Player[] = [];
    private _board: Tile[] = [...BOARD_TILES];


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

    moveCurrentPlayer(steps: number): void {
        const player = this.currentPlayer;
        if (!player) return;

        player.position += steps;
        this.resolveTile(player);
    }

    resolveTile(player: Player): void {
        const tile = this.getTilePlayerOn(player.position);

        if (tile instanceof ToJail && tile.isGoToJail) {
            tile.moveToJail(player);
            this._currentPairCount = 0;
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