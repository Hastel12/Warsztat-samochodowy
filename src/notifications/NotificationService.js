class NotificationService {
    #smsGateway;
    #emailService;

    constructor() {}

    async sendMessage(customer, content) {}
    async #retryWithBackoff(fn, maxRetries) {}
}