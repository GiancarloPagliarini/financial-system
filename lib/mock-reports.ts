export interface MonthlyRevenue {
  mes: string;
  faturamento: number;
  despesas: number;
  resultado: number;
}

export interface ExpenseCategory {
  categoria: string;
  valor: number;
  percentual: number;
}

export interface CashFlowMonth {
  mes: string;
  entradas: number;
  saidas: number;
}

export interface DREItem {
  label: string;
  valor: number;
  percentual?: number;
  bold?: boolean;
  indent?: boolean;
  highlight?: boolean;
}

export interface KPI {
  label: string;
  valor: string;
  variacao?: number; // % vs mês anterior
  unidade?: string;
}

export interface ClientReport {
  clientId: string;
  regime: string;
  competencia: string;
  kpis: KPI[];
  receitaMensal: MonthlyRevenue[];
  despesasCategorias: ExpenseCategory[];
  fluxoCaixa: CashFlowMonth[];
  dre: DREItem[];
}

export const REPORTS: ClientReport[] = [
  // ─── Eva Saúde ──────────────────────────────────────────────────────────────
  {
    clientId: "eva-saude",
    regime: "Lucro Presumido",
    competencia: "Mar 2025",
    kpis: [
      { label: "Faturamento Mensal", valor: "R$ 182.400", variacao: 3.2 },
      { label: "Margem Bruta", valor: "20%", variacao: -1.1 },
      { label: "Resultado Líquido", valor: "R$ 18.600", variacao: -4.5 },
      { label: "Fluxo de Caixa", valor: "R$ 24.100", variacao: 8.0 },
    ],
    receitaMensal: [
      { mes: "Abr/24", faturamento: 170000, despesas: 142000, resultado: 28000 },
      { mes: "Mai/24", faturamento: 168000, despesas: 140000, resultado: 28000 },
      { mes: "Jun/24", faturamento: 155000, despesas: 138000, resultado: 17000 },
      { mes: "Jul/24", faturamento: 150000, despesas: 135000, resultado: 15000 },
      { mes: "Ago/24", faturamento: 162000, despesas: 136000, resultado: 26000 },
      { mes: "Set/24", faturamento: 175000, despesas: 141000, resultado: 34000 },
      { mes: "Out/24", faturamento: 180000, despesas: 143000, resultado: 37000 },
      { mes: "Nov/24", faturamento: 190000, despesas: 150000, resultado: 40000 },
      { mes: "Dez/24", faturamento: 195000, despesas: 155000, resultado: 40000 },
      { mes: "Jan/25", faturamento: 158000, despesas: 147000, resultado: 11000 },
      { mes: "Fev/25", faturamento: 164000, despesas: 145000, resultado: 19000 },
      { mes: "Mar/25", faturamento: 182400, despesas: 146000, resultado: 36400 },
    ],
    despesasCategorias: [
      { categoria: "Pessoal", valor: 90400, percentual: 62 },
      { categoria: "Insumos", valor: 26200, percentual: 18 },
      { categoria: "Impostos", valor: 14600, percentual: 10 },
      { categoria: "Overhead", valor: 8700, percentual: 6 },
      { categoria: "Outros", valor: 5800, percentual: 4 },
    ],
    fluxoCaixa: [
      { mes: "Out/24", entradas: 188000, saidas: 143000 },
      { mes: "Nov/24", entradas: 198000, saidas: 150000 },
      { mes: "Dez/24", entradas: 202000, saidas: 155000 },
      { mes: "Jan/25", entradas: 162000, saidas: 147000 },
      { mes: "Fev/25", entradas: 170000, saidas: 145000 },
      { mes: "Mar/25", entradas: 188000, saidas: 146000 },
    ],
    dre: [
      { label: "Receita Bruta", valor: 182400, bold: true },
      { label: "Deduções e Impostos", valor: -14600, indent: true },
      { label: "Receita Líquida", valor: 167800, bold: true },
      { label: "Custo dos Serviços (CPV)", valor: -116600, indent: true },
      { label: "Lucro Bruto", valor: 36400, bold: true, percentual: 20 },
      { label: "Despesas Operacionais", valor: -11200, indent: true },
      { label: "EBITDA", valor: 29800, bold: true, percentual: 16.3 },
      { label: "Depreciação / Amortização", valor: -2400, indent: true },
      { label: "Resultado Líquido", valor: 18600, bold: true, highlight: true, percentual: 10.2 },
    ],
  },

  // ─── Feel Run ───────────────────────────────────────────────────────────────
  {
    clientId: "feel-run",
    regime: "Simples Nacional",
    competencia: "Mar 2025",
    kpis: [
      { label: "Faturamento Mensal", valor: "R$ 394.000", variacao: 5.8 },
      { label: "Margem Bruta", valor: "42%", variacao: 1.2 },
      { label: "Resultado Líquido", valor: "R$ 52.300", variacao: 9.1 },
      { label: "Fluxo de Caixa", valor: "R$ 61.800", variacao: 4.3 },
    ],
    receitaMensal: [
      { mes: "Abr/24", faturamento: 310000, despesas: 192000, resultado: 118000 },
      { mes: "Mai/24", faturamento: 325000, despesas: 196000, resultado: 129000 },
      { mes: "Jun/24", faturamento: 340000, despesas: 200000, resultado: 140000 },
      { mes: "Jul/24", faturamento: 355000, despesas: 205000, resultado: 150000 },
      { mes: "Ago/24", faturamento: 368000, despesas: 210000, resultado: 158000 },
      { mes: "Set/24", faturamento: 372000, despesas: 212000, resultado: 160000 },
      { mes: "Out/24", faturamento: 380000, despesas: 216000, resultado: 164000 },
      { mes: "Nov/24", faturamento: 410000, despesas: 228000, resultado: 182000 },
      { mes: "Dez/24", faturamento: 450000, despesas: 245000, resultado: 205000 },
      { mes: "Jan/25", faturamento: 360000, despesas: 215000, resultado: 145000 },
      { mes: "Fev/25", faturamento: 372000, despesas: 218000, resultado: 154000 },
      { mes: "Mar/25", faturamento: 394000, despesas: 228000, resultado: 166000 },
    ],
    despesasCategorias: [
      { categoria: "CMV / Estoque", valor: 138400, percentual: 35 },
      { categoria: "Pessoal", valor: 59000, percentual: 15 },
      { categoria: "Impostos (SN)", valor: 31500, percentual: 8 },
      { categoria: "Marketing", valor: 31500, percentual: 8 },
      { categoria: "Logística", valor: 55100, percentual: 14 },
      { categoria: "Overhead", valor: 47400, percentual: 12 },
      { categoria: "Outros", valor: 31500, percentual: 8 },
    ],
    fluxoCaixa: [
      { mes: "Out/24", entradas: 395000, saidas: 216000 },
      { mes: "Nov/24", entradas: 428000, saidas: 228000 },
      { mes: "Dez/24", entradas: 468000, saidas: 245000 },
      { mes: "Jan/25", entradas: 375000, saidas: 215000 },
      { mes: "Fev/25", entradas: 388000, saidas: 218000 },
      { mes: "Mar/25", entradas: 412000, saidas: 228000 },
    ],
    dre: [
      { label: "Receita Bruta", valor: 394000, bold: true },
      { label: "Impostos (Simples Nacional)", valor: -31500, indent: true },
      { label: "Receita Líquida", valor: 362500, bold: true },
      { label: "Custo das Mercadorias (CMV)", valor: -210000, indent: true },
      { label: "Lucro Bruto", valor: 152500, bold: true, percentual: 42 },
      { label: "Despesas Comerciais", valor: -59100, indent: true },
      { label: "Despesas Administrativas", valor: -33400, indent: true },
      { label: "EBITDA", valor: 76200, bold: true, percentual: 21 },
      { label: "Depreciação / Amortização", valor: -3800, indent: true },
      { label: "Resultado Líquido", valor: 52300, bold: true, highlight: true, percentual: 14.4 },
    ],
  },

  // ─── Aladar Sêniors ─────────────────────────────────────────────────────────
  {
    clientId: "aladar-seniors",
    regime: "Lucro Presumido",
    competencia: "Mar 2025",
    kpis: [
      { label: "MRR", valor: "R$ 95.200", variacao: 1.4 },
      { label: "Inadimplência", valor: "8%", variacao: 0.5 },
      { label: "Resultado Líquido", valor: "R$ 14.800", variacao: -2.1 },
      { label: "Fluxo de Caixa", valor: "R$ 19.400", variacao: 1.8 },
    ],
    receitaMensal: [
      { mes: "Abr/24", faturamento: 88000, despesas: 72000, resultado: 16000 },
      { mes: "Mai/24", faturamento: 89000, despesas: 73000, resultado: 16000 },
      { mes: "Jun/24", faturamento: 90000, despesas: 73500, resultado: 16500 },
      { mes: "Jul/24", faturamento: 90500, despesas: 74000, resultado: 16500 },
      { mes: "Ago/24", faturamento: 91000, despesas: 74500, resultado: 16500 },
      { mes: "Set/24", faturamento: 92000, despesas: 75000, resultado: 17000 },
      { mes: "Out/24", faturamento: 93000, despesas: 75500, resultado: 17500 },
      { mes: "Nov/24", faturamento: 93500, despesas: 76000, resultado: 17500 },
      { mes: "Dez/24", faturamento: 94000, despesas: 76500, resultado: 17500 },
      { mes: "Jan/25", faturamento: 94000, despesas: 77000, resultado: 17000 },
      { mes: "Fev/25", faturamento: 94800, despesas: 77500, resultado: 17300 },
      { mes: "Mar/25", faturamento: 95200, despesas: 78000, resultado: 17200 },
    ],
    despesasCategorias: [
      { categoria: "Pessoal", valor: 42000, percentual: 54 },
      { categoria: "Plataforma / Tech", valor: 11700, percentual: 15 },
      { categoria: "Impostos", valor: 9500, percentual: 12 },
      { categoria: "Marketing", valor: 7800, percentual: 10 },
      { categoria: "Overhead", valor: 7000, percentual: 9 },
    ],
    fluxoCaixa: [
      { mes: "Out/24", entradas: 93000, saidas: 75500 },
      { mes: "Nov/24", entradas: 93500, saidas: 76000 },
      { mes: "Dez/24", entradas: 94000, saidas: 76500 },
      { mes: "Jan/25", entradas: 94000, saidas: 77000 },
      { mes: "Fev/25", entradas: 94800, saidas: 77500 },
      { mes: "Mar/25", entradas: 95200, saidas: 78000 },
    ],
    dre: [
      { label: "Receita Bruta (MRR)", valor: 95200, bold: true },
      { label: "Inadimplência estimada (8%)", valor: -7616, indent: true },
      { label: "Impostos", valor: -9500, indent: true },
      { label: "Receita Líquida", valor: 78084, bold: true },
      { label: "Custo dos Serviços", valor: -53700, indent: true },
      { label: "Lucro Bruto", valor: 24384, bold: true, percentual: 31.2 },
      { label: "Despesas Operacionais", valor: -8400, indent: true },
      { label: "EBITDA", valor: 19600, bold: true, percentual: 25.1 },
      { label: "Depreciação / Amortização", valor: -1200, indent: true },
      { label: "Resultado Líquido", valor: 14800, bold: true, highlight: true, percentual: 18.9 },
    ],
  },

  // ─── TechVision ─────────────────────────────────────────────────────────────
  {
    clientId: "techvision",
    regime: "Pré-Receita (Startup)",
    competencia: "Mar 2025",
    kpis: [
      { label: "Burn Rate Mensal", valor: "R$ 210.000", variacao: 2.4 },
      { label: "Runway", valor: "14 meses", variacao: -1 },
      { label: "Caixa Disponível", valor: "R$ 2.940.000", variacao: -6.6 },
      { label: "Captação Meta (Série A)", valor: "R$ 8.000.000" },
    ],
    receitaMensal: [
      { mes: "Out/24", faturamento: 0, despesas: 195000, resultado: -195000 },
      { mes: "Nov/24", faturamento: 0, despesas: 198000, resultado: -198000 },
      { mes: "Dez/24", faturamento: 12000, despesas: 202000, resultado: -190000 },
      { mes: "Jan/25", faturamento: 18000, despesas: 205000, resultado: -187000 },
      { mes: "Fev/25", faturamento: 22000, despesas: 208000, resultado: -186000 },
      { mes: "Mar/25", faturamento: 28000, despesas: 210000, resultado: -182000 },
    ],
    despesasCategorias: [
      { categoria: "Pessoal (P&D)", valor: 126000, percentual: 60 },
      { categoria: "Cloud / Infra", valor: 25200, percentual: 12 },
      { categoria: "Jurídico / Contábil", valor: 16800, percentual: 8 },
      { categoria: "Marketing", valor: 21000, percentual: 10 },
      { categoria: "Outros", valor: 21000, percentual: 10 },
    ],
    fluxoCaixa: [
      { mes: "Out/24", entradas: 0, saidas: 195000 },
      { mes: "Nov/24", entradas: 0, saidas: 198000 },
      { mes: "Dez/24", entradas: 12000, saidas: 202000 },
      { mes: "Jan/25", entradas: 18000, saidas: 205000 },
      { mes: "Fev/25", entradas: 22000, saidas: 208000 },
      { mes: "Mar/25", entradas: 28000, saidas: 210000 },
    ],
    dre: [
      { label: "Receita Bruta (Piloto)", valor: 28000, bold: true },
      { label: "Custo de Aquisição (CAC)", valor: -14000, indent: true },
      { label: "Receita Líquida", valor: 14000, bold: true },
      { label: "Custo do Produto (COGS)", valor: -25200, indent: true },
      { label: "Lucro Bruto", valor: -11200, bold: true, percentual: -40 },
      { label: "Despesas Operacionais", valor: -184800, indent: true },
      { label: "EBITDA (Burn)", valor: -196000, bold: true },
      { label: "Resultado Líquido", valor: -196000, bold: true, highlight: true },
    ],
  },

  // ─── Grupo Nexus ────────────────────────────────────────────────────────────
  {
    clientId: "grupo-nexus",
    regime: "Lucro Real (Holding)",
    competencia: "Dez 2024",
    kpis: [
      { label: "Receita Consolidada", valor: "R$ 1.240.000", variacao: -3.8 },
      { label: "Dívida Total", valor: "R$ 12.000.000" },
      { label: "EBITDA Consolidado", valor: "R$ 148.000", variacao: -11.2 },
      { label: "Cobertura de Dívida", valor: "0.74x", variacao: -8.6 },
    ],
    receitaMensal: [
      { mes: "Jan/24", faturamento: 1320000, despesas: 1180000, resultado: 140000 },
      { mes: "Fev/24", faturamento: 1290000, despesas: 1165000, resultado: 125000 },
      { mes: "Mar/24", faturamento: 1310000, despesas: 1172000, resultado: 138000 },
      { mes: "Abr/24", faturamento: 1280000, despesas: 1170000, resultado: 110000 },
      { mes: "Mai/24", faturamento: 1260000, despesas: 1168000, resultado: 92000 },
      { mes: "Jun/24", faturamento: 1240000, despesas: 1160000, resultado: 80000 },
      { mes: "Jul/24", faturamento: 1220000, despesas: 1158000, resultado: 62000 },
      { mes: "Ago/24", faturamento: 1210000, despesas: 1155000, resultado: 55000 },
      { mes: "Set/24", faturamento: 1230000, despesas: 1158000, resultado: 72000 },
      { mes: "Out/24", faturamento: 1250000, despesas: 1162000, resultado: 88000 },
      { mes: "Nov/24", faturamento: 1245000, despesas: 1165000, resultado: 80000 },
      { mes: "Dez/24", faturamento: 1240000, despesas: 1168000, resultado: 72000 },
    ],
    despesasCategorias: [
      { categoria: "Pessoal", valor: 420000, percentual: 36 },
      { categoria: "Serviço da Dívida", valor: 280000, percentual: 24 },
      { categoria: "Materiais / Insumos", valor: 210000, percentual: 18 },
      { categoria: "Impostos", valor: 140000, percentual: 12 },
      { categoria: "Overhead / Admin", valor: 118000, percentual: 10 },
    ],
    fluxoCaixa: [
      { mes: "Jul/24", entradas: 1220000, saidas: 1158000 },
      { mes: "Ago/24", entradas: 1210000, saidas: 1155000 },
      { mes: "Set/24", entradas: 1230000, saidas: 1158000 },
      { mes: "Out/24", entradas: 1250000, saidas: 1162000 },
      { mes: "Nov/24", entradas: 1245000, saidas: 1165000 },
      { mes: "Dez/24", entradas: 1240000, saidas: 1168000 },
    ],
    dre: [
      { label: "Receita Bruta Consolidada", valor: 1240000, bold: true },
      { label: "Impostos sobre Receita", valor: -140000, indent: true },
      { label: "Receita Líquida", valor: 1100000, bold: true },
      { label: "Custo dos Serviços/Produtos", valor: -720000, indent: true },
      { label: "Lucro Bruto", valor: 380000, bold: true, percentual: 34.5 },
      { label: "Despesas Administrativas", valor: -148000, indent: true },
      { label: "Despesas Comerciais", valor: -84000, indent: true },
      { label: "EBITDA", valor: 148000, bold: true, percentual: 13.5 },
      { label: "Serviço da Dívida (Juros)", valor: -280000, indent: true },
      { label: "Resultado Líquido", valor: -132000, bold: true, highlight: true, percentual: -10.6 },
    ],
  },
];

export function getReportByClientId(clientId: string): ClientReport | undefined {
  return REPORTS.find((r) => r.clientId === clientId);
}
