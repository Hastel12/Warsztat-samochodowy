import { OrderState } from "./OrderState.js";
import {RepairCompletedState} from "./RepairCompletedState.js";

export class InRepairState extends OrderState {
    name = "W naprawie";

    completeRepair(mechanic) {
        this.order.setState(new RepairCompletedState(this.order), mechanic);
    }
}