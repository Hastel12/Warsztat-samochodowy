export class Diagnosis {
    #faultsDescription;
    #requiredParts;
    #estimatedHours;
    #diagnosedAt;

    constructor({ faultsDescription, requiredParts = [], estimatedHours = 0, diagnosedAt = new Date() }) {
        this.#faultsDescription = faultsDescription;
        this.#requiredParts = requiredParts;
        this.#estimatedHours = estimatedHours;
        this.#diagnosedAt = diagnosedAt;
    }

    get faultsDescription() { return this.#faultsDescription; }
    get requiredParts() { return this.#requiredParts; }
    get estimatedHours() { return this.#estimatedHours; }
    get diagnosedAt() { return this.#diagnosedAt; }
}