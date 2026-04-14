export interface Client {
  id: string;
  name: string;
  description?: string;
  status: "ativo" | "inativo" | "pendente";
  updatedAt: string;
  instructions?: string;
}

export interface Conversation {
  id: string;
  clientId: string;
  title: string;
  lastMessageAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
  sentAt: string;
}

export interface ClientFile {
  id: string;
  clientId: string;
  name: string;
  type: "PDF" | "XLSX" | "DOCX" | "CSV" | "MD";
  size: string;
  uploadedAt: string;
}

export const CLIENTS: Client[] = [
  {
    id: "eva-saude",
    name: "Eva Saúde",
    description: "Clínica de saúde e bem-estar com foco em atendimento holístico.",
    status: "ativo",
    updatedAt: "há 10 dias",
    instructions: "Lucro Presumido · Faturamento ~R$ 180k/mês\nPessoal 62% · Insumos 18%\nQueda sazonal no Q1",
  },
  {
    id: "feel-run",
    name: "Feel Run",
    description: "Marca de calçados e acessórios para corrida e performance.",
    status: "ativo",
    updatedAt: "há 24 dias",
    instructions: "Simples Nacional · Próximo ao teto de R$ 4,8 mi\nMargem bruta 42% · Sócios 60/40\nAvaliar migração de regime em 2025",
  },
  {
    id: "aladar-seniors",
    name: "Aladar Sêniors",
    description: "Plataforma de serviços voltados ao público sênior.",
    status: "ativo",
    updatedAt: "há 24 dias",
    instructions: "MRR ~R$ 95k · Inadimplência 8%\nSem dívida bancária\nContrato vigente até dez/2025",
  },
  {
    id: "techvision",
    name: "TechVision",
    description: "Startup de soluções de inteligência artificial para varejo.",
    status: "pendente",
    updatedAt: "há 2 dias",
    instructions: "Pré-receita · Série A (meta R$ 8 mi)\nBurn R$ 210k/mês · Runway ~14 meses\nAguardando due diligence",
  },
  {
    id: "grupo-nexus",
    name: "Grupo Nexus",
    description: "Holding com atuação nos segmentos de construção e logística.",
    status: "inativo",
    updatedAt: "há 3 meses",
    instructions: "Holding + 3 subsidiárias\nDívida R$ 12 mi · venc. 2027\nPendências fiscais em aberto",
  },
];

export const CONVERSATIONS: Conversation[] = [
  { id: "c1", clientId: "eva-saude", title: "Análise do balanço patrimonial 2024", lastMessageAt: "há 9 dias" },
  { id: "c2", clientId: "eva-saude", title: "Impacto da sazonalidade no Q1 no fluxo de caixa", lastMessageAt: "há 15 dias" },
  { id: "c3", clientId: "feel-run", title: "Simulação de migração para Lucro Presumido", lastMessageAt: "há 24 dias" },
  { id: "c4", clientId: "feel-run", title: "Margem bruta vs. projeção 2025", lastMessageAt: "há 1 mês" },
  { id: "c5", clientId: "aladar-seniors", title: "Estratégias para reduzir inadimplência", lastMessageAt: "há 24 dias" },
  { id: "c6", clientId: "aladar-seniors", title: "Revisão do contrato de prestação de serviços", lastMessageAt: "há 1 mês" },
  { id: "c7", clientId: "techvision", title: "Projeção de runway e cenários de captação", lastMessageAt: "há 2 dias" },
  { id: "c8", clientId: "grupo-nexus", title: "Consolidação contábil das subsidiárias", lastMessageAt: "há 3 meses" },
];

export const CLIENT_FILES: ClientFile[] = [
  // Eva Saúde
  { id: "f1", clientId: "eva-saude", name: "Balanço Patrimonial 2024", type: "XLSX", size: "148 KB", uploadedAt: "há 10 dias" },
  { id: "f2", clientId: "eva-saude", name: "DRE - Demonstrativo de Resultados", type: "PDF", size: "312 KB", uploadedAt: "há 10 dias" },
  { id: "f3", clientId: "eva-saude", name: "Fluxo de Caixa Q1 2025", type: "XLSX", size: "95 KB", uploadedAt: "há 3 dias" },
  // Feel Run
  { id: "f4", clientId: "feel-run", name: "Balanço Patrimonial 2024", type: "PDF", size: "276 KB", uploadedAt: "há 24 dias" },
  { id: "f5", clientId: "feel-run", name: "Relatório de Estoque - Mar 2025", type: "CSV", size: "54 KB", uploadedAt: "há 5 dias" },
  { id: "f6", clientId: "feel-run", name: "Projeção Financeira 2025", type: "XLSX", size: "203 KB", uploadedAt: "há 24 dias" },
  // Aladar Sêniors
  { id: "f7", clientId: "aladar-seniors", name: "Balanço Patrimonial 2024", type: "PDF", size: "189 KB", uploadedAt: "há 24 dias" },
  { id: "f8", clientId: "aladar-seniors", name: "Contrato de Prestação de Serviços", type: "DOCX", size: "67 KB", uploadedAt: "há 2 meses" },
  // TechVision
  { id: "f9", clientId: "techvision", name: "Pitch Deck - Rodada Série A", type: "PDF", size: "4.2 MB", uploadedAt: "há 2 dias" },
  { id: "f10", clientId: "techvision", name: "Cap Table 2025", type: "XLSX", size: "38 KB", uploadedAt: "há 2 dias" },
];

export const MESSAGES: Message[] = [
  // c1 — Eva Saúde: Análise do balanço patrimonial 2024
  { id: "m1",  conversationId: "c1", role: "user",      sentAt: "09:14", content: "Preciso de uma análise do balanço patrimonial 2024 da Eva Saúde. Quais são os principais pontos de atenção?" },
  { id: "m2",  conversationId: "c1", role: "assistant", sentAt: "09:14", content: "Com base nos dados disponíveis, o balanço patrimonial 2024 da Eva Saúde apresenta os seguintes pontos de atenção:\n\n**Liquidez corrente: 1,42** — saudável, acima de 1,0, mas com tendência de queda em relação a 2023 (1,68). Isso indica que o ciclo operacional está consumindo mais caixa.\n\n**Contas a receber** representam 34% do ativo circulante — concentração relevante. Recomendo avaliar o prazo médio de recebimento e se há clientes em atraso acima de 60 dias.\n\n**Pessoal sobre receita: 62%** — acima da média do setor de saúde (55%). Sugiro avaliar o quadro funcional e produtividade por atendimento.\n\nQuer que eu detalhe algum desses pontos?" },
  { id: "m3",  conversationId: "c1", role: "user",      sentAt: "09:18", content: "Detalhe o ponto de pessoal. O que poderia ser feito para reduzir essa proporção?" },
  { id: "m4",  conversationId: "c1", role: "assistant", sentAt: "09:18", content: "O custo de pessoal representando 62% da receita é o principal ponto de atenção. Algumas alavancas para reduzir essa proporção:\n\n**1. Mapeamento de ociosidade** — clínicas de saúde tipicamente têm profissionais com capacidade ociosa em horários de baixa demanda (manhãs de segunda e tardes de sexta). Um estudo de agenda pode revelar 15–20% de ociosidade.\n\n**2. Modelo de remuneração variável** — migrar parte dos profissionais liberais de CLT para PJ com remuneração por produção reduz o custo fixo e alinha incentivos.\n\n**3. Aumento de receita sem contratação** — a forma mais rápida de reduzir o percentual é crescer receita. A queda sazonal do Q1 aprofunda o problema; ações de retenção de pacientes nesse período ajudam.\n\n**4. Revisão de benefícios** — vale verificar se o pacote de benefícios está calibrado ao mercado local.\n\nQual dessas frentes faz mais sentido priorizar no contexto atual?" },

  // c2 — Eva Saúde: Sazonalidade Q1
  { id: "m5",  conversationId: "c2", role: "user",      sentAt: "14:02", content: "A Eva Saúde sempre sofre com queda no Q1. Como isso impacta o fluxo de caixa e o que podemos recomendar?" },
  { id: "m6",  conversationId: "c2", role: "assistant", sentAt: "14:02", content: "A queda sazonal no Q1 é típica para clínicas de saúde — janeiro e fevereiro concentram férias, 13º gasto e custos anuais como IPTU e renovação de alvarás.\n\nNo caso da Eva Saúde, os dados mostram que faturamento cai ~15% de dezembro para janeiro, enquanto despesas caem apenas ~5%. Isso comprime o resultado em aproximadamente R$ 18–22k nos dois primeiros meses do ano.\n\n**Impacto no fluxo de caixa:**\n- Recebimentos de dezembro chegam em janeiro — amortece parte do impacto\n- Mas os custos de pessoal (13º proporcional de janeiro) e renovações anuais criam um pico de saída em fevereiro\n- Saldo médio de caixa em fev/25 ficou em torno de R$ 24k — margem apertada\n\n**Recomendações:**\n- Constituir reserva de caixa no Q4 equivalente a 1,5 meses de despesa operacional\n- Negociar com fornecedores prazo de pagamento de 45–60 dias nos meses de pico\n- Lançar pacotes de fidelidade ou check-ups anuais em dezembro, com recebimento antecipado\n\nQuer montar um modelo de projeção de caixa para o Q1 2026?" },
  { id: "m7",  conversationId: "c2", role: "user",      sentAt: "14:09", content: "Sim, me ajude a estruturar essa projeção." },
  { id: "m8",  conversationId: "c2", role: "assistant", sentAt: "14:09", content: "Para estruturar a projeção de caixa do Q1 2026, vou sugerir um modelo de 3 cenários (conservador, base e otimista) com as seguintes premissas:\n\n**Receitas**\n- Base: crescimento de 3% sobre Q1 2025 (R$ 164k → R$ 169k/mês)\n- Conservador: sem crescimento (R$ 164k)\n- Otimista: +8% com campanha de retenção (R$ 177k)\n\n**Despesas fixas** (estimativa)\n- Pessoal: R$ 113k/mês (estável)\n- Aluguel + condomínio: R$ 12k\n- Renovações anuais (jan): R$ 8k\n- Seguros + contratos: R$ 4k\n\n**Resultado líquido por cenário em fev/26 (mês crítico):**\n| Cenário | Receita | Despesa | Saldo |\n|---|---|---|---|\n| Conservador | R$ 164k | R$ 148k | R$ 16k |\n| Base | R$ 169k | R$ 148k | R$ 21k |\n| Otimista | R$ 177k | R$ 148k | R$ 29k |\n\nRecomendo preparar o XLSX com as linhas de caixa semana a semana. Posso detalhar o template?" },

  // c3 — Feel Run: migração de regime
  { id: "m9",  conversationId: "c3", role: "user",      sentAt: "10:30", content: "A Feel Run está se aproximando do teto do Simples Nacional. Quando devemos migrar e para qual regime?" },
  { id: "m10", conversationId: "c3", role: "assistant", sentAt: "10:31", content: "Essa é uma decisão crítica. A Feel Run faturou R$ 394k em março — se esse ritmo continuar, o acumulado de 12 meses chegará ao teto de R$ 4,8 mi em meados do Q3 2025.\n\n**Simulação de carga tributária para 2025 (projeção R$ 4,6 mi):**\n\n| Regime | Alíquota efetiva estimada | Imposto anual |\n|---|---|---|\n| Simples Nacional (faixa 5) | ~12,1% | ~R$ 557k |\n| Lucro Presumido | ~11,3% (IRPJ+CSLL+PIS+COFINS) | ~R$ 520k |\n| Lucro Real | depende do lucro real apurado | R$ 380–480k |\n\n**Minha análise:**\n- Lucro Presumido é mais simples e já traz economia de ~R$ 37k/ano\n- Lucro Real pode ser vantajoso dado que a margem bruta de 42% é consistente e há créditos de PIS/COFINS sobre compras de estoque\n- Recomendo fazer a migração com vigência em 01/01/2026 (prazo: opção até 31/01/2026)\n\nVale modelar o Lucro Real com os dados de COGS reais de 2024. Você tem os dados de compras de mercadoria por trimestre?" },
  { id: "m11", conversationId: "c3", role: "user",      sentAt: "10:38", content: "Tenho os dados de compras por trimestre sim. Q1: R$ 820k, Q2: R$ 910k, Q3: R$ 890k, Q4: R$ 1.05 mi." },
  { id: "m12", conversationId: "c3", role: "assistant", sentAt: "10:38", content: "Perfeito. Com esses dados posso estimar o crédito de PIS/COFINS no Lucro Real:\n\n**Compras 2024:** R$ 3,67 mi\n**Crédito PIS/COFINS (9,25% sobre compras):** ≈ R$ 339k\n\n**Apuração estimada no Lucro Real:**\n- PIS/COFINS sobre receita (9,25% × R$ 4,6 mi): R$ 426k\n- (-) Créditos sobre compras: (R$ 339k)\n- PIS/COFINS líquido: **R$ 87k**\n- IRPJ + CSLL sobre lucro real (≈R$ 650k × 34%): **R$ 221k**\n- **Total impostos: R$ 308k**\n\nComparado ao Lucro Presumido (≈R$ 520k), a economia seria de **R$ 212k/ano** — muito expressiva.\n\nA contra-partida é a complexidade operacional: ECD, ECF, SPED Fiscal, apuração mensal. Recomendo contratar um auxiliar contábil dedicado ou externalizar o SPED. Posso preparar um memo formal com essa análise para apresentar aos sócios?" },

  // c4 — Feel Run: Margem bruta vs. projeção
  { id: "m13", conversationId: "c4", role: "user",      sentAt: "16:45", content: "A margem bruta da Feel Run ficou em 42% em março. Como isso se compara com a projeção que fizemos no início do ano?" },
  { id: "m14", conversationId: "c4", role: "assistant", sentAt: "16:45", content: "A projeção para março era de 40,5% de margem bruta — a Feel Run superou em 1,5 p.p., o que é positivo.\n\n**Análise do desvio favorável:**\n- CMV veio R$ 14k abaixo do previsto (R$ 214k vs R$ 228k projetado)\n- Isso sugere que a negociação com fornecedores de calçados do Q4 2024 gerou frutos — desconto médio de ~6% nos lotes de verão\n\n**Tendência dos últimos 6 meses:**\n| Mês | Margem Bruta | vs. Projeção |\n|---|---|---|\n| Out/24 | 43,2% | +0,7 p.p. |\n| Nov/24 | 44,4% | +0,9 p.p. |\n| Dez/24 | 45,6% | +1,1 p.p. |\n| Jan/25 | 40,3% | -0,2 p.p. |\n| Fev/25 | 41,4% | +0,4 p.p. |\n| Mar/25 | 42,0% | +1,5 p.p. |\n\nA queda em janeiro é esperada pela diluição de custo fixo com faturamento menor. A recuperação em fev/mar é sólida.\n\n**Risco no horizonte:** com faturamento crescendo e possível migração de regime, o CMV precisa ser acompanhado de perto. Um aumento de 2–3% no custo dos fornecedores pode consumir toda a melhora de margem." },

  // c5 — Aladar Sêniors: Inadimplência
  { id: "m15", conversationId: "c5", role: "user",      sentAt: "11:00", content: "A inadimplência da Aladar Sêniors está em 8%. Quais estratégias podemos recomendar para reduzir?" },
  { id: "m16", conversationId: "c5", role: "assistant", sentAt: "11:01", content: "8% de inadimplência sobre MRR de R$ 95k representa ~R$ 7,6k/mês não recebido — ou R$ 91k anualizados. Reduzir para o benchmark do setor (4–5%) liberaria R$ 3–4k/mês.\n\n**Estratégias recomendadas:**\n\n**1. Automação de cobranças (impacto alto, esforço baixo)**\nImplantar régua de cobrança automatizada: lembrete 5 dias antes do vencimento, dia do vencimento e 3/7/15 dias após. Ferramentas como Asaas ou Iugu integram com a plataforma.\n\n**2. Débito automático como padrão**\nMigrar os pagantes por boleto para débito automático reduz inadimplência em 60–70% nesse grupo. Incentivo: 1 mês de desconto para quem migrar.\n\n**3. Análise de perfil dos inadimplentes**\nSegmentar: quem paga com atraso recorrente vs. quem parou de pagar. Para recorrentes, o problema pode ser operacional (esquecimento). Para os que pararam, pode ser insatisfação — merecem ação de relacionamento antes de cobrança.\n\n**4. Fundo de reserva para devedores duvidosos (PCLD)**\nContabilmente, provisionar 8% já é o que está sendo feito implicitamente. Formalizar a PCLD melhora a transparência do resultado.\n\nQuer que eu priorize e monte um plano de ação com responsáveis e prazos?" },

  // c6 — Aladar Sêniors: Revisão contrato
  { id: "m17", conversationId: "c6", role: "user",      sentAt: "15:20", content: "O contrato da Aladar Sêniors vence em dezembro de 2025. Quais pontos devo revisar antes de renovar?" },
  { id: "m18", conversationId: "c6", role: "assistant", sentAt: "15:20", content: "Com vencimento em dez/2025, temos aproximadamente 9 meses para preparar a renovação — tempo adequado para uma revisão cuidadosa.\n\n**Pontos críticos para revisar:**\n\n**1. Reajuste de honorários**\nO contrato atual provavelmente usa IPCA como índice. Com inflação de serviços acima do IPCA geral, vale propor IGP-M ou IPCA+2%. Calcule o reajuste real acumulado desde o início.\n\n**2. Escopo de serviços**\nVerifique se o escopo original ainda reflete o trabalho atual. Frequentemente o trabalho aumenta (mais subsidiárias, mais obrigações acessórias) sem ajuste de preço.\n\n**3. Cláusula de inadimplência**\nGiven a inadimplência de 8% da própria Aladar com seus clientes, vale incluir cláusula de suspensão de serviços após 30 dias de atraso nos seus honorários.\n\n**4. SLA e responsabilidades**\nDefinir claramente prazo de entrega de obrigações acessórias (DCTF, EFD, DIRF) e penalidades por atraso que gere multa ao cliente.\n\n**5. Dados e confidencialidade**\nCom LGPD, revisar cláusulas de tratamento de dados financeiros do cliente é essencial.\n\nPosso redigir um checklist formal para apresentar ao sócio responsável pela negociação?" },

  // c7 — TechVision: Runway
  { id: "m19", conversationId: "c7", role: "user",      sentAt: "08:45", content: "A TechVision está com runway de 14 meses e burn de R$ 210k/mês. Quais cenários devemos apresentar para o board?" },
  { id: "m20", conversationId: "c7", role: "assistant", sentAt: "08:46", content: "Com caixa de R$ 2,94 mi e burn de R$ 210k, o runway de 14 meses se esgota por volta de maio/2026. Para o board, recomendo apresentar 3 cenários:\n\n**Cenário 1 — Série A captada (baseline)**\n- Meta: R$ 8 mi captados até out/2025\n- Premissa: runway estendido para 36+ meses\n- Burn esperado pós-captação: R$ 280–320k/mês (expansão de P&D e vendas)\n- MRR alvo para fechar rodada: R$ 80–100k (traction proof)\n\n**Cenário 2 — Captação parcial ou Bridge**\n- R$ 3–4 mi em nota conversível (bridge round)\n- Estende runway para ~24 meses\n- Permite atingir métricas para Série A em condições melhores\n- Dilui menos os fundadores no curto prazo\n\n**Cenário 3 — Default to profitability (conservador)**\n- Corte de burn para R$ 150k/mês (redução de headcount e cloud)\n- Foco em converter os 3 pilotos atuais em contratos pagos\n- Runway estendido para 19 meses sem captação\n- Estratégia de saída via M&A se MRR não atingir R$ 50k em 6 meses\n\n**Minha recomendação:** apresentar os 3 cenários e propor ao board um gatilho de decisão: se em 90 dias o MRR não atingir R$ 40k, acionar o Cenário 3 preventivamente.\n\nQuer que eu prepare os slides financeiros para a reunião?" },
  { id: "m21", conversationId: "c7", role: "user",      sentAt: "08:52", content: "Sim, prepare o roteiro dos slides. A reunião é na próxima semana." },
  { id: "m22", conversationId: "c7", role: "assistant", sentAt: "08:52", content: "Roteiro sugerido para a apresentação ao board — estimativa de 20–25 min:\n\n**Slide 1 — Situação atual (2 min)**\n- Caixa: R$ 2,94 mi · Burn: R$ 210k/mês · Runway: 14 meses\n- MRR atual: R$ 28k (+16% mês a mês)\n- Status da Série A: due diligence em andamento\n\n**Slide 2 — Evolução do burn e MRR (3 min)**\n- Gráfico: burn vs. receita dos últimos 6 meses\n- Destaque: receita crescendo, burn estável — Net Burn caindo\n\n**Slide 3 — Cenários de runway (5 min)**\n- Tabela comparativa dos 3 cenários\n- Gráfico de caixa projetado por cenário (waterfall)\n\n**Slide 4 — Traction e métricas para Série A (5 min)**\n- Pilotos ativos: 3 empresas de varejo\n- CAC estimado: R$ 14k · LTV projetado: R$ 85k · LTV/CAC: 6,1x\n- Gap para fechar rodada: MRR de R$ 28k → R$ 80k\n\n**Slide 5 — Plano de 90 dias e gatilhos de decisão (5 min)**\n- Milestones: 2 conversões de piloto em mai/25, 1 novo cliente em jun/25\n- Gatilho Cenário 3: se MRR < R$ 40k em 90 dias\n\n**Slide 6 — Pedido ao board (5 min)**\n- Aprovação para iniciar bridge round de R$ 2 mi se Série A atrasar > 60 dias\n- Autorização para contratar advisor de M&A (fee de sucesso)\n\nPosso montar o XLSX com os números base para você transferir para o deck?" },

  // c8 — Grupo Nexus: Consolidação
  { id: "m23", conversationId: "c8", role: "user",      sentAt: "09:00", content: "Preciso consolidar as demonstrações contábeis das três subsidiárias do Grupo Nexus. Como estruturar isso?" },
  { id: "m24", conversationId: "c8", role: "assistant", sentAt: "09:01", content: "A consolidação do Grupo Nexus envolve a holding mais as 3 subsidiárias (construção, logística e uma terceira). Para Lucro Real com holding, o processo segue CPC 36:\n\n**Etapas da consolidação:**\n\n**1. Coleta e padronização (semana 1)**\n- Exportar balancetes de todas as entidades no mesmo período\n- Padronizar Plano de Contas — as subsidiárias provavelmente usam planos distintos\n- Converter para a mesma moeda (aqui tudo BRL, mas verificar se há contratos em USD na logística)\n\n**2. Eliminações intercompany (semana 2)**\n- Eliminar receitas e despesas entre empresas do grupo (ex: serviços da holding cobrados das subsidiárias)\n- Eliminar dividendos intercompany\n- Eliminar saldos de contas a pagar/receber entre entidades\n\n**3. Ajuste de participação minoritária**\n- Se alguma subsidiária tem sócio externo, reconhecer participação dos não controladores no PL\n\n**4. Notas explicativas (semana 3)**\n- Dívida consolidada: R$ 12 mi · Vencimento: 2027\n- Pendências fiscais em aberto (valor e natureza)\n- Segmentos: construção vs. logística vs. holding\n\n**Ferramentas recomendadas:**\n- Excel com modelo de eliminações auditável (tabelas de referência cruzada)\n- Alternativamente, se o volume justificar, avaliar ERP com módulo de consolidação (Totvs, Senior)\n\nQual é o prazo para entrega das demonstrações consolidadas? Há auditoria externa envolvida?" },
];

export function getMessagesByConversationId(conversationId: string): Message[] {
  return MESSAGES.filter((m) => m.conversationId === conversationId);
}

export function getClientById(id: string): Client | undefined {
  return CLIENTS.find((c) => c.id === id);
}

export function getConversationsByClientId(clientId: string): Conversation[] {
  return CONVERSATIONS.filter((c) => c.clientId === clientId);
}

export function getFilesByClientId(clientId: string): ClientFile[] {
  return CLIENT_FILES.filter((f) => f.clientId === clientId);
}
