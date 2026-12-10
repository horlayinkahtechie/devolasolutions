"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const inputBase =
  "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-[#FF5C00]/20 focus:border-[#FF5C00]";
const labelBase = "block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2";

function dateToInputValue(ms) {
  if (!ms) return "";
  return new Date(ms).toISOString().slice(0, 10);
}

function inputValueToDate(value) {
  if (!value) return null;
  return new Date(`${value}T00:00:00`).getTime();
}

function emptyClient() {
  return {
    name: "",
    gigMonth: "",
    managesServices: true,
    domainName: "",
    domainExpiresAt: "",
    hostingExpiresAt: "",
    emailExpiresAt: "",
    notes: "",
  };
}

function clientToFormState(client) {
  if (!client) return emptyClient();
  return {
    name: client.name,
    gigMonth: client.gigMonth,
    managesServices: client.managesServices,
    domainName: client.domainName || "",
    domainExpiresAt: dateToInputValue(client.domainExpiresAt),
    hostingExpiresAt: dateToInputValue(client.hostingExpiresAt),
    emailExpiresAt: dateToInputValue(client.emailExpiresAt),
    notes: client.notes || "",
  };
}

/** `existingId` is null for a new client, the current doc id when editing. */
export default function ClientEditor({ initialClient = null, existingId = null }) {
  const router = useRouter();
  const [form, setForm] = useState(() => clientToFormState(initialClient));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name,
      gigMonth: form.gigMonth,
      managesServices: form.managesServices,
      domainName: form.domainName,
      domainExpiresAt: inputValueToDate(form.domainExpiresAt),
      hostingExpiresAt: inputValueToDate(form.hostingExpiresAt),
      emailExpiresAt: inputValueToDate(form.emailExpiresAt),
      notes: form.notes,
    };

    try {
      const url = existingId ? `/api/admin/clients/${existingId}` : "/api/admin/clients";
      const method = existingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Couldn't save the client.");
      router.push("/admin/clients");
      router.refresh();
    } catch (err) {
      setError(err.message || "Couldn't save the client.");
      setSaving(false);
    }
  };

  return (
    <div className="px-8 py-10 max-w-3xl mx-auto">
      <h1 className="text-2xl font-black text-slate-900 mb-8">
        {existingId ? "Edit Client" : "New Client"}
      </h1>

      <form onSubmit={save} className="bg-white border border-slate-100 rounded-2xl p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className={labelBase}>Client Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={set("name")}
              placeholder="Acme Hotels Ltd"
              className={inputBase}
            />
          </div>
          <div>
            <label className={labelBase}>Gig Acquired</label>
            <input type="month" required value={form.gigMonth} onChange={set("gigMonth")} className={inputBase} />
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={form.managesServices}
            onChange={(e) => setForm((prev) => ({ ...prev, managesServices: e.target.checked }))}
            className="w-4 h-4 accent-[#FF5C00]"
          />
          I manage this client&apos;s domain, hosting &amp; email renewals
        </label>

        {form.managesServices && (
          <div className="space-y-5 pt-2 border-t border-slate-100">
            <div>
              <label className={labelBase}>Domain Name</label>
              <input
                type="text"
                value={form.domainName}
                onChange={set("domainName")}
                placeholder="example.com"
                className={inputBase}
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label className={labelBase}>Domain Expires</label>
                <input type="date" value={form.domainExpiresAt} onChange={set("domainExpiresAt")} className={inputBase} />
              </div>
              <div>
                <label className={labelBase}>Hosting Expires</label>
                <input type="date" value={form.hostingExpiresAt} onChange={set("hostingExpiresAt")} className={inputBase} />
              </div>
              <div>
                <label className={labelBase}>Email Service Expires</label>
                <input type="date" value={form.emailExpiresAt} onChange={set("emailExpiresAt")} className={inputBase} />
              </div>
            </div>
            <p className="text-[10px] text-slate-400">
              You&apos;ll get a reminder email a week before each date above.
            </p>
          </div>
        )}

        <div>
          <label className={labelBase}>Notes (optional)</label>
          <textarea
            value={form.notes}
            onChange={set("notes")}
            rows={3}
            placeholder="Registrar, hosting provider, anything worth remembering."
            className={`${inputBase} resize-none`}
          />
        </div>

        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2.5">{error}</p>
        )}

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#FF5C00] transition-colors disabled:opacity-60"
          >
            {saving ? "Saving…" : existingId ? "Save Changes" : "Add Client"}
          </button>
        </div>
      </form>
    </div>
  );
}
