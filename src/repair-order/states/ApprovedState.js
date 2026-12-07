import { OrderState } from "./OrderState.js";
import {WaitingForPartsState} from "./WaitingForPartsState.js";
import {InRepairState} from "./InRepairState.js";
import { DiagnosedState } from "./DiagnosedState.js";
import { PartRequest } from "../../warehouse/PartRequest.js";
export class ApprovedState extends OrderState {
    name = "Zaakceptowane";

    requestParts(items, mechanic) {
        const req = new PartRequest({ items });
        this.order._attachPartRequest(req);
    }

    issueParts(warehouse, warehouseman) {
        const items = this.order.partRequest?.items ?? this.order.diagnosis?.requiredParts ?? [];
        warehouse.issueParts(items);
        this.order.partRequest?._markIssued(new Date());
        this.order.setState(new InRepairState(this.order), warehouseman);
    }

    orderMissingParts(data, warehouseman) {
        warehouse.receiveDelivery; // placeholder; w praktyce tworzymy SupplierOrder
        this.order.setState(new WaitingForPartsState(this.order), warehouseman);
    }
}