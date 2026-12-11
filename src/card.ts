export class Card {
	private _cardType: string;
	private _cardDescription: string;
	private _value: number;

	constructor(type: string, description: string, value: number) {
		this._cardType = type;
		this._cardDescription = description;
		this._value = value;
	}

	//======================================================================================================================================
	// Strings

	get cardType(): string{
		return this._cardType
	}

	get cardDescription(): string {
		return this._cardDescription;
	}
	//======================================================================================================================================
	// Numbers

	get value(): number {
		return this._value;
	}
	//======================================================================================================================================
	// Bools

	
	//======================================================================================================================================
	// Lists 


	//======================================================================================================================================
	// Methods

	moveTo(): void {

	}
	moneyPlayerHandler(): void {
		
	}
}