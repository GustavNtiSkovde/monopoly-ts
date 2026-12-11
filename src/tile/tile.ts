export abstract class Tile {
    private readonly _id: string;
    private _name: string;
    private _value: number;

    constructor(id: string, name: string, value = 0) {
        this._id = id;
        this._name = name;
        this._value = value;
    }

    get id(): string {
        return this._id;
    }

    get name(): string {
        return this._name;
    }

    get value(): number {
        return this._value;
    }

    set value(val: number) {
        if (val < 0) {
            throw new Error("Tile value cannot be negative");
        }
        this._value = val;
    }
}