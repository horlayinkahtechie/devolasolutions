/* FIRESTORE SCHEMA for the client/domain-renewal tracker — mirrors
   app/_data/blog-schema.js's and app/_data/booking-schema.js's role: one
   file to read to understand the data model. No framework imports (shared
   with the Netlify scheduled function). */

export const COLLECTIONS = {
  CLIENTS: "clients",
};

/**
 * @typedef {Object} ReminderState
 * @property {number|null} sentForExpiryMs - the exact expiry value this
 *   reminder was sent for. Compared against the CURRENT expiry field on
 *   every run, so renewing a date (pushing it into the future) automatically
 *   re-arms that reminder for the next cycle — no manual reset needed.
 * @property {number|null} sentAt - ms epoch.
 *
 * @typedef {Object} Client
 * @property {string} id - Firestore auto id (no natural key like a client has).
 * @property {string} name - client/business name.
 * @property {string} gigMonth - "YYYY-MM", the month the gig was acquired.
 * @property {boolean} managesServices - true if Devola manages this client's
 *   domain/hosting/email renewals. false means the fields below are ignored
 *   entirely — hidden in the admin UI and skipped by the reminder function —
 *   for clients who handle their own renewals.
 * @property {string|null} domainName
 * @property {number|null} domainExpiresAt - ms epoch.
 * @property {number|null} hostingExpiresAt - ms epoch.
 * @property {number|null} emailExpiresAt - ms epoch. The client's business
 *   email hosting (e.g. Google Workspace/Zoho) — distinct from the Resend
 *   sending account this app itself uses.
 * @property {string|null} notes
 * @property {{domain: ReminderState, hosting: ReminderState, email: ReminderState}} remindersSent
 * @property {number} createdAt
 * @property {number} updatedAt
 */

export {};
