class User {
    #id;
    #username;
    #passwordHash;
    #role;

    constructor() {}

    hasPermission(action) {}
}

class NotificationService {
    #smsGateway;
    #emailService;

    constructor() {}

    async sendMessage(customer, content) {}
    async #retryWithBackoff(fn, maxRetries) {}
}