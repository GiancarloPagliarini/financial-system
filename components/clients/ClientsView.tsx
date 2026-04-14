"use client";

import { useState } from "react";
import { ClientsHeader } from "@/components/clients/ClientsHeader";
import { ClientGrid } from "@/components/clients/ClientGrid";
import { CLIENTS } from "@/lib/mock-data";

export function ClientsView() {
  const [search, setSearch] = useState("");

  const filteredClients = CLIENTS.filter((client) =>
    client.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      <ClientsHeader
        search={search}
        onSearchChange={setSearch}
        onNewClient={() => console.log("novo cliente")}
      />
      <ClientGrid clients={filteredClients} />
    </div>
  );
}
