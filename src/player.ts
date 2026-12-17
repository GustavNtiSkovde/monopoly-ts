import type { Property } from "./tile/index.js";
import type { JailFreeCard } from "./card/index.js";
import type { Payee } from "./payee.js";

export class Player implements Payee {
    private readonly _id: string;
    private _name: string;
    private _balance = 1500;
    private _debt = 0;
    private _roundsInJail = 0;
    private _position = 0;
    private _inJail = false;
    private _bankrupt = false;
    private _propList: string[] = [];
    private _savedCards: JailFreeCard[] = [];

    constructor(id: string, name: string) {
        this._id = id;
        this._name = name;
    }

    //======================================================================================================================================
    // Strings

    get id(): string {
        return this._id;
    }

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        if (value.trim().length === 0) {
            throw new Error("Player name cannot be empty");
        }
        this._name = value.trim();
    }

    //======================================================================================================================================
    // Numbers

    // Position (wraps around the 40-space board automatically)
    get position(): number {
        return this._position;
    }

    set position(value: number) {
        this._position = ((value % 40) + 40) % 40;
    }

    get balance(): number {
        return this._balance;
    }

    set balance(value: number) {
        if (value < 0) {
            throw new Error("Balance cannot be negative");
        }
        this._balance = value;
    }

    get debt(): number {
        return this._debt;
    }

    set debt(value: number) {
        if (value < 0) {
            throw new Error("Debt cannot be negative");
        }
        this._debt = value;
    }

    get roundsInJail(): number {
        return this._roundsInJail;
    }

    set roundsInJail(value: number) {
        if (value < 0) {
            throw new Error("RoundsInJail cannot be negative");
        }
        this._roundsInJail = value;
    }

    //======================================================================================================================================
    // Bools

    get inJail(): boolean {
        return this._inJail;
    }

    set inJail(value: boolean) {
        this._inJail = value;
    }

    get bankrupt(): boolean {
        return this._bankrupt;
    }

    set bankrupt(value: boolean) {
        this._bankrupt = value;
    }

    //======================================================================================================================================
    // Lists

    get propList(): readonly string[] {
        return this._propList;
    }

    get savedCards(): readonly JailFreeCard[] {
        return this._savedCards;
    }

    //======================================================================================================================================
    // Methods
		
    // Pays as much as possible, turns the rest into debt and returns the shortfall
    pay(amount: number, payee?: Payee): number {
        if (amount <= 0 || this._bankrupt) return 0;

        const paid = Math.min(this._balance, amount);
        this.balance -= paid;
        payee?.receive(paid);

        const shortfall = amount - paid;
        if (shortfall > 0) {
            this.debt += shortfall;
        }
        return shortfall;
    }

    receive(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
        }
    }

    canPay(amount: number): boolean {
        if (amount < 0) return false;
        return !this._bankrupt && this._balance >= amount;
    }

    addProperty(propertyId: string): void {
        if (!this._propList.includes(propertyId)) {
            this._propList.push(propertyId);
        }
    }

    buy(property: Property): boolean {
        const price = property.price;
        if (property.owned || !this.canPay(price)) {
            return false;
        }

        this.balance -= price;
        property.ownerId = this._id;
        this.addProperty(property.id);
        return true;
    }

    sell(): void {}

    freeFromJail(currentPairCount: number): void {
        if (this._inJail) {
            if (this._roundsInJail >= 3 || currentPairCount >= 1) {
                this._inJail = false;
                this._roundsInJail = 0;
            }
        }
    }

    addSavedCard(card: JailFreeCard): void {
        this._savedCards.push(card);
    }

    // Removes and returns one saved Get Out of Jail Free card (Game puts it back in its deck)
    takeJailCard(): JailFreeCard | undefined {
        return this._savedCards.shift();
    }
}