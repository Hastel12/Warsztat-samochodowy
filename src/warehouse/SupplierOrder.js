export class SupplierOrder {
    #id;
    #supplierName;
    #orderDate;
    #expectedDeliveryDate;
    #status;
    #orderedItems;

    constructor({
                    id = crypto.randomUUID(),
                    supplierName,
                    orderDate = new Date(),
                    expectedDeliveryDate = null,
                    status = "Utworzone",
                    orderedItems = [],
                }) {
        this.#id = id;
        this.#supplierName = supplierName;
        this.#orderDate = orderDate;
        this.#expectedDeliveryDate = expectedDeliveryDate;
        this.#status = status;
        this.#orderedItems = orderedItems;
    }

    get id() { return this.#id; }
    get supplierName() { return this.#supplierName; }
    get orderDate() { return this.#orderDate; }
    get expectedDeliveryDate() { return this.#expectedDeliveryDate; }
    get status() { return this.#status; }
    get orderedItems() { return this.#orderedItems; }
}