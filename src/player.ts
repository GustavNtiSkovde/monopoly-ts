import type { Property } from "./index.js";
export class Player {
	private readonly _id: string;
	private _name: string;
	private _balance = 2000;
	private _debt = 0;
	private _roundsInJail = 0;
	private _position = 0;
	private _inJail = false;
	private _bankrupt = false;
	private _propList: string[] = [];
	private _savedCards: string[] = [];

	constructor(id: string, name: string) {
		this._id = id;
		this._name = name;
	}

	//======================================================================================================================================
	// Strings

	// Get only, should not change
	get id(): string {
		return this._id;
	}

	// Name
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

	// Balance
	get balance(): number {
		return this._balance;
	}

	set balance(value: number) {
		if (value < 0) {
			throw new Error("Balance cannot be negative");
		}
		this._balance = value;
	}

	// Debt
	get debt(): number {
		return this._debt;
	}

	set debt(value: number) {
		if (value < 0) {
			throw new Error("Debt cannot be negative")
		}
		this._debt = value
	}

	// RoundsInJail
	get roundsInJail(): number {
		return this._roundsInJail;
	}

	set roundsInJail(value: number) {
		if (value < 0) {
			throw new Error("RoundsInJail cannot be negative")
		}
		this._roundsInJail = value
	}
	//======================================================================================================================================
	// Bools

	// Jail status
	get inJail(): boolean {
		return this._inJail;
	}

	set inJail(value: boolean) {
		this._inJail = value;
	}

	// Bankrupt status
	get bankrupt(): boolean {
		return this._bankrupt;
	}

	set bankrupt(value: boolean) {
		this._bankrupt = value;
	}
	//======================================================================================================================================
	// Lists 

	//Property List
	get propList(): readonly string[] {
		return this._propList;
	}

	//Saved Cards List
	get savedCards(): readonly string[] {
		return this._savedCards;
	}

	//======================================================================================================================================
	// Methods
	pay(amount: number): void {
		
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

	sell(): void {
		
	}

	useCard(): void {
		
	}

	freeFromJail(currentPairCount: number): void {
		if (this._inJail) {
			if (this._roundsInJail >= 3 || currentPairCount >= 1 ) {
				this._inJail = false;
				this._roundsInJail = 0;
			}
		}		
	}

	addSavedCard(card: string): void {
		this._savedCards.push(card);
	}

	removeSavedCard(card: string): boolean {
		const index = this._savedCards.indexOf(card);
		if (index === -1) return false;
		this._savedCards.splice(index, 1);
		return true;
	}
}