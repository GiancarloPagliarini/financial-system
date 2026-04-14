import { notFound } from "next/navigation";
import { getClientById } from "@/lib/mock-data";
import { ChatFullPage } from "@/components/client-detail/ChatFullPage";

export default async function ChatPage(props: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { id } = await props.params;
  const searchParams = await props.searchParams;

  const client = getClientById(id);
  if (!client) notFound();

  const initialMessage = searchParams?.q ? decodeURIComponent(searchParams.q) : "";

  return <ChatFullPage client={client} initialMessage={initialMessage} />;
}
