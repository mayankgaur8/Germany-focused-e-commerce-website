/**
 * Email service abstraction.
 * Uses nodemailer SMTP by default.
 * Swap for Resend / Postmark by implementing the provider below.
 *
 * Double opt-in for email marketing is required under §7 UWG + GDPR.
 */

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: EmailOptions): Promise<void> {
  if (process.env.NODE_ENV === "development") {
    console.log("📧 [DEV] Email not sent — logged only:");
    console.log("  To:", options.to);
    console.log("  Subject:", options.subject);
    return;
  }

  // TODO: Replace with production email provider (Resend, Postmark, SMTP)
  // Example Resend:
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ from: process.env.EMAIL_FROM, ...options });
  throw new Error("Production email provider not configured. See src/lib/email.ts");
}

export function buildDoubleOptInEmail(confirmUrl: string, siteName: string): EmailOptions {
  return {
    to: "", // filled by caller
    subject: `Bitte bestätige deine E-Mail-Anmeldung – ${siteName}`,
    html: `
      <p>Hallo,</p>
      <p>Bitte klicke auf den folgenden Link, um deine E-Mail-Adresse zu bestätigen:</p>
      <p><a href="${confirmUrl}">${confirmUrl}</a></p>
      <p>Der Link ist 24 Stunden gültig.</p>
      <p>Falls du dich nicht angemeldet hast, ignoriere bitte diese E-Mail.</p>
      <p>Dein ${siteName}-Team</p>
    `,
    text: `Bitte bestätige deine E-Mail: ${confirmUrl}`,
  };
}

export function buildOrderConfirmationEmail(
  orderNumber: string,
  siteName: string,
  totalGross: string
): EmailOptions {
  return {
    to: "",
    subject: `Deine Bestellung ${orderNumber} – ${siteName}`,
    html: `
      <p>Vielen Dank für deine Bestellung!</p>
      <p><strong>Bestellnummer:</strong> ${orderNumber}</p>
      <p><strong>Gesamtbetrag:</strong> ${totalGross}</p>
      <p>Du erhältst eine weitere E-Mail, sobald deine Bestellung versendet wurde.</p>
      <!-- LEGAL NOTE: Add full withdrawal notice here per BGB §312d / EGBGB Art. 246a.
           Review with a German legal advisor before sending to customers. -->
    `,
    text: `Deine Bestellung ${orderNumber} über ${totalGross} ist eingegangen.`,
  };
}
