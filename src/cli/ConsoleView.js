export class ConsoleView {
    printOrderSummary(order) {
        console.log("\n==========================================");
        console.log(`Zlecenie: ${order.orderNumber} | Status: ${order.statusName}`);
        console.log(`Klient:   ${order.customer.name} (${order.customer.phone || "brak tel."})`);
        console.log(
            `Pojazd:   ${order.vehicle.brand} ${order.vehicle.model} [${order.vehicle.registrationNumber}]`
        );
        console.log(`Opis:     ${order.issueDescription}`);
        if (order.diagnosis) {
            console.log(`Diagnoza: ${order.diagnosis.faultsDescription} (${order.diagnosis.estimatedHours}h)`);
        }
        if (order.quote) {
            console.log(`Wycena:   ${order.quote.totalCost} zł (części: ${order.quote.partsCost}, robocizna: ${order.quote.laborCost})`);
        }
        console.log("==========================================\n");
    }

    printHistory(order) {
        console.log("Historia statusów:");
        for (const entry of order.history) {
            const who = entry.changedBy
                ? (entry.changedBy.username ?? entry.changedBy.name ?? "nieznany")
                : "system";
            const from = entry.fromStatus ?? "—";
            console.log(`  • ${from} -> ${entry.toStatus} (przez: ${who})`);
        }
        console.log("");
    }

    printError(err) {
        console.error(`[BŁĄD] ${err.message}`);
    }

    printMenu() {
        console.log("Wybierz akcję:");
        console.log("  1 - Zapisz diagnozę (mechanik)");
        console.log("  2 - Wyślij wycenę (biuro)");
        console.log("  3 - Zaakceptuj wycenę (klient)");
        console.log("  4 - Wydaj części i rozpocznij naprawę (magazynier)");
        console.log("  5 - Zakończ naprawę (mechanik)");
        console.log("  6 - Powiadom o gotowości do odbioru (biuro)");
        console.log("  7 - Zarejestruj odbiór pojazdu (biuro)");
        console.log("  8 - Pokaż historię");
        console.log("  0 - Wyjście");
    }
}