import {
    Tile,
    CardTile,
    ToJail,
    TaxTile,
    Street,
    Station,
    Util,
} from "./tile/index.js";

// Lightweight corner helper extending Tile for GO and Free Parking (indices 0 and 20)
class CornerTile extends Tile {
    constructor(id: string, name: string) {
        super(id, name, 0);
    }
}

export const BOARD_TILES: Tile[] = [
    // 0 - 9 (Bottom Row: GO -> Jail / Just Visiting)
    new CornerTile("go", "GO"),
    new CardTile("chance-2", "Chance", "chance"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new CardTile("chance-2", "Chance", "chance"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new CardTile("chance-2", "Chance", "chance"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new CardTile("chance-2", "Chance", "chance"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new CardTile("chance-2", "Chance", "chance"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new CardTile("chance-2", "Chance", "chance"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new CardTile("chance-2", "Chance", "chance"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new Street("mediterranean-ave", "Mediterranean Avenue", 60, 2, "brown"),
    new CardTile("community-chest-1", "Community Chest", "community"),
    new Street("baltic-ave", "Baltic Avenue", 60, 4, "brown"),
    new TaxTile("income-tax", "Income Tax", 200),
    new Station("reading-rr", "Reading Railroad", 200, 25),
    new Street("oriental-ave", "Oriental Avenue", 100, 6, "light-blue"),
    new CardTile("chance-1", "Chance", "chance"),
    new Street("vermont-ave", "Vermont Avenue", 100, 6, "light-blue"),
    new Street("connecticut-ave", "Connecticut Avenue", 120, 8, "light-blue"),

    // 10 - 19 (Left Column: Jail -> Free Parking)
    new ToJail("jail", "Jail / Just Visiting"),
    new Street("st-charles-place", "St. Charles Place", 140, 10, "pink"),
    new Util("electric-company", "Electric Company", 150, 4),
    new Street("states-ave", "States Avenue", 140, 10, "pink"),
    new Street("virginia-ave", "Virginia Avenue", 160, 12, "pink"),
    new Station("pennsylvania-rr", "Pennsylvania Railroad", 200, 25),
    new Street("st-james-place", "St. James Place", 180, 14, "orange"),
    new CardTile("community-chest-2", "Community Chest", "community"),
    new Street("tennessee-ave", "Tennessee Avenue", 180, 14, "orange"),
    new Street("new-york-ave", "New York Avenue", 200, 16, "orange"),

    // 20 - 29 (Top Row: Free Parking -> Go To Jail)
    new CornerTile("free-parking", "Free Parking"),
    new Street("kentucky-ave", "Kentucky Avenue", 220, 18, "red"),
    new CardTile("chance-2", "Chance", "chance"),
    new Street("indiana-ave", "Indiana Avenue", 220, 18, "red"),
    new Street("illinois-ave", "Illinois Avenue", 240, 20, "red"),
    new Station("bo-rr", "B. & O. Railroad", 200, 25),
    new Street("atlantic-ave", "Atlantic Avenue", 260, 22, "yellow"),
    new Street("ventnor-ave", "Ventnor Avenue", 260, 22, "yellow"),
    new Util("water-works", "Water Works", 150, 4),
    new Street("marvin-gardens", "Marvin Gardens", 280, 24, "yellow"),

    // 30 - 39 (Right Column: Go To Jail -> Boardwalk)
    new ToJail("go-to-jail", "Go To Jail", true),
    new Street("pacific-ave", "Pacific Avenue", 300, 26, "green"),
    new Street("north-carolina-ave", "North Carolina Avenue", 300, 26, "green"),
    new CardTile("community-chest-3", "Community Chest", "community"),
    new Street("pennsylvania-ave", "Pennsylvania Avenue", 320, 28, "green"),
    new Station("short-line", "Short Line", 200, 25),
    new CardTile("chance-3", "Chance", "chance"),
    new Street("park-place", "Park Place", 350, 35, "dark-blue"),
    new TaxTile("luxury-tax", "Luxury Tax", 100),
    new Street("boardwalk", "Boardwalk", 400, 50, "dark-blue"),
];