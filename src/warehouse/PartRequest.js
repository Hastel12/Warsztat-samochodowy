export class PartRequest {
    #id;
    #items;
    #isIssued;
    #issuedAt;

    constructor({ id = crypto.randomUUID(), items = [], isIssued = false, issuedAt = null }) {
        this.#id = id;
        this.#items = items;
        this.#isIssued = Boolean(isIssued);
        this.#issuedAt = issuedAt;
    }

    get id() { return this.#id; }
    get items() { return this.#items; }
    get isIssued() { return this.#isIssued; }
    get issuedAt() { return this.#issuedAt; }

    _markIssued(date) {
        this.#isIssued = true;
        this.#issuedAt = date;
    }
}