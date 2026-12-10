import { adminConfigured } from "../../../_lib/firebase-admin";
import { requireAdminApi } from "../../../_lib/auth";
import { createClient, listClients, ValidationError } from "../../../_lib/client-service";
import { logAdminAction } from "../../../_lib/audit-log";

export async function GET() {
  if (!adminConfigured) {
    return Response.json({ success: false, message: "Not configured yet." }, { status: 503 });
  }
  const { response } = await requireAdminApi();
  if (response) return response;

  try {
    const clients = await listClients();
    return Response.json({ success: true, clients });
  } catch (err) {
    console.error("Admin client list failed:", err);
    return Response.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

export async function POST(request) {
  if (!adminConfigured) {
    return Response.json({ success: false, message: "Not configured yet." }, { status: 503 });
  }
  const { session, response } = await requireAdminApi();
  if (response) return response;

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  try {
    const client = await createClient(body);
    await logAdminAction(session, "client.create", client.id, { name: client.name });
    return Response.json({ success: true, client });
  } catch (err) {
    if (err instanceof ValidationError) {
      return Response.json({ success: false, message: err.message }, { status: 400 });
    }
    console.error("Admin client create failed:", err);
    return Response.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}
