import { Property } from "./property.js";
import type { RentContext } from "./property.js";

export class Station extends Property {
    constructor(id: string, name: string, price: number, rent: number) {
        super(id, name, price, rent);
    }

    override rentCalc(context: RentContext = {}): number {
        if (this.mortgaged) return 0;

        const ownedStations =
            context.ownerProperties?.filter(
                (prop): prop is Station => prop instanceof Station && prop.ownerId === this.ownerId
            ).length ?? 1;

        if (ownedStations <= 0) return 0;
        return this.rent * Math.pow(2, ownedStations - 1); // 25, 50, 100, 200
    }
}