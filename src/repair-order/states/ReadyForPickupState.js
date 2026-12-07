import { OrderState } from "./OrderState.js";
import {CompletedState} from "./CompletedState.js";

export class ReadyForPickupState extends OrderState {
    name = "Gotowe do odbioru";

    registerPickup(officeWorker) {
        this.order._setPickedUpAt(new Date());
        this.order.setState(new CompletedState(this.order), officeWorker);
    }
}
