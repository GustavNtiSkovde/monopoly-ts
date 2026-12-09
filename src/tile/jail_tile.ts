import { Tile } from "../index.js";

export class JailTile extends Tile {
  // Add jail-specific fields/methods later (e.g., isGoToJail)
    constructor(id: string, name: string) {
        super(id, name, 0);
    }
}