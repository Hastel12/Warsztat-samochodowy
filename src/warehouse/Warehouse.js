export class Warehouse {
    #catalog;

    constructor(catalog = []) {
        this.#catalog = catalog;
    }

    checkAvailability(items = []) {
        const missing = items.filter((item) => item.part.stockQuantity < item.quantity);
        return {
            available: missing.length === 0,
            missing,
        };
    }

    issueParts(items = []) {
        const report = this.checkAvailability(items);
        if (!report.available) {
            throw new Error("Brak wystarczającej liczby części na stanie magazynowym.");
        }
        for (const item of items) {
            item.part._adjustStock(-item.quantity);
        }
    }

    receiveDelivery(_order, deliveredItems = []) {
        for (const item of deliveredItems) {
            item.part._adjustStock(item.quantity);
        }
    }
}