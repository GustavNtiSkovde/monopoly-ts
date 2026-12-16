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
            this.askToBuy(player);
            return;
        }
        if (this._ownerId === player.id || this._mortgaged) return;

        const owner = game.getPlayerById(this._ownerId);
        if (!owner || owner.bankrupt) return;

        const rent = this.rentCalc(this.buildRentContext(owner, game));
        game.transfer(player, owner, rent);
    }

    protected buildRentContext(owner: Player, game: Game): RentContext {
        return {
            ownerProperties: game.propertiesOwnedBy(owner),
            diceRoll: game.dice.lastRoll,
        };
    }

    // TODO: move confirm() out of the domain into a PlayerController
    askToBuy(player: Player): boolean {
        if (this.owned || player.bankrupt) {
            return false;
        }

        if (!player.canPay(this.price)) {
            console.log(`[Property] ${player.name} cannot afford ${this.name} ($${this.price})`);
            return false;
        }

        const wantsToBuy =
            typeof confirm === "function"
                ? confirm(`${player.name}, buy ${this.name} for $${this.price}?`)
                : false;

        if (!wantsToBuy) {
            console.log(`[Property] ${player.name} declined ${this.name}`);
            return false;
        }

        const bought = player.buy(this);
        if (bought) {
            console.log(`[Property] ${player.name} bought ${this.name} for $${this.price}`);
        }
        return bought;
    }
}