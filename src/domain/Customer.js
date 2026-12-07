export class Customer {
    #id;
    #name;
    #phone;
    #email;
    #contactConsent;

    constructor({ id, name, phone = "", email = "", contactConsent = false }) {
        this.#id = id;
        this.#name = name;
        this.#phone = phone;
        this.#email = email;
        this.#contactConsent = Boolean(contactConsent);
    }

    get id() { return this.#id; }
    get name() { return this.#name; }
    get phone() { return this.#phone; }
    get email() { return this.#email; }
    get contactConsent() { return this.#contactConsent; }

    hasValidContact() {
        return this.#contactConsent && Boolean(this.#phone || this.#email);
    }

    anonymize() {
        this.#name = "Anonimowy klient";
        this.#phone = "";
        this.#email = "";
        this.#contactConsent = false;
    }
}