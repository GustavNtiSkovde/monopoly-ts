import type { Game, Player } from "./index.js";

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

	useCard(player: Player, game: Game): void {
		switch (this._cardType) {
			case "collect":
			case "pay":
				this.moneyPlayerHandler(player, game);
				break;

			case "advance-to":
				this.moveTo(player, game);
				break;

			case "move-back":
				this.moveRelative(player, game);
				break;

			case "advance-nearest":
				this.moveToNearest(player, game);
				break;

			case "go-to-jail":
				this.sendToJail(player, game);
				break;

			case "get-out-of-jail":
				this.giveJailCard(player);
				break;

			case "chairman":
			case "collect-from-players":
				this.transferBetweenPlayers(player, game);
				break;

			case "repairs":
				this.chargeRepairs(player);
				break;

			default:
				throw new Error(`Unknown card type: ${this._cardType}`);
		}
	}

	moveTo(player: Player, game: Game): void {
		const fromPos = player.position;
		const targetPos = this._value;
		if (targetPos < player.position || (targetPos === 0 && player.position !== 0)) {
			game.bank.payPassGo(player);
			console.log(`[Card] ${player.name} passed GO while advancing to tile ${targetPos} (from ${fromPos})`);
		}
		player.position = targetPos;
		console.log(`[Card] ${player.name} moved from ${fromPos} to ${player.position}: "${this._cardDescription}"`);
		game.resolveTile(player);
	}

	moveRelative(player: Player, game: Game): void {
		const fromPos = player.position;
		player.position += this._value;
		console.log(`[Card] ${player.name} moved ${this._value} spaces from ${fromPos} to ${player.position}: "${this._cardDescription}"`);
		game.resolveTile(player);
	}

	moveToNearest(player: Player, game: Game): void {
		const fromPos = player.position;
		// Railroads: [5, 15, 25, 35], Utilities: [12, 28]
		const targets = this._value === 12 ? [12, 28] : [5, 15, 25, 35];
		const nextTarget = targets.find((pos) => pos > player.position) ?? targets[0];
		if (nextTarget === undefined) return;

		if (nextTarget < player.position) {
			game.bank.payPassGo(player);
			console.log(`[Card] ${player.name} passed GO heading to nearest target ${nextTarget}`);
		}
		player.position = nextTarget;
		console.log(`[Card] ${player.name} moved to nearest target from ${fromPos} to ${player.position}: "${this._cardDescription}"`);
		game.resolveTile(player);
	}

	moneyPlayerHandler(player: Player, game: Game): void {
		if (this._value > 0) {
			game.bank.payCurrentPlayer(player, this._value);
			console.log(`[Card] ${player.name} received $${this._value} (balance: $${player.balance}): "${this._cardDescription}"`);
		} else if (this._value < 0) {
			const cost = Math.abs(this._value);
			if (player.balance >= cost) {
				player.balance -= cost;
				console.log(`[Card] ${player.name} paid $${cost} (balance: $${player.balance}): "${this._cardDescription}"`);
			} else {
				const shortfall = cost - player.balance;
				player.debt += shortfall;
				player.balance = 0;
				console.log(`[Card] ${player.name} paid $${cost - shortfall} and took $${shortfall} debt (debt: $${player.debt}): "${this._cardDescription}"`);
			}
		}
	}

	sendToJail(player: Player, game: Game): void {
		const fromPos = player.position;
		player.position = 10;
		player.inJail = true;
		player.roundsInJail = 0;
		game.currentPairCount = 0;
		console.log(`[Card] ${player.name} sent to Jail from tile ${fromPos}: "${this._cardDescription}"`);
	}

	giveJailCard(player: Player): void {
		player.addSavedCard(this._cardDescription);
		console.log(`[Card] ${player.name} received saved card "${this._cardDescription}" (total saved: ${player.savedCards.length})`);
	}

	transferBetweenPlayers(player: Player, game: Game): void {
		const perPlayerAmount = Math.abs(this._value);

		for (const other of game.playerList) {
			if (other.id === player.id || other.bankrupt) continue;

			if (this._value > 0) {
				const paid = Math.min(other.balance, perPlayerAmount);
				other.balance -= paid;
				const shortfall = perPlayerAmount - paid;
				if (shortfall > 0) {
					other.debt += shortfall;
				}
				player.balance += paid;
				console.log(`[Card] ${player.name} collected $${paid} from ${other.name} (shortfall/debt: $${shortfall}) for "${this._cardDescription}"`);
			} else {
				const paid = Math.min(player.balance, perPlayerAmount);
				player.balance -= paid;
				const shortfall = perPlayerAmount - paid;
				if (shortfall > 0) {
					player.debt += shortfall;
				}
				other.balance += paid;
				console.log(`[Card] ${player.name} paid $${paid} to ${other.name} (shortfall/debt: $${shortfall}) for "${this._cardDescription}"`);
			}
		}
	}

	chargeRepairs(player: Player): void {
		console.log(`[Card] Repairs triggered for ${player.name} (not yet calculated): "${this._cardDescription}"`);
		void player;
	}
}