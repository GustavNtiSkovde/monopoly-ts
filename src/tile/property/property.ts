import { Tile } from "../tile.js";
import type { Player } from "../../player.js";
import type { Game } from "../../game.js";

// Extra info a subclass may need to calculate rent
export interface RentContext {
    ownerProperties?: readonly Property[];
    diceRoll?: number;
    hasFullColorSet?: boolean;
}

export abstract class Property extends Tile {
    private _ownerId: string | null = null;
    private _rent: number;
    private _mortgaged = false;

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

    get price(): number {
        return this.value;
    }

    //======================================================================================================================================
    // Bools

    // Derived from ownerId so the two can never disagree
    get owned(): boolean {
        return this._ownerId !== null;
    }

    get mortgaged(): boolean {
        return this._mortgaged;
    }

    set mortgaged(value: boolean) {
        this._mortgaged = value;
    }

    //======================================================================================================================================
    // Methods

    abstract rentCalc(context?: RentContext): number;

    override onLand(player: Player, game: Game): void {
        if (this._ownerId === null) {
            game.offerProperty(player, this);
            return;
        }
        if (this._ownerId === player.id || this._mortgaged) return;

        const owner = game.getPlayerById(this._ownerId);
        if (!owner || owner.bankrupt) return;

        const rent = this.rentCalc(this.buildRentContext(owner, game));
        player.pay(rent, owner);
    }

    protected buildRentContext(owner: Player, game: Game): RentContext {
        return {
            ownerProperties: game.propertiesOwnedBy(owner),
            diceRoll: game.dice.lastRoll,
        };
    }
}