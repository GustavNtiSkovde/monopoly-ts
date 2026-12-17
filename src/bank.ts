import type { Player } from "./player.js";
import type { Payee } from "./payee.js";

export class Bank implements Payee {
    private _passGoVal = 200;
    private _payOutVal = 0;
    private _houseLimit = 30;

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
    // Methods

    // The bank has unlimited money, so what is paid to it just leaves the game
    receive(_amount: number): void {}

    payCurrentPlayer(player: Player, amount = this._payOutVal): void {
        player.receive(amount);
    }

    payPassGo(player: Player): void {
        this.payCurrentPlayer(player, this._passGoVal);
    }
}