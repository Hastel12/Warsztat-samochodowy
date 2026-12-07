class OrderState {
    #order;
    name;

    constructor() {}

    saveDiagnosis(data, user) {}
    async sendQuote(data, notifier, user) {}
    approveQuote(user) {}
    rejectQuote(user) {}
    requestParts(items, user) {}
    issueParts(warehouse, user) {}
    orderMissingParts(data, user) {}
    startRepair(user) {}
    completeRepair(user) {}
    async notifyReadyForPickup(notifier, user) {}
    registerPickup(user) {}
    isEditable() {}
}