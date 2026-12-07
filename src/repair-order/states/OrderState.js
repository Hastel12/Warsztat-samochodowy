export class OrderState {
    #order;
    name = "Nieznany";

    constructor(order) {
        this.#order = order;
    }

    get order() {
        return this.#order;
    }

    #notAllowed(actionName) {
        throw new Error(`Akcja "${actionName}" jest niedozwolona w stanie "${this.name}".`);
    }

    saveDiagnosis() { this.#notAllowed("saveDiagnosis"); }
    async sendQuote() { this.#notAllowed("sendQuote"); }
    approveQuote() { this.#notAllowed("approveQuote"); }
    rejectQuote() { this.#notAllowed("rejectQuote"); }
    requestParts() { this.#notAllowed("requestParts"); }
    issueParts() { this.#notAllowed("issueParts"); }
    orderMissingParts() { this.#notAllowed("orderMissingParts"); }
    startRepair() { this.#notAllowed("startRepair"); }
    completeRepair() { this.#notAllowed("completeRepair"); }
    async notifyReadyForPickup() { this.#notAllowed("notifyReadyForPickup"); }
    registerPickup() { this.#notAllowed("registerPickup"); }

    isEditable() {
        return true;
    }
}