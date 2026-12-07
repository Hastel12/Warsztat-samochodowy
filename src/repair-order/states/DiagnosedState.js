import { OrderState } from "./OrderState.js";
import {QuoteSentState} from "./QuoteSentState.js";
import { Quote } from "../../domain/Quote.js";


export class DiagnosedState extends OrderState {
    name = "Zdiagnozowane";
    async sendQuote(data, notifier, customer) {
        const quote = new Quote({
            partsCost: data.partsCost ?? 0,
            laborCost: data.laborCost ?? 0,
            sentAt: new Date(),
        });
        this.order._attachQuote(quote);

        if (notifier && this.order.customer?.hasValidContact()) {
            await notifier.sendMessage(
                this.order.customer,
                `Zlecenie ${this.order.orderNumber}: wycena wynosi ${quote.totalCost} zł.`
            );
        }

        this.order.setState(new QuoteSentState(this.order), customer);
    }
}