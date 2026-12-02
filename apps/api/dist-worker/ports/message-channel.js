"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageChannels = exports.SmtpEmailChannel = exports.MESSAGE_CHANNELS = void 0;
const nodemailer_1 = require("nodemailer");
exports.MESSAGE_CHANNELS = Symbol('MessageChannels');
/** SMTP adapter: Mailpit locally; SES / Resend adapters slot in here (Arch §12 Q2). */
class SmtpEmailChannel {
    constructor(env) {
        this.env = env;
        this.channel = 'EMAIL';
        this.provider = 'smtp';
        this.tx = (0, nodemailer_1.createTransport)(env.SMTP_URL);
    }
    async send(m) {
        const info = await this.tx.sendMail({ from: this.env.MAIL_FROM, to: m.to, subject: m.subject, text: m.text, html: m.html });
        return { providerMessageId: info.messageId ?? null };
    }
}
exports.SmtpEmailChannel = SmtpEmailChannel;
/** Channel registry: `channels.get('EMAIL')`. No SMS adapter in phase 1 (Spec §1.3). */
class MessageChannels {
    constructor(channels) {
        this.byName = new Map();
        for (const c of channels)
            this.byName.set(c.channel, c);
    }
    get(name) {
        const c = this.byName.get(name);
        if (!c)
            throw new Error(`No ${name} channel configured`);
        return c;
    }
}
exports.MessageChannels = MessageChannels;
//# sourceMappingURL=message-channel.js.map