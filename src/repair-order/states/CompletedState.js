import { OrderState } from "./OrderState.js";


export class CompletedState extends OrderState {
    name = "Zakończone";

    isEditable() {
        return false;
    }
}

