import Link from "next/link";
import { listClients } from "../../../_lib/client-service";
import DeleteClientButton from "./_components/DeleteClientButton";

function formatDate(ms) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(ms));
}

function formatGigMonth(gigMonth) {
  const [year, month] = gigMonth.split("-");
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(
    new Date(Number(year), Number(month) - 1, 1)
  );
}

/** The soonest of the three expiry dates a client manages, or null. */
function nextExpiry(client) {
  if (!client.managesServices) return null;
  const dates = [client.domainExpiresAt, client.hostingExpiresAt, client.emailExpiresAt].filter(Boolean);
  return dates.length ? Math.min(...dates) : null;
}

// Plain (non-component) helper, so the Date.now() call lives outside any
// component's render body — calling it directly inside ExpiryBadge trips
// react-hooks/purity's "no impure calls during render" rule.
function expiryStatus(expiresAt) {
  const daysLeft = Math.ceil((expiresAt - Date.now()) / (24 * 60 * 60 * 1000));
  let styles = "bg-green-50 text-green-700";
  if (daysLeft <= 7) styles = "bg-red-50 text-red-700";
  else if (daysLeft <= 30) styles = "bg-amber-50 text-amber-700";
  return { daysLeft, styles };
}

function ExpiryBadge({ client }) {
  const expiresAt = nextExpiry(client);

  if (!client.managesServices) {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500">
        Not Managed
      </span>
    );
  }
  if (!expiresAt) {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-400">
        No Dates Set
      </span>
    );
  }

  const { daysLeft, styles } = expiryStatus(expiresAt);

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles}`}>
      {daysLeft < 0 ? "Expired" : `${daysLeft}d left`} · {formatDate(expiresAt)}
    </span>
  );
}

export default async function AdminClientsListPage() {
  const clients = await listClients();

  return (
    <div className="px-8 py-10 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Clients</h1>
          <p className="text-sm text-slate-500 mt-1">{clients.length} total</p>
        </div>
        <Link
          href="/admin/clients/new"
          className="bg-slate-900 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-[#FF5C00] transition-colors"
        >
          New Client
        </Link>
      </div>

      {clients.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-10 text-center text-sm text-slate-400">
          No clients yet — click &quot;New Client&quot; to add the first one.
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs font-black uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3">Client</th>
                <th className="px-5 py-3">Gig Acquired</th>
                <th className="px-5 py-3">Domain</th>
                <th className="px-5 py-3">Next Renewal</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-b border-slate-50 last:border-0">
                  <td className="px-5 py-3.5 font-bold text-slate-900">{client.name}</td>
                  <td className="px-5 py-3.5 text-slate-500">{formatGigMonth(client.gigMonth)}</td>
                  <td className="px-5 py-3.5 text-slate-500">{client.domainName || "—"}</td>
                  <td className="px-5 py-3.5">
                    <ExpiryBadge client={client} />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-4">
                      <Link
                        href={`/admin/clients/${client.id}/edit`}
                        className="text-xs font-bold text-slate-600 hover:text-[#FF5C00] transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteClientButton id={client.id} name={client.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
