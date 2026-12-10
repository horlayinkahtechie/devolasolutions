import { adminConfigured } from "../../../../_lib/firebase-admin";
import { requireAdminApi } from "../../../../_lib/auth";
import { getClientById, updateClient, deleteClient, ValidationError } from "../../../../_lib/client-service";
import { logAdminAction } from "../../../../_lib/audit-log";

export async function GET(request, { params }) {
  if (!adminConfigured) {
    return Response.json({ success: false, message: "Not configured yet." }, { status: 503 });
  }
  const { response } = await requireAdminApi();
  if (response) return response;

  const { id } = await params;
  try {
    const client = await getClientById(id);
    if (!client) return Response.json({ success: false, message: "Client not found." }, { status: 404 });
    return Response.json({ success: true, client });
  } catch (err) {
    console.error("Admin client get failed:", err);
    return Response.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  if (!adminConfigured) {
    return Response.json({ success: false, message: "Not configured yet." }, { status: 503 });
  }
  const { session, response } = await requireAdminApi();
  if (response) return response;

  const { id } = await params;
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  try {
    const client = await updateClient(id, body);
    await logAdminAction(session, "client.update", id, { name: client.name });
    return Response.json({ success: true, client });
  } catch (err) {
    if (err instanceof ValidationError) {
      return Response.json({ success: false, message: err.message }, { status: 400 });
    }
    console.error("Admin client update failed:", err);
    return Response.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  if (!adminConfigured) {
    return Response.json({ success: false, message: "Not configured yet." }, { status: 503 });
  }
  const { session, response } = await requireAdminApi();
  if (response) return response;

  const { id } = await params;
  try {
    await deleteClient(id);
    await logAdminAction(session, "client.delete", id);
    return Response.json({ success: true });
  } catch (err) {
    console.error("Admin client delete failed:", err);
    return Response.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}
