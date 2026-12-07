export class StatusHistoryEntry {
    #fromStatus;
    #toStatus;
    #timestamp;
    #changedBy;

    constructor({ fromStatus = null, toStatus, timestamp = new Date(), changedBy = null }) {
        this.#fromStatus = fromStatus;
        this.#toStatus = toStatus;
        this.#timestamp = timestamp;
        this.#changedBy = changedBy;
    }

    get fromStatus() { return this.#fromStatus; }
    get toStatus() { return this.#toStatus; }
    get timestamp() { return this.#timestamp; }
    get changedBy() { return this.#changedBy; }
}