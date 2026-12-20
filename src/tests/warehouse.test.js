import {describe, it} from "node:test";
import assert from "node:assert/strict";
import {Warehouse} from "../warehouse/Warehouse.js";
import {PartItem} from "../warehouse/PartItem.js";
import {PartCatalogItem} from "../warehouse/PartCatalogItem.js";


describe("Magazyn i części", () => {
    it("6. checkAvailability zwraca available: true gdy wszystkie części są dostępne", () => {

        const oilFilter = new PartCatalogItem({
            id: "p-1",
            sku: "FLT-001",
            name: "Filtr oleju",
            stockQuantity: 10,
            unitPrice: 40,
        });
        const warehouse = new Warehouse([oilFilter]);
        const items = [new PartItem({part: oilFilter, quantity: 3})];

        const report = warehouse.checkAvailability(items);

        assert.equal(report.available, true);
        assert.equal(report.missing.length, 0);
    });

    it("7. [przypadek brzegowy] issueParts przy dokładnie równym stanie zeruje stan magazynowy", () => {

        const gasket = new PartCatalogItem({
            id: "p-2",
            sku: "USZ-002",
            name: "Uszczelka",
            stockQuantity: 2,
            unitPrice: 15,
        });
        const warehouse = new Warehouse([gasket]);
        const items = [new PartItem({part: gasket, quantity: 2})];

        warehouse.issueParts(items);

        assert.equal(gasket.stockQuantity, 0);
    });

    it("8. [błąd] issueParts rzuca wyjątek przy braku wystarczającej liczby części i nie zmienia stanu", () => {

        const brakePad = new PartCatalogItem({
            id: "p-3",
            sku: "KLC-003",
            name: "Klocki hamulcowe",
            stockQuantity: 1,
            unitPrice: 180,
        });
        const warehouse = new Warehouse([brakePad]);
        const items = [new PartItem({part: brakePad, quantity: 4})];


        assert.throws(
            () => warehouse.issueParts(items),
            /Brak wystarczającej liczby części/i
        );
        assert.equal(brakePad.stockQuantity, 1);
    });

    it("9. receiveDelivery zwiększa stan magazynowy dostarczonych pozycji", () => {

        const sparkPlug = new PartCatalogItem({
            id: "p-4",
            sku: "SW-004",
            name: "Świeca zapłonowa",
            stockQuantity: 2,
            unitPrice: 35,
        });
        const warehouse = new Warehouse([sparkPlug]);
        const delivered = [new PartItem({part: sparkPlug, quantity: 6})];


        warehouse.receiveDelivery({id: "sup-1"}, delivered);


        assert.equal(sparkPlug.stockQuantity, 8);
    });

    it("10. [przypadek brzegowy] PartItem.validate() odrzuca ilość <= 0 oraz brak części", () => {

        const part = new PartCatalogItem({id: "p-5", sku: "X", name: "Test", stockQuantity: 5});
        const zeroQty = new PartItem({part, quantity: 0});
        const negativeQty = new PartItem({part, quantity: -2});
        const missingPart = new PartItem({part: null, quantity: 1});

        const results = [zeroQty.validate(), negativeQty.validate(), missingPart.validate()];

        assert.deepEqual(results, [false, false, false]);
    });
});