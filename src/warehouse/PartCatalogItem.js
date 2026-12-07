export class PartCatalogItem {
    #id;
    #sku;
    #name;
    #stockQuantity;
    #unitPrice;

    constructor({ id, sku, name, stockQuantity = 0, unitPrice = 0 }) {
        this.#id = id;
        this.#sku = sku;
        this.#name = name;
        this.#stockQuantity = stockQuantity;
        this.#unitPrice = unitPrice;
    }

    get id() { return this.#id; }
    get sku() { return this.#sku; }
    get name() { return this.#name; }
    get stockQuantity() { return this.#stockQuantity; }
    get unitPrice() { return this.#unitPrice; }

    _adjustStock(delta) {
        this.#stockQuantity += delta;
    }
}