import type { Player } from './index.js';
export class Bank {
    private _passGoVal = 200;
    private _payOutVal = 0;
    private _houseLimit = 30;

    //======================================================================================================================================
	// Strings

    

	//======================================================================================================================================
	// Numbers

	get passGoVal(): number {
        return this._passGoVal;
    }

    get payOutVal(): number {
        return this._payOutVal;
    }

    set payOutVal(value: number) {
        if (value < 0) {
            throw new Error("Payout cannot be negative");
        }
        this._payOutVal = value;
    }

    get houseLimit(): number {
        return this._houseLimit;
    }
	//======================================================================================================================================
	// Bools

	
	//======================================================================================================================================
	// Lists 


	//======================================================================================================================================
	// Methods

    payCurrentPlayer(player: Player, amount = this._payOutVal): void {
        if (amount > 0 ) {
            player.balance += amount;
        }
    }

    payPassGo(player: Player): void {
        this.payCurrentPlayer(player, this._passGoVal);
    }

}