import { Property } from "./property.js";
import type { RentContext } from "./property.js";

export class Util extends Property {
    constructor(id: string, name: string, price: number, rent: number) {
        super(id, name, price, rent);
    }

    override rentCalc(context: RentContext = {}): number {
        if (this.mortgaged) return 0;

        const roll = context.diceRoll ?? 0;
        const ownedUtils =
            context.ownerProperties?.filter(
                (prop): prop is Util => prop instanceof Util && prop.ownerId === this.ownerId
            ).length ?? 1;

        const multiplier = ownedUtils >= 2 ? 10 : 4;
        return roll * multiplier;
    }
}