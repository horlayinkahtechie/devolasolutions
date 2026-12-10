import "server-only";
import { getAdminDb } from "./firebase-admin";
import { COLLECTIONS } from "../_data/client-schema";

/* Centralizes the Firestore reads/writes for the client/domain-renewal
   tracker — same role as blog-service.js, one source of truth for "what a
   valid client record looks like" shared by the admin API routes. */

export class ValidationError extends Error {}

function emptyReminderState() {
  return { sentForExpiryMs: null, sentAt: null };
}

function normalizeInput(input) {
  if (!input.name?.trim()) throw new ValidationError("Client name is required.");
  if (!input.gigMonth?.trim()) throw new ValidationError("Gig month is required.");

  const managesServices = Boolean(input.managesServices);

  return {
    name: input.name.trim(),
    gigMonth: input.gigMonth.trim(),
    managesServices,
    // Nulled out whenever managesServices is false, so a stale date left over
    // from before the flag was toggled off can never re-trigger a reminder
    // if it's toggled back on later without the admin re-entering fresh dates.
    domainName: managesServices ? input.domainName?.trim() || null : null,
    domainExpiresAt: managesServices ? input.domainExpiresAt ?? null : null,
    hostingExpiresAt: managesServices ? input.hostingExpiresAt ?? null : null,
    emailExpiresAt: managesServices ? input.emailExpiresAt ?? null : null,
    notes: input.notes?.trim() || null,
  };
}

export async function createClient(input) {
  const data = normalizeInput(input);
  const db = getAdminDb();
  const now = Date.now();

  const ref = db.collection(COLLECTIONS.CLIENTS).doc();
  const doc = {
    ...data,
    remindersSent: { domain: emptyReminderState(), hosting: emptyReminderState(), email: emptyReminderState() },
    createdAt: now,
    updatedAt: now,
  };
  await ref.set(doc);
  return { id: ref.id, ...doc };
}

export async function updateClient(id, input) {
  const db = getAdminDb();
  const ref = db.collection(COLLECTIONS.CLIENTS).doc(id);
  const snap = await ref.get();
  if (!snap.exists) throw new ValidationError("Client not found.");
  const existing = snap.data();

  const data = normalizeInput({ ...existing, ...input });

  // Reset a service's reminder state the moment its expiry date actually
  // changes, rather than waiting for the scheduled function to notice —
  // keeps the admin list's "next reminder" state honest immediately after
  // a renewal is logged.
  const remindersSent = { ...existing.remindersSent };
  for (const [service, field] of [
    ["domain", "domainExpiresAt"],
    ["hosting", "hostingExpiresAt"],
    ["email", "emailExpiresAt"],
  ]) {
    if (data[field] !== existing[field]) {
      remindersSent[service] = emptyReminderState();
    }
  }

  const nextDoc = { ...data, remindersSent, createdAt: existing.createdAt, updatedAt: Date.now() };
  await ref.set(nextDoc);
  return { id, ...nextDoc };
}

export async function deleteClient(id) {
  const db = getAdminDb();
  await db.collection(COLLECTIONS.CLIENTS).doc(id).delete();
}

export async function getClientById(id) {
  const db = getAdminDb();
  const snap = await db.collection(COLLECTIONS.CLIENTS).doc(id).get();
  return snap.exists ? { id: snap.id, ...snap.data() } : null;
}

/** Sorted soonest-upcoming-expiry first (clients not managing their own
 *  services, or with no dates set at all, sort last). */
export async function listClients() {
  const db = getAdminDb();
  const snap = await db.collection(COLLECTIONS.CLIENTS).orderBy("createdAt", "desc").get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
