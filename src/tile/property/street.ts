import { Property } from "./property.js";
import type { RentContext } from "./property.js";
import type { Player } from "../../player.js";
import type { Game } from "../../game.js";

// Temporary until a PropertyGroup class exists
const GROUP_SIZES: Record<string, number> = { brown: 2, "dark-blue": 2 };
const DEFAULT_GROUP_SIZE = 3;

export class Street extends Property {
    private _streetColor: string;
    private _totalHouses = 0;

    constructor(id: string, name: string, price: number, rent: number, color: string) {
        super(id, name, price, rent);
        this._streetColor = color;
    }

    //======================================================================================================================================
    // Strings

    get streetColor(): string {
        return this._streetColor;
    }

    //======================================================================================================================================
    // Numbers

    get totalHouses(): number {
        return this._totalHouses;
    }

    //======================================================================================================================================
    // Methods

    protected override buildRentContext(owner: Player, game: Game): RentContext {
        const base = super.buildRentContext(owner, game);
        const sameColor =
            base.ownerProperties?.filter(
                (prop): prop is Street => prop instanceof Street && prop.streetColor === this._streetColor
            ).length ?? 0;
        const needed = GROUP_SIZES[this._streetColor] ?? DEFAULT_GROUP_SIZE;
        return { ...base, hasFullColorSet: sameColor >= needed };
    }

    override rentCalc(context: RentContext = {}): number {
        if (this.mortgaged) return 0;

        if (this._totalHouses <= 0) {
            return context.hasFullColorSet ? this.rent * 2 : this.rent;
        }

        // TODO: replace with a real rent table [base, 1h, 2h, 3h, 4h, hotel]
        const houseMultipliers = [1, 5, 15, 45, 80, 100];
        const index = Math.min(this._totalHouses, houseMultipliers.length - 1);
        const mult = houseMultipliers[index] ?? 1;
        return this.rent * mult;
    }

    build(): boolean {
        return true;
    }
}