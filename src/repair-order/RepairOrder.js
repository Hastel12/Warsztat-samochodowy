import { AcceptedState } from "./states/AcceptedState.js";


import { StatusHistoryEntry } from "./StatusHistoryEntry.js";

export class RepairOrder {
    #id;
    #orderNumber;
    #customer;
    #vehicle;
    #issueDescription;
    #currentState;
    #diagnosis;
    #quote;
    #partRequest;
    #history;
    #createdAt;
    #pickedUpAt;

    constructor({
                    id,
                    orderNumber,
                    customer,
                    vehicle,
                    issueDescription = "",
                    createdAt = new Date(),
                }) {
        this.#id = id;
        this.#orderNumber = orderNumber;
        this.#customer = customer;
        this.#vehicle = vehicle;
        this.#issueDescription = issueDescription;
        this.#createdAt = createdAt;
        this.#pickedUpAt = null;
        this.#diagnosis = null;
        this.#quote = null;
        this.#partRequest = null;
        this.#history = [];
        this.#currentState = new AcceptedState(this);
        this.#history.push(
            new StatusHistoryEntry({
                fromStatus: null,
                toStatus: this.#currentState.name,
                timestamp: this.#createdAt,
                changedBy: null,
            })
        );
    }

    get id() { return this.#id; }
    get orderNumber() { return this.#orderNumber; }
    get customer() { return this.#customer; }
    get vehicle() { return this.#vehicle; }
    get issueDescription() { return this.#issueDescription; }
    get currentState() { return this.#currentState; }
    get statusName() { return this.#currentState.name; }
    get diagnosis() { return this.#diagnosis; }
    get quote() { return this.#quote; }
    get partRequest() { return this.#partRequest; }
    get history() { return [...this.#history]; }
    get createdAt() { return this.#createdAt; }
    get pickedUpAt() { return this.#pickedUpAt; }

    _attachDiagnosis(diagnosis) { this.#diagnosis = diagnosis; }
    _attachQuote(quote) { this.#quote = quote; }
    _attachPartRequest(partRequest) { this.#partRequest = partRequest; }
    _setPickedUpAt(date) { this.#pickedUpAt = date; }

    setState(newState, changedBy = null) {
        const previousName = this.#currentState?.name ?? null;
        this.#currentState = newState;
        this.#history.push(
            new StatusHistoryEntry({
                fromStatus: previousName,
                toStatus: newState.name,
                timestamp: new Date(),
                changedBy,
            })
        );
    }

    saveDiagnosis(data, mechanic) { return this.#currentState.saveDiagnosis(data, mechanic); }
    async sendQuote(data, notifier, officeWorker) { return this.#currentState.sendQuote(data, notifier, officeWorker); }
    approveQuote(Customer) { return this.#currentState.approveQuote(Customer); }
    rejectQuote(Customer) { return this.#currentState.rejectQuote(Customer); }
    requestParts(items, mechanic) { return this.#currentState.requestParts(items, mechanic); }
    issueParts(warehouse, warehouseman) { return this.#currentState.issueParts(warehouse, warehouseman); }
    orderMissingParts(data, warehouseman) { return this.#currentState.orderMissingParts(data, warehouseman); }
    startRepair(mechanic) { return this.#currentState.startRepair(mechanic); }
    completeRepair(mechanic) { return this.#currentState.completeRepair(mechanic); }
    async notifyReadyForPickup(notifier, officeWorker) { return this.#currentState.notifyReadyForPickup(notifier, officeWorker); }
    registerPickup(officeWorker) { return this.#currentState.registerPickup(officeWorker); }
    isEditable() { return this.#currentState.isEditable(); }
}