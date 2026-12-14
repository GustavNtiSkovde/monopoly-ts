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
		const targetPos = this._value;
		if (targetPos < player.position || (targetPos === 0 && player.position !== 0)) {
			game.bank.payPassGo(player);
		}
		player.position = targetPos;
		game.resolveTile(player);
	}

	moveRelative(player: Player, game: Game): void {
		player.position += this._value;
		game.resolveTile(player);
	}

	moveToNearest(player: Player, game: Game): void {
		// Railroads: [5, 15, 25, 35], Utilities: [12, 28]
		const targets = this._value === 12 ? [12, 28] : [5, 15, 25, 35];
		const nextTarget = targets.find((pos) => pos > player.position) ?? targets[0];
		if (nextTarget === undefined) return;

		if (nextTarget < player.position) {
			game.bank.payPassGo(player);
		}
		player.position = nextTarget;
		game.resolveTile(player);
	}

	moneyPlayerHandler(player: Player, game: Game): void {
		if (this._value > 0) {
			game.bank.payCurrentPlayer(player, this._value);
		} else if (this._value < 0) {
			const cost = Math.abs(this._value);
			if (player.balance >= cost) {
				player.balance -= cost;
			} else {
				player.debt += cost - player.balance;
				player.balance = 0;
			}
		}
	}

	sendToJail(player: Player, game: Game): void {
		player.position = 10;
		player.inJail = true;
		player.roundsInJail = 0;
		game.currentPairCount = 0;
	}

	giveJailCard(player: Player): void {
		player.addSavedCard(this._cardDescription);
	}

	transferBetweenPlayers(player: Player, game: Game): void {
		const perPlayerAmount = Math.abs(this._value);

		for (const other of game.playerList) {
			if (other.id === player.id || other.bankrupt) continue;

			if (this._value > 0) {
				// Collect from every other player
				const paid = Math.min(other.balance, perPlayerAmount);
				other.balance -= paid;
				if (paid < perPlayerAmount) {
					other.debt += perPlayerAmount - paid;
				}
				player.balance += paid;
			} else {
				// Pay every other player (Chairman of the Board)
				const paid = Math.min(player.balance, perPlayerAmount);
				player.balance -= paid;
				if (paid < perPlayerAmount) {
					player.debt += perPlayerAmount - paid;
				}
				other.balance += paid;
			}
		}
	}

	chargeRepairs(player: Player): void {
		void player;
	}
}