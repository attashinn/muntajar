import { logger } from "@/lib";

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface TemplateEmailOptions {
  to: string;
  template: string;
  data: Record<string, unknown>;
}

const templateRenderers: Record<
  string,
  (data: Record<string, unknown>) => {
    subject: string;
    html: string;
    text: string;
  }
> = {};

export function registerEmailTemplate(
  name: string,
  renderer: (data: Record<string, unknown>) => {
    subject: string;
    html: string;
    text: string;
  },
): void {
  templateRenderers[name] = renderer;
}

export const emailService = {
  async sendRaw(options: SendEmailOptions): Promise<void> {
    // Integrate Resend / SendGrid / AWS SES in production
    logger.info("Email sent (stub)", {
      to: options.to,
      subject: options.subject,
    });
  },

  async send(options: TemplateEmailOptions): Promise<void> {
    const renderer = templateRenderers[options.template];
    if (!renderer) {
      throw new Error(`Unknown email template: ${options.template}`);
    }

    const { subject, html, text } = renderer(options.data);
    await this.sendRaw({ to: options.to, subject, html, text });
  },
};
