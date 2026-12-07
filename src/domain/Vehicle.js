export class Vehicle {
    #vin;
    #registrationNumber;
    #brand;
    #model;
    #productionYear;

    constructor({ vin, registrationNumber, brand, model, productionYear }) {
        this.#vin = vin;
        this.#registrationNumber = registrationNumber;
        this.#brand = brand;
        this.#model = model;
        this.#productionYear = productionYear;
    }

    get vin() { return this.#vin; }
    get registrationNumber() { return this.#registrationNumber; }
    get brand() { return this.#brand; }
    get model() { return this.#model; }
    get productionYear() { return this.#productionYear; }
}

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