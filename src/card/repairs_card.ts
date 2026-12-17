import { Card } from "./card.js";
import { Street } from "../tile/index.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

// "For each house pay $25. For each hotel pay $100"
export class RepairsCard extends Card {
    private readonly _perHouse: number;
    private readonly _perHotel: number;

    constructor(description: string, perHouse: number, perHotel: number) {
        super(description);
        this._perHouse = perHouse;
        this._perHotel = perHotel;
    }

    override apply(player: Player, game: Game): void {
        let houses = 0;
        let hotels = 0;

        for (const property of game.propertiesOwnedBy(player)) {
            if (!(property instanceof Street)) continue;
            // Street counts 1-4 as houses and 5 as a hotel
            if (property.totalHouses >= 5) hotels += 1;
            else houses += property.totalHouses;
        }

        const cost = houses * this._perHouse + hotels * this._perHotel;
        const shortfall = player.pay(cost, game.bank);
        console.log(`[Card] ${player.name} repairs: ${houses} houses, ${hotels} hotels = $${cost}${shortfall > 0 ? ` (debt +$${shortfall})` : ""}: "${this.description}"`);
    }
}