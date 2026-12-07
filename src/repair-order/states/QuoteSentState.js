import { OrderState } from "./OrderState.js";
import {CancelledState} from "./CancelledState.js";
import {ApprovedState} from "./ApprovedState.js";

export class QuoteSentState extends OrderState {
    name = "Wycena wysłana";

    approveQuote(customer) {
        this.order.quote?._markDecision(new Date());
        this.order.setState(new ApprovedState(this.order), customer);
    }

    rejectQuote(customer) {
        this.order.quote?._markDecision(new Date());
        this.order.setState(new CancelledState(this.order), customer);
    }
}