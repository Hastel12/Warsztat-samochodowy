import { OrderState } from "./OrderState.js";
import { Diagnosis } from "../../domain/Diagnosis.js";
import {DiagnosedState} from "./DiagnosedState.js";
export class AcceptedState extends OrderState {
    name = "Przyjęte";

    saveDiagnosis(data, mechanic) {
        const diagnosis = new Diagnosis({
            faultsDescription: data.faultsDescription,
            requiredParts: data.requiredParts ?? [],
            estimatedHours: data.estimatedHours ?? 0,
            diagnosedAt: new Date(),
        });
        this.order._attachDiagnosis(diagnosis);
        this.order.setState(new DiagnosedState(this.order), mechanic);
    }
}