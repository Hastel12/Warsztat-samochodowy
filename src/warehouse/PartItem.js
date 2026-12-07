export class PartItem {
    #part;
    #quantity;

    constructor({ part, quantity }) {
        this.#part = part;
        this.#quantity = quantity;
    }

    get part() { return this.#part; }
    get quantity() { return this.#quantity; }

    validate() {
        return Boolean(this.#part) && Number.isFinite(this.#quantity) && this.#quantity > 0;
    }
}