import { notFound } from "next/navigation";
import { getClientById } from "../../../../../_lib/client-service";
import ClientEditor from "../../_components/ClientEditor";

export default async function EditClientPage({ params }) {
  const { id } = await params;
  const client = await getClientById(id);
  if (!client) notFound();

  return <ClientEditor initialClient={client} existingId={id} />;
}
