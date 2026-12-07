import { OrderState } from "./OrderState.js";
import {ReadyForPickupState} from "./ReadyForPickupState.js";

export class RepairCompletedState extends OrderState {
    name = "Naprawa wykonana";

    async notifyReadyForPickup(notifier, officeWorker) {
        if (notifier && this.order.customer?.hasValidContact()) {
            await notifier.sendMessage(
                this.order.customer,
                `Zlecenie ${this.order.orderNumber}: pojazd jest gotowy do odbioru.`
            );
        }
        this.order.setState(new ReadyForPickupState(this.order), officeWorker);
    }
}