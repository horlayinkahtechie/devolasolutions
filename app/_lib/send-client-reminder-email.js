import { Resend } from "resend";

/* Modeled on send-booking-email.js: exported function, inline HTML template
   literal, throws on error (caller decides how to handle it). Deliberately
   no "server-only" import — this file is imported directly by the standalone
   Netlify scheduled function, which runs outside Next's bundler. */

const FROM = "Devola Solutions <bookings@devolasolutions.com>";
const REMINDER_TO = "contact@devolasolutions.com";

const SERVICE_LABELS = {
  domain: "domain",
  hosting: "hosting",
  email: "email service",
};

function formatExpiry(expiresAt) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(expiresAt)
  );
}

export async function sendServiceExpiryReminderEmail({ clientName, service, domainName, expiresAt }) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set — cannot send the client service reminder email.");
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const serviceLabel = SERVICE_LABELS[service] || service;
  const expiryText = formatExpiry(expiresAt);

  const html = `
    <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
      <h2 style="color:#FF5C00">A client's ${serviceLabel} is expiring soon</h2>
      <p><strong>${clientName}</strong>'s ${serviceLabel}${domainName ? ` (${domainName})` : ""} expires on:</p>
      <p style="font-size:18px;font-weight:bold;margin:20px 0">${expiryText}</p>
      <p style="font-size:14px;color:#666">That's about a week from now — renew it before it lapses.</p>
      <hr style="margin-top:32px;border:none;border-top:1px solid #eee"/>
      <p style="font-size:12px;color:#999">Sent automatically from the Devola Solutions admin client tracker.</p>
    </div>
  `;

  const { error } = await resend.emails.send({
    from: FROM,
    to: REMINDER_TO,
    subject: `Reminder: ${clientName}'s ${serviceLabel} expires ${expiryText}`,
    html,
  });
  if (error) throw error;
}
