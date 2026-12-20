import {describe, it} from "node:test";
import assert from "node:assert/strict";
import {Customer} from "../domain/Customer.js";
import {Vehicle} from "../domain/Vehicle.js";
import {Quote} from "../domain/Quote.js";
import {RepairOrder} from "../repair-order/RepairOrder.js";
import {User} from "../users/User.js";
import {QuoteSentState} from "../repair-order/states/QuoteSentState.js";

function createBaseOrder() {
    const customer = new Customer({
        id: "c-1",
        name: "Jan Kowalski",
        phone: "+48500600700",
        email: "jan@example.com",
        contactConsent: true,
    });
    const vehicle = new Vehicle({
        vin: "WVWZZZ1KZ9W123456",
        registrationNumber: "KR 1234A",
        brand: "Volkswagen",
        model: "Golf",
        productionYear: 2019,
    });
    return new RepairOrder({
        id: "ord-1",
        orderNumber: "ZL/2026/001",
        customer,
        vehicle,
        issueDescription: "Wyciek oleju",
    });
}

describe("Akceptacja i odrzucenie wyceny przez klienta", () => {
    it("1. klient akceptuje wycenę -> przejście do Zaakceptowane, ustawienie decisionAt i wpis w historii", () => {

        const order = createBaseOrder();
        const office = new User({id: "u-1", username: "anna", role: "office"});
        const quote = new Quote({partsCost: 200, laborCost: 300});
        order._attachQuote(quote);
        order.setState(new QuoteSentState(order), office);


        order.approveQuote(order.customer);


        assert.equal(order.statusName, "Zaakceptowane");
        assert.ok(order.quote.decisionAt instanceof Date);
        const lastEntry = order.history.at(-1);
        assert.equal(lastEntry.fromStatus, "Wycena wysłana");
        assert.equal(lastEntry.toStatus, "Zaakceptowane");
        assert.equal(lastEntry.changedBy, order.customer);
    });

    it("2. klient odrzuca wycenę -> przejście do Anulowane i isEditable() zwraca false", () => {

        const order = createBaseOrder();
        const office = new User({id: "u-1", username: "anna", role: "office"});
        order._attachQuote(new Quote({partsCost: 150, laborCost: 100}));
        order.setState(new QuoteSentState(order), office);


        order.rejectQuote(order.customer);


        assert.equal(order.statusName, "Anulowane");
        assert.equal(order.isEditable(), false);
        assert.ok(order.quote.decisionAt instanceof Date);
    });

    it("3. [błąd] próba akceptacji wyceny w stanie Przyjęte rzuca wyjątek", () => {

        const order = createBaseOrder();


        assert.throws(
            () => order.approveQuote(order.customer),
            /niedozwolona w stanie "Przyjęte"/i
        );
    });

    it("4. [przypadek brzegowy] akceptacja wyceny gdy quote jest null nie rzuca błędu (optional chaining)", () => {

        const order = createBaseOrder();
        const office = new User({id: "u-1", username: "anna", role: "office"});
        order.setState(new QuoteSentState(order), office);


        order.approveQuote(order.customer);


        assert.equal(order.statusName, "Zaakceptowane");
        assert.equal(order.quote, null);
    });

    it("5. [przypadek brzegowy] akceptacja wyceny z changedBy = null zapisuje null w historii", () => {

        const order = createBaseOrder();
        const office = new User({id: "u-1", username: "anna", role: "office"});
        order._attachQuote(new Quote({partsCost: 50, laborCost: 50}));
        order.setState(new QuoteSentState(order), office);


        order.approveQuote(null);


        assert.equal(order.history.at(-1).changedBy, null);
    });
});