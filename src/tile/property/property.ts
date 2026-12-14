import { Tile } from "../../index.js";


export class Property extends Tile {
    private _ownerId: string | null = null;
    private _rent: number;
    private _owned = false;
    private _mortagedActive = false;

    constructor(id: string, name: string, price: number, rent: number) {
        super(id, name, price);
        this._rent = rent;
    }
    //======================================================================================================================================
	// Strings

    get ownerId(): string | null {
        return this._ownerId;
    }

    set ownerId(id: string | null) {
        this._ownerId = id;
    }
	
	//======================================================================================================================================
	// Numbers
    get rent(): number {
        return this._rent;
    }
	
	//======================================================================================================================================
	// Bools

    // Owned status
    get owned(): boolean {
        return this._owned;
    }

    set owned(value: boolean) {
        this._owned = value;
    }

    get mortagedActive(): boolean {
        return this._mortagedActive;
    }

    set mortagedActive(value: boolean) {
        this._mortagedActive = value;
    }
	
	//======================================================================================================================================
	// Lists 


	//======================================================================================================================================
	// Methods
    rentCalc(): number {
        return this._rent;
    }

    allRelativeTiles(): boolean | number {
        return true
    }

    askToBuy(): boolean {
        return true
        
    }
}