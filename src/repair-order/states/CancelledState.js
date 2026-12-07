import { OrderState } from "./OrderState.js";
import {CompletedState} from "./CompletedState.js";
export class CancelledState extends OrderState {
    name = "Anulowane";

    registerPickup(officeWorker) {
        this.order._setPickedUpAt(new Date());
        this.order.setState(new CompletedState(this.order), officeWorker);
    }

    isEditable() {
        return false;
    }
}