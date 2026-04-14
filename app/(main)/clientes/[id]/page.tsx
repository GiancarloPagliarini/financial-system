import { notFound } from "next/navigation";
import { ClientDetailView } from "@/components/client-detail/ClientDetailView";
import { getClientById, getConversationsByClientId, getFilesByClientId } from "@/lib/mock-data";

export default async function ClientPage(props: PageProps<"/clientes/[id]">) {
  const { id } = await props.params;

  const client = getClientById(id);
  if (!client) notFound();

  const conversations = getConversationsByClientId(id);
  const files = getFilesByClientId(id);

  return <ClientDetailView client={client} conversations={conversations} files={files} />;
}
