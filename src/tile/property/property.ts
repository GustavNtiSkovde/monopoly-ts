import { Tile } from "../../index.js";


export class Property extends Tile {
    private _rent: number;
    private _ownerId: string | null = null;

    constructor(id: string, name: string, price: number, rent: number) {
        super(id, name, price);
        this._rent = rent;
    }

    get rent(): number {
        return this._rent;
    }

    get ownerId(): string | null {
        return this._ownerId;
    }

    set ownerId(id: string | null) {
        this._ownerId = id;
    }
}