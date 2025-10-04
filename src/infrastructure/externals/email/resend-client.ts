import { Resend } from "resend";

let resendClient: Resend | null = null;

export function getResend(): Resend {
  if (!resendClient) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY not configured");
    }
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(options: SendEmailOptions) {
  const resend = getResend();
  const from = options.from || process.env.RESEND_FROM_EMAIL || "noreply@lumem.app";

  return await resend.emails.send({
    from,
    to: options.to,
    subject: options.subject,
    html: options.html,
  });
}
