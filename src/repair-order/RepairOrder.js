class RepairOrder {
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

    constructor() {}

    setState(newState, changedBy) {}
    saveDiagnosis(data, mechanic) {}
    async sendQuote(data, notifier, officeWorker) {}
    approveQuote(officeWorker) {}
    rejectQuote(officeWorker) {}
    requestParts(items, mechanic) {}
    issueParts(warehouse, warehouseman) {}
    orderMissingParts(data, warehouseman) {}
    startRepair(mechanic) {}
    completeRepair(mechanic) {}
    async notifyReadyForPickup(notifier, officeWorker) {}
    registerPickup(officeWorker) {}
    isEditable() {}
}