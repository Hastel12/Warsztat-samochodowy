
import { EmailService } from "./EmailService.js";
import { SmsGateway } from "./SmsGateway.js ";

export class NotificationService {
    #smsGateway;
    #emailService;

    constructor({ smsGateway = new SmsGateway(), emailService = new EmailService() } = {}) {
        this.#smsGateway = smsGateway;
        this.#emailService = emailService;
    }

    async sendMessage(customer, content) {
        if (!customer || !customer.hasValidContact()) {
            return false;
        }

        return this.#retryWithBackoff(async () => {
            if (customer.phone) {
                await this.#smsGateway.sendSms(customer.phone, content);
            }
            if (customer.email) {
                await this.#emailService.sendEmail(customer.email, "Powiadomienie z serwisu", content);
            }
            return true;
        }, 2);
    }

    async #retryWithBackoff(fn, maxRetries = 3) {
        let lastError;
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                return await fn();
            } catch (err) {
                lastError = err;
                await new Promise((r) => setTimeout(r, 50 * (attempt + 1)));
            }
        }
        throw lastError;
    }
}