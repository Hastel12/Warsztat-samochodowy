export class EmailService {
    constructor() {}

    async sendEmail(_email, _subject, _body) {
        console.log("\n\x1b[34m Wysłano Email \x1b[0m\n");
        return Promise.resolve();
    }
}