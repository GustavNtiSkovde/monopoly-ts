export class Dice {
	private _minDiceVal = 1;
    private _maxDiceVal = 6;
    private _minTotalVal = 2;
    private _maxTotalVal = 12;
    private _dice1 = 0;
    private _dice2 = 0;

    private rollSingleDice(): number {
        return (
            Math.floor(Math.random() * (this._maxDiceVal - this._minDiceVal + 1)) + this._minDiceVal
        );
    }

	//======================================================================================================================================
	// Methods
    rollDice(): number {
        this._dice1 = this.rollSingleDice();
        this._dice2 = this.rollSingleDice();
        
        return this.totalVal();
    }

    totalVal(): number {
        const total = this._dice1 + this._dice2;
        if (total < this._minTotalVal || total > this._maxTotalVal) {
            throw new Error("Dice total error");
        }

        return total;
    }

    pairCheck(): boolean {
        return this._dice1 === this._dice2;
    }
}