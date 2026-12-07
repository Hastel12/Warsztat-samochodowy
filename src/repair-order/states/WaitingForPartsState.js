import { OrderState } from "./OrderState.js";
import {InRepairState} from "./InRepairState.js";
export class WaitingForPartsState extends OrderState {
    name = "Oczekuje na części";

    issueParts(warehouse, warehouseman) {
        const items = this.order.partRequest?.items ?? [];
        warehouse.issueParts(items);
        this.order.partRequest?._markIssued(new Date());
        this.order.setState(new InRepairState(this.order), warehouseman);
    }

    orderMissingParts(_data, warehouseman) {
        this.order.setState(new WaitingForPartsState(this.order), warehouseman);
    }
}