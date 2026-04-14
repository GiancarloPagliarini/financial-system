import { notFound } from "next/navigation";
import { getClientById } from "@/lib/mock-data";
import { getReportByClientId } from "@/lib/mock-reports";
import { ReportView } from "@/components/reports/ReportView";

export default async function RelatorioClientePage(props: PageProps<"/relatorios/[clientId]">) {
  const { clientId } = await props.params;

  const client = getClientById(clientId);
  const report = getReportByClientId(clientId);

  if (!client || !report) notFound();

  return <ReportView client={client} report={report} />;
}
