export type EmailLocale = 'en' | 'bn';
export interface RenderedEmail {
    subject: string;
    text: string;
    html: string;
}
export interface TemplateData {
    verify_email: {
        name: string;
        url: string;
    };
    password_reset: {
        name: string;
        url: string;
    };
    teacher_welcome: {
        name: string;
        loginUrl: string;
        expiresInHours: number;
    };
    receipt: {
        name: string;
        orderNo: string;
        courseTitle: string;
        amount: string;
        paidAt: string;
        url: string;
    };
    refund_notice: {
        name: string;
        orderNo: string;
        courseTitle: string;
        amount: string;
        accessEnded: boolean;
        url: string;
    };
    payment_review: {
        name: string;
        orderNo: string;
        status: string;
        amount: string;
        url: string;
    };
}
export type TemplateName = keyof TemplateData;
export declare function renderEmail<K extends TemplateName>(template: K, locale: EmailLocale, data: TemplateData[K]): RenderedEmail;
