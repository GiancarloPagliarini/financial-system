import { ClientCard } from "@/components/clients/ClientCard";
import type { Client } from "@/lib/mock-data";
import { Users } from "lucide-react";

interface ClientGridProps {
  clients: Client[];
}

export function ClientGrid({ clients }: ClientGridProps) {
  if (clients.length === 0) {
    return (
      <div className="mx-auto w-full max-w-4xl px-8">
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <div
            className="flex h-14 w-14 items-center justify-center"
            style={{
              border: "1px solid rgba(248,248,246,0.08)",
              borderRadius: "10px",
            }}
          >
            <Users className="h-6 w-6 text-muted-foreground/70" />
          </div>
          <div>
            <p className="text-[14px] font-medium text-foreground/85">
              Nenhum cliente encontrado
            </p>
            <p className="mt-1 text-[12px] text-muted-foreground/80">
              Ajuste os filtros ou adicione um novo cliente à carteira.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-8 pb-12">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {clients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>
    </div>
  );
}
