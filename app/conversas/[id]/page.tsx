import { notFound } from "next/navigation";
import { CONVERSATIONS, getMessagesByConversationId, getClientById } from "@/lib/mock-data";
import { ConversationView } from "@/components/conversations/ConversationView";

export default async function ConversaPage(props: PageProps<"/conversas/[id]">) {
  const { id } = await props.params;

  const conversation = CONVERSATIONS.find((c) => c.id === id);
  if (!conversation) notFound();

  const client = getClientById(conversation.clientId);
  if (!client) notFound();

  const messages = getMessagesByConversationId(id);

  return <ConversationView conversation={conversation} client={client} messages={messages} />;
}
