export class Quote {
    #partsCost;
    #laborCost;
    #totalCost;
    #sentAt;
    #decisionAt;

    constructor({ partsCost = 0, laborCost = 0, sentAt = new Date(), decisionAt = null }) {
        this.#partsCost = partsCost;
        this.#laborCost = laborCost;
        this.#sentAt = sentAt;
        this.#decisionAt = decisionAt;
        this.#totalCost = this.calculateTotal();
    }

    get partsCost() { return this.#partsCost; }
    get laborCost() { return this.#laborCost; }
    get totalCost() { return this.#totalCost; }
    get sentAt() { return this.#sentAt; }
    get decisionAt() { return this.#decisionAt; }

    calculateTotal() {
        this.#totalCost = Number(this.#partsCost) + Number(this.#laborCost);
        return this.#totalCost;
    }

    _markDecision(date) {
        this.#decisionAt = date;
    }
}