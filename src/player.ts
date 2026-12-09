export class Player {
	private readonly _id: string;
	private _name: string;
	private _balance: number;
	private _debt: number;
	private _roundsInJail: number;
	private _position: number;
	private _inJail: boolean;
	private _bankrupt: boolean;
	private _propList: string[] = [];
	private _savedCards: string[] = [];

	constructor(id: string, name: string, startingCash = 1500) {
		this._id = id;
		this._name = name;
		this._balance = startingCash;
		this._position = 0;
		this._debt = 0;
		this._roundsInJail = 0;
		this._inJail = false;
		this._bankrupt = false;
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
	pay(): void {
		
	}
}