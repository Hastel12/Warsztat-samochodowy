class WaitingForPartsState extends OrderState {
    name = "Oczekuje na części";

    issueParts(warehouse, user) {}
    orderMissingParts(data, user) {}
}