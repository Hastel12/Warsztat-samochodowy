import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { Customer } from "../domain/Customer.js";
import {Vehicle} from "../domain/Vehicle.js";
import { RepairOrder } from "../repair-order/RepairOrder.js";
import {PartCatalogItem} from "../warehouse/PartCatalogItem.js";
import {PartItem} from "../warehouse/PartItem.js";
import {Warehouse} from "../warehouse/Warehouse.js";
import { User} from  "../users/User.js"
import {NotificationService} from "../notifications/NotificationService.js"
import { ConsoleView } from "./ConsoleView.js";

const view = new ConsoleView();

const mechanic = new User({ id: "u1", username: "marek_mech", role: "mechanic" });
const officeWorker = new User({ id: "u2", username: "anna_biuro", role: "office" });
const warehouseman = new User({ id: "u3", username: "jan_mag", role: "warehouse" });

const filterPart = new PartCatalogItem({
    id: "p1",
    sku: "FLT-001",
    name: "Filtr oleju",
    stockQuantity: 5,
    unitPrice: 45,
});
const warehouse = new Warehouse([filterPart]);
const notifier = new NotificationService();

const customer = new Customer({
    id: "Jan_Kow1",
    name: "Jan Kowalski",
    phone: "+48500600700",
    contactConsent: true,
});
const vehicle = new Vehicle({
    vin: "WVWZZZ1KZ9W123456",
    registrationNumber: "KR 1234A",
    brand: "Volkswagen",
    model: "Golf",
    productionYear: 2019,
});

const order = new RepairOrder({
    id: "ord-1",
    orderNumber: "ZL/2026/001",
    customer,
    vehicle,
    issueDescription: "Stuki w zawieszeniu i wyciek oleju",
});

async function runCli() {
    const rl = readline.createInterface({ input, output });
    let running = true;

    while (running) {
        view.printOrderSummary(order);
        view.printMenu();
        const choice = (await rl.question("> ")).trim();

        try {
            switch (choice) {
                case "1": {
                    const faultsDescription = await rl.question("Opis usterki po diagnozie: ");
                    order.saveDiagnosis(
                        {
                            faultsDescription,
                            requiredParts: [new PartItem({ part: filterPart, quantity: 1 })],
                            estimatedHours: 2,
                        },
                        mechanic
                    );
                    break;
                }
                case "2": {
                    const partsCost = Number(await rl.question("Koszt części: "));
                    const laborCost = Number(await rl.question("Koszt robocizny: "));
                    await order.sendQuote({ partsCost, laborCost }, notifier, officeWorker);
                    break;
                }
                case "3":
                    order.approveQuote(order.customer);
                    break;
                case "4":
                    order.issueParts(warehouse, warehouseman);
                    break;
                case "5":
                    order.completeRepair(mechanic);
                    break;
                case "6":
                    await order.notifyReadyForPickup(notifier, officeWorker);
                    break;
                case "7":
                    order.registerPickup(officeWorker);
                    break;
                case "8":
                    view.printHistory(order);
                    break;
                case "0":
                    running = false;
                    break;
                default:
                    view.printError(new Error("Nieznana opcja."));
            }
        } catch (err) {
            view.printError(err);
        }
    }

    rl.close();
}

runCli();