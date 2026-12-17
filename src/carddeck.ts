import {
    AdvanceToCard,
    AdvanceNearestCard,
    CollectCard,
    PayCard,
    MoveBackCard,
    GoToJailCard,
    JailFreeCard,
    CollectFromPlayersCard,
    PayEachPlayerCard,
    RepairsCard,
} from "./card/index.js";
import { Deck } from "./deck.js";

// Functions, so every new Game gets its own fresh card objects
export function createChanceDeck(): Deck {
    return new Deck("chance", [
        new AdvanceToCard("Advance to Boardwalk", 39),
        new AdvanceToCard("Advance to GO (Collect $200)", 0),
        new AdvanceToCard("Advance to Illinois Avenue. If you pass GO, collect $200", 24),
        new AdvanceToCard("Advance to St. Charles Place. If you pass GO, collect $200", 11),
        new AdvanceNearestCard("Advance to the nearest Railroad", "station"),
        new AdvanceNearestCard("Advance to the nearest Railroad", "station"),
        new AdvanceNearestCard("Advance token to nearest Utility", "utility"),
        new CollectCard("Bank pays you dividend of $50", 50),
        new JailFreeCard("Get Out of Jail Free", "chance"),
        new MoveBackCard("Go Back 3 Spaces", 3),
        new GoToJailCard("Go to Jail. Go directly to Jail, do not pass GO, do not collect $200"),
        new RepairsCard("Make general repairs on all your property. For each house pay $25. For each hotel pay $100", 25, 100),
        new PayCard("Speeding fine $15", 15),
        new AdvanceToCard("Take a trip to Reading Railroad. If you pass GO, collect $200", 5),
        new PayEachPlayerCard("You have been elected Chairman of the Board. Pay each player $50", 50),
        new CollectCard("Your building loan matures. Collect $150", 150),
    ]);
}

export function createCommunityDeck(): Deck {
    return new Deck("community", [
        new AdvanceToCard("Advance to GO (Collect $200)", 0),
        new CollectCard("Bank error in your favor. Collect $200", 200),
        new PayCard("Doctor's fee. Pay $50", 50),
        new CollectCard("From sale of stock you get $50", 50),
        new JailFreeCard("Get Out of Jail Free", "community"),
        new GoToJailCard("Go to Jail. Go directly to Jail, do not pass GO, do not collect $200"),
        new CollectFromPlayersCard("Grand Opera Night. Collect $50 from every player for opening night seats", 50),
        new CollectCard("Holiday fund matures. Receive $100", 100),
        new CollectCard("Income tax refund. Collect $20", 20),
        new CollectFromPlayersCard("It is your birthday. Collect $10 from every player", 10),
        new CollectCard("Life insurance matures. Collect $100", 100),
        new PayCard("Pay hospital fees of $100", 100),
        new PayCard("Pay school fees of $50", 50),
        new CollectCard("Receive $25 consultancy fee", 25),
        new RepairsCard("You are assessed for street repair. $40 per house. $115 per hotel", 40, 115),
        new CollectCard("You have won second prize in a beauty contest. Collect $10", 10),
        new CollectCard("You inherit $100", 100),
    ]);
}