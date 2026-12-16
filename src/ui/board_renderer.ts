import type { Game } from "../game.js";
import type { Tile } from "../tile/index.js";
import { Property, Street, Station, Util, TaxTile, CardTile } from "../tile/index.js";

const STREET_COLORS: Record<string, string> = {
    brown: "#955436",
    "light-blue": "#aae0fa",
    pink: "#d93a96",
    orange: "#f7941d",
    red: "#ed1b24",
    yellow: "#fef200",
    green: "#1fb25a",
    "dark-blue": "#0072bb",
};

const PLAYER_COLORS = ["#e63946", "#2a9d8f", "#f4a261", "#6a4c93", "#1d3557", "#ff6fb5"];

// The DOM pieces of one tile that change while playing
interface TileView {
    root: HTMLElement;
    owner: HTMLElement;
    tokens: HTMLElement;
}

export class BoardRenderer {
    private readonly _game: Game;
    private readonly _boardEl: HTMLElement;
    private readonly _views: TileView[] = [];

    constructor(game: Game, boardEl: HTMLElement) {
        this._game = game;
        this._boardEl = boardEl;
        this.buildTiles();
    }

    //======================================================================================================================================
    // Helpers

    // Board index (0 = GO, bottom right) -> CSS grid cell on an 11x11 grid, going clockwise
    private static gridPosition(index: number): { row: number; col: number } {
        if (index <= 10) return { row: 11, col: 11 - index };          // bottom row, right to left
        if (index <= 20) return { row: 11 - (index - 10), col: 1 };    // left column, bottom to top
        if (index <= 30) return { row: 1, col: 1 + (index - 20) };     // top row, left to right
        return { row: 1 + (index - 30), col: 11 };                     // right column, top to bottom
    }

    private static isCorner(index: number): boolean {
        return index % 10 === 0;
    }

    private playerColor(index: number): string {
        return PLAYER_COLORS[index % PLAYER_COLORS.length] ?? "#000000";
    }

    private priceLabel(tile: Tile): string {
        if (tile instanceof Property) return `$${tile.price}`;
        if (tile instanceof TaxTile) return `Pay $${tile.taxAmount}`;
        return "";
    }

    private tileClass(tile: Tile): string {
        if (tile instanceof Street) return "tile-street";
        if (tile instanceof Station) return "tile-station";
        if (tile instanceof Util) return "tile-util";
        if (tile instanceof TaxTile) return "tile-tax";
        if (tile instanceof CardTile) return `tile-${tile.deck}`;
        return "tile-special";
    }

    //======================================================================================================================================
    // Building (once)

    private buildTiles(): void {
        this._game.board.forEach((tile, index) => {
            const { row, col } = BoardRenderer.gridPosition(index);

            const root = document.createElement("div");
            root.className = `tile ${this.tileClass(tile)}${BoardRenderer.isCorner(index) ? " corner" : ""}`;
            root.style.gridRow = String(row);
            root.style.gridColumn = String(col);
            root.title = tile.name;

            if (tile instanceof Street) {
                const band = document.createElement("div");
                band.className = "band";
                band.style.background = STREET_COLORS[tile.streetColor] ?? "#999999";
                root.appendChild(band);
            }

            if (tile.imageUrl) {
                const img = document.createElement("img");
                img.className = "tile-img";
                img.src = tile.imageUrl;
                img.alt = "";
                img.addEventListener("error", () => img.remove()); // missing file -> just no picture
                root.appendChild(img);
            }

            const name = document.createElement("div");
            name.className = "tile-name";
            name.textContent = tile.name;
            root.appendChild(name);

            const price = document.createElement("div");
            price.className = "tile-price";
            price.textContent = this.priceLabel(tile);
            root.appendChild(price);

            const owner = document.createElement("div");
            owner.className = "owner";
            owner.hidden = true;
            root.appendChild(owner);

            const tokens = document.createElement("div");
            tokens.className = "tokens";
            root.appendChild(tokens);

            this._boardEl.appendChild(root);
            this._views.push({ root, owner, tokens });
        });
    }

    //======================================================================================================================================
    // Rendering (every time something changes)

    render(): void {
        this.renderTiles();
        this.renderTokens();
    }

    private renderTiles(): void {
        const players = this._game.playerList;

        this._game.board.forEach((tile, index) => {
            const view = this._views[index];
            if (!view) return;

            view.owner.hidden = true;
            if (tile instanceof Property && tile.ownerId !== null) {
                const ownerIndex = players.findIndex((p) => p.id === tile.ownerId);
                if (ownerIndex >= 0) {
                    view.owner.hidden = false;
                    view.owner.style.background = this.playerColor(ownerIndex);
                }
            }
            view.root.classList.toggle("mortgaged", tile instanceof Property && tile.mortgaged);
        });
    }

    private renderTokens(): void {
        this._views.forEach((view) => view.tokens.replaceChildren());

        const players = this._game.playerList;
        const current = this._game.currentPlayer;

        players.forEach((player, index) => {
            if (player.bankrupt) return;
            const view = this._views[player.position];
            if (!view) return;

            const token = document.createElement("span");
            token.className = "token";
            if (player === current) token.classList.add("active");
            if (player.inJail) token.classList.add("jailed");
            token.style.background = this.playerColor(index);
            token.title = player.name;
            token.textContent = player.name.charAt(0).toUpperCase();
            view.tokens.appendChild(token);
        });
    }

    // Player cards in the middle of the board
    renderPlayers(container: HTMLElement): void {
        container.replaceChildren();
        const current = this._game.currentPlayer;

        this._game.playerList.forEach((player, index) => {
            const card = document.createElement("div");
            card.className = "player-card";
            if (player === current) card.classList.add("active");
            if (player.bankrupt) card.classList.add("bankrupt");
            card.style.borderLeftColor = this.playerColor(index);

            const lines: string[] = [
                `${player === current ? "▶ " : ""}${player.name}`,
                `$${player.balance}${player.debt > 0 ? `  (debt $${player.debt})` : ""}`,
                `${this._game.propertiesOwnedBy(player).length} properties`,
            ];
            if (player.inJail) lines.push(`In jail ${player.roundsInJail}/3`);
            if (player.savedCards.length > 0) lines.push(`Jail cards: ${player.savedCards.length}`);

            lines.forEach((text, i) => {
                const line = document.createElement("div");
                line.className = i === 0 ? "player-name" : "player-line";
                line.textContent = text;
                card.appendChild(line);
            });
            container.appendChild(card);
        });
    }
}