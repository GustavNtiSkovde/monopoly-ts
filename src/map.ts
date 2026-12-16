import {
    Tile,
    GoTile,
    JailTile,
    GoToJailTile,
    FreeParkingTile,
    CardTile,
    TaxTile,
    Street,
    Station,
    Util,
} from "./tile/index.js";

// A function (not a constant) so every `new Game()` gets its own fresh tiles
// and owned-property state is never shared between games.
export function createBoardTiles(): Tile[] {
    return [
        // 0 - 9
        new GoTile(),                                                         // 0
        new Street("mediterranean-ave", "Mediterranean Avenue", 60, 2, "brown"), // 1
        new CardTile("community-chest-1", "Community Chest", "community"),    // 2
        new Street("baltic-ave", "Baltic Avenue", 60, 4, "brown"),            // 3
        new TaxTile("income-tax", "Income Tax", 200),                         // 4
        new Station("reading-rr", "Reading Railroad", 200, 25),               // 5
        new Street("oriental-ave", "Oriental Avenue", 100, 6, "light-blue"),  // 6
        new CardTile("chance-1", "Chance", "chance"),                         // 7
        new Street("vermont-ave", "Vermont Avenue", 100, 6, "light-blue"),    // 8
        new Street("connecticut-ave", "Connecticut Avenue", 120, 8, "light-blue"), // 9

        // 10 - 19
        new JailTile(),                                                       // 10
        new Street("st-charles-place", "St. Charles Place", 140, 10, "pink"), // 11
        new Util("electric-company", "Electric Company", 150, 4),             // 12
        new Street("states-ave", "States Avenue", 140, 10, "pink"),           // 13
        new Street("virginia-ave", "Virginia Avenue", 160, 12, "pink"),       // 14
        new Station("pennsylvania-rr", "Pennsylvania Railroad", 200, 25),     // 15
        new Street("st-james-place", "St. James Place", 180, 14, "orange"),   // 16
        new CardTile("community-chest-2", "Community Chest", "community"),    // 17
        new Street("tennessee-ave", "Tennessee Avenue", 180, 14, "orange"),   // 18
        new Street("new-york-ave", "New York Avenue", 200, 16, "orange"),     // 19

        // 20 - 29
        new FreeParkingTile(),                                                // 20
        new Street("kentucky-ave", "Kentucky Avenue", 220, 18, "red"),        // 21
        new CardTile("chance-2", "Chance", "chance"),                         // 22
        new Street("indiana-ave", "Indiana Avenue", 220, 18, "red"),          // 23
        new Street("illinois-ave", "Illinois Avenue", 240, 20, "red"),        // 24
        new Station("bo-rr", "B. & O. Railroad", 200, 25),                    // 25
        new Street("atlantic-ave", "Atlantic Avenue", 260, 22, "yellow"),     // 26
        new Street("ventnor-ave", "Ventnor Avenue", 260, 22, "yellow"),       // 27
        new Util("water-works", "Water Works", 150, 4),                       // 28
        new Street("marvin-gardens", "Marvin Gardens", 280, 24, "yellow"),    // 29

        // 30 - 39
        new GoToJailTile(),                                                   // 30
        new Street("pacific-ave", "Pacific Avenue", 300, 26, "green"),        // 31
        new Street("north-carolina-ave", "North Carolina Avenue", 300, 26, "green"), // 32
        new CardTile("community-chest-3", "Community Chest", "community"),    // 33
        new Street("pennsylvania-ave", "Pennsylvania Avenue", 320, 28, "green"), // 34
        new Station("short-line", "Short Line", 200, 25),                     // 35
        new CardTile("chance-3", "Chance", "chance"),                         // 36
        new Street("park-place", "Park Place", 350, 35, "dark-blue"),         // 37
        new TaxTile("luxury-tax", "Luxury Tax", 100),                         // 38
        new Street("boardwalk", "Boardwalk", 400, 50, "dark-blue"),           // 39
    ];
}