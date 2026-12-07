export class SmsGateway {
    constructor() {}

    async sendSms(_phone, _message) {
        console.log("\n\x1b[34m Wysłano SMS\x1b[0m\n");
        return Promise.resolve();
    }
}

