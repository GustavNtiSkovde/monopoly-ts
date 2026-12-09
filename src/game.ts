import { Player } from "./index.js";

export class Game {
    private _currentPlayerIndex = 0;
    private _rounds = 0;
    private _currentPairCount = 0;
    private _playerList: Player[] = [];
    private _mapList: [] = [];

	constructor() {

	}

	//======================================================================================================================================
	// Strings

	

	//======================================================================================================================================
	// Numbers

    get id(): number {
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

    //Saved Cards List
        get mapList(): readonly string[] {
            return this._mapList;
        }

	//======================================================================================================================================
	// Methods
    
    nextTurn(): void {
        if (this._playerList.length === 0) return;
        this._currentPlayerIndex = (this._currentPlayerIndex + 1) % this._playerList.length;
    }

}