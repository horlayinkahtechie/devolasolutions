// Netlify Scheduled Function — runs once a day. `.mjs` specifically: the
// repo's root package.json has no "type": "module", so a plain `.js` file
// here would default to CommonJS.
//
// Imports the shared client lib files directly via relative paths — this is
// the entire reason none of those files may import "server-only" (see
// app/_lib/firebase-admin.js for the verified explanation).
//
// SETUP NOTE: Netlify's scheduled-function syntax has changed over Netlify's
// product history — verify this `config.schedule` export is still the
// current mechanism against Netlify's docs when first deploying this (same
// caveat as send-call-reminders.mjs, which this file mirrors).

import { getAdminDb, adminConfigured } from "../../app/_lib/firebase-admin.js";
import { COLLECTIONS } from "../../app/_data/client-schema.js";
import { sendServiceExpiryReminderEmail } from "../../app/_lib/send-client-reminder-email.js";

const REMINDER_WINDOW_MS = 7 * 24 * 60 * 60 * 1000; // a week out
const SERVICES = [
  { key: "domain", expiryField: "domainExpiresAt" },
  { key: "hosting", expiryField: "hostingExpiresAt" },
  { key: "email", expiryField: "emailExpiresAt" },
];

const handler = async () => {
  if (!adminConfigured) {
    console.error("send-client-service-reminders: Firebase Admin not configured, skipping run.");
    return new Response("skipped", { status: 200 });
  }

  const now = Date.now();
  const db = getAdminDb();

  // Single equality filter only — no composite index needed. The date-range
  // check per service happens in memory below, same reasoning blog-service.js
  // already uses for its category/tag filters at this data volume (a
  // handful of clients, never worth a composite index per field).
  let snap;
  try {
    snap = await db.collection(COLLECTIONS.CLIENTS).where("managesServices", "==", true).get();
  } catch (err) {
    console.error("send-client-service-reminders: query failed:", err);
    return new Response("error", { status: 500 });
  }

  let sentCount = 0;
  for (const doc of snap.docs) {
    const client = doc.data();

    for (const { key, expiryField } of SERVICES) {
      const expiresAt = client[expiryField];
      if (!expiresAt) continue;

      const alreadySentForThisExpiry = client.remindersSent?.[key]?.sentForExpiryMs === expiresAt;
      if (alreadySentForThisExpiry) continue;

      const dueWithinWindow = expiresAt - now <= REMINDER_WINDOW_MS && expiresAt >= now;
      if (!dueWithinWindow) continue;

      try {
        // Send before marking — a rare duplicate reminder beats a silent miss.
        await sendServiceExpiryReminderEmail({
          clientName: client.name,
          service: key,
          domainName: client.domainName,
          expiresAt,
        });
        await doc.ref.update({
          [`remindersSent.${key}`]: { sentForExpiryMs: expiresAt, sentAt: Date.now() },
          updatedAt: Date.now(),
        });
        sentCount += 1;
      } catch (err) {
        console.error(`send-client-service-reminders: failed to send "${key}" reminder for client ${doc.id}:`, err);
      }
    }
  }

  console.log(`send-client-service-reminders: checked ${snap.docs.length} client(s), sent ${sentCount} reminder(s).`);
  return new Response("ok", { status: 200 });
};

export default handler;
export const config = { schedule: "0 7 * * *" };
