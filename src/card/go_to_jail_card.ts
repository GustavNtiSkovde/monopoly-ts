import { Card } from "./card.js";
import type { Game } from "../game.js";
import type { Player } from "../player.js";

export class GoToJailCard extends Card {
    constructor(description: string) {
        super(description);
    }

    override apply(player: Player, game: Game): void {
        game.sendToJail(player);
        console.log(`[Card] ${player.name} sent to jail: "${this.description}"`);
    }
}