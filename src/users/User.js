export class User {
    #id;
    #username;
    #passwordHash;
    #role;

    constructor({ id, username, passwordHash = "", role = "user" }) {
        this.#id = id;
        this.#username = username;
        this.#passwordHash = passwordHash;
        this.#role = role;
    }

    get id() { return this.#id; }
    get username() { return this.#username; }
    get role() { return this.#role; }

    hasPermission(_action) {
        return Boolean(this.#role);
    }
}
