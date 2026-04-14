// Keyword-matched financial responses
const RESPONSES: { keywords: string[]; response: string }[] = [
  {
    keywords: ["margem", "bruta", "lucro bruto"],
    response: `A margem bruta é um dos indicadores mais relevantes para avaliar a eficiência operacional do negócio.

Com base nos dados disponíveis, recomendo observar três vetores principais:

**1. Composição do custo dos serviços (CPV/CMV)**
Identificar quais componentes mais pesam no custo — pessoal, insumos, terceiros — permite priorizar onde uma redução de 1–2% gera maior impacto no resultado final.

**2. Tendência histórica**
Uma margem bruta estável ou crescente em um contexto de aumento de receita indica escala eficiente. Quedas pontuais podem refletir sazonalidade ou variação de mix de produtos/serviços.

**3. Benchmarking setorial**
Comparar com empresas do mesmo segmento e porte ajuda a entender se a margem atual é competitiva ou há espaço de melhoria estrutural.

Deseja que eu aprofunde algum desses pontos com os dados deste cliente?`,
  },
  {
    keywords: ["fluxo de caixa", "fluxo", "caixa", "liquidez"],
    response: `O fluxo de caixa é o termômetro real da saúde financeira — mais do que o resultado contábil, ele mostra a capacidade do negócio de honrar seus compromissos.

Alguns pontos que merecem atenção na análise:

**Ciclo financeiro**
O prazo médio de recebimento versus o prazo médio de pagamento define se o negócio financia os clientes ou é financiado pelos fornecedores. Um ciclo positivo (recebe antes de pagar) é estruturalmente saudável.

**Sazonalidade**
Negócios com receita concentrada em determinados meses precisam de reserva de caixa equivalente a 1,5–2 meses de despesa operacional para atravessar os períodos de menor entrada.

**Capital de giro**
Crescimento acelerado de receita pode, paradoxalmente, pressionar o caixa se o prazo de recebimento for longo. É importante monitorar a necessidade de capital de giro (NCG) em paralelo com o crescimento.

Quer que eu projete um cenário de caixa para os próximos meses?`,
  },
  {
    keywords: ["imposto", "tribut", "regime", "simples", "presumido", "lucro real", "fiscal"],
    response: `A escolha e gestão do regime tributário é uma das alavancas mais diretas de otimização financeira para empresas brasileiras.

**Comparativo dos principais regimes:**

| Regime | Vantagens | Limitações |
|---|---|---|
| Simples Nacional | Baixa burocracia, guia unificado | Teto de R$ 4,8 mi/ano; alíquota pode ser alta em faixas superiores |
| Lucro Presumido | Previsibilidade da carga; menos obrigações que LR | Não captura créditos de PIS/COFINS sobre compras |
| Lucro Real | Aproveita créditos; melhor para margens baixas | Alta complexidade; ECD, ECF, SPED |

A decisão ideal depende da margem bruta real, do volume de compras tributáveis e da projeção de receita para os próximos 12 meses.

Posso montar uma simulação comparativa com os dados deste cliente se quiser.`,
  },
  {
    keywords: ["dívida", "endividamento", "financiamento", "banco", "empréstimo", "crédito"],
    response: `A análise do endividamento deve sempre considerar não apenas o volume da dívida, mas sua estrutura e capacidade de cobertura pelo negócio.

**Indicadores-chave a monitorar:**

**Cobertura da dívida (DSCR)**
Razão entre o EBITDA e o serviço da dívida (principal + juros). Um DSCR abaixo de 1,2x sinaliza risco de insolvência em cenários de queda de receita.

**Perfil do vencimento**
Dívidas concentradas no curto prazo (< 12 meses) exigem refinanciamento ou geração de caixa suficiente — ambos com incerteza. O ideal é alongar o perfil para o médio/longo prazo.

**Custo médio da dívida**
Comparar o custo efetivo (CDI + spread, ou taxa fixa) com o retorno sobre o capital investido (ROIC) do negócio. Se o custo da dívida supera o ROIC, a alavancagem destrói valor.

Deseja uma análise de capacidade de pagamento com base nos dados disponíveis?`,
  },
  {
    keywords: ["inadimplência", "recebível", "cobrança", "atraso", "cliente"],
    response: `A inadimplência impacta diretamente o capital de giro e o resultado líquido — cada ponto percentual não recebido precisa ser compensado com aumento de receita ou redução de custos.

**Estratégias de redução eficazes:**

**Régua de cobrança automatizada**
Notificações pré-vencimento (D-5, D-2), no vencimento e pós-vencimento (D+3, D+7, D+15, D+30). Ferramentas como Asaas, Iugu ou Pagar.me automatizam esse fluxo com custo baixo.

**Débito automático como padrão**
Migrar recebimentos recorrentes de boleto para débito automático reduz inadimplência em 60–70% nesse grupo — o esquecimento é a principal causa de atraso.

**Segmentação dos inadimplentes**
Quem paga com atraso recorrente tem perfil diferente de quem parou de pagar. O primeiro precisa de automação; o segundo, de ação de relacionamento ou negociação antes da cobrança judicial.

**PCLD (Provisão para Créditos de Liquidação Duvidosa)**
Formalizar a provisão melhora a transparência do resultado e evita surpresas no balanço.`,
  },
  {
    keywords: ["balanço", "patrimonial", "ativo", "passivo", "patrimônio"],
    response: `O balanço patrimonial é a fotografia financeira do negócio em um determinado momento — entender sua estrutura é fundamental para decisões de investimento e crédito.

**Pontos de atenção na leitura do balanço:**

**Liquidez corrente (AC / PC)**
Acima de 1,0 indica que o negócio consegue honrar seus compromissos de curto prazo. Abaixo de 1,0 é sinal de alerta; acima de 2,0 pode indicar capital ocioso.

**Estrutura de capital**
A proporção entre capital próprio (PL) e capital de terceiros (passivo total) define o grau de alavancagem. Um índice de endividamento acima de 70% merece análise do custo da dívida.

**Qualidade dos ativos**
Contas a receber antigas (> 90 dias) e estoques sem giro são ativos que, na prática, não se convertem em caixa com facilidade — precisam de ajuste na análise de liquidez real.

**Evolução comparativa**
Comparar dois ou três balanços consecutivos revela tendências que o snapshot isolado não mostra.

Quer que eu estruture uma análise vertical e horizontal com os dados disponíveis?`,
  },
  {
    keywords: ["dre", "resultado", "receita", "despesa", "ebitda"],
    response: `A Demonstração do Resultado (DRE) traduz a performance operacional do negócio em um período — é o filme, enquanto o balanço é a fotografia.

**Leitura em cascata:**

**Receita Bruta → Líquida**
Os impostos sobre a receita reduzem a receita bruta. Em regimes como Simples Nacional, essa dedução está embutida na alíquota; em Lucro Presumido e Real, é explícita (PIS, COFINS, ISS/ICMS).

**Lucro Bruto (Margem Bruta)**
Receita líquida menos custo dos serviços ou produtos. Indica a eficiência do modelo de negócio antes das despesas operacionais.

**EBITDA**
Resultado antes de juros, impostos, depreciação e amortização. É o indicador de geração de caixa operacional mais utilizado para valuation e comparações setoriais.

**Resultado Líquido**
A linha final após todas as despesas, juros e impostos sobre o lucro. É o que sobra para os sócios ou para reinvestimento.

Uma análise de alavancagem operacional — como o resultado varia diante de um crescimento de receita — pode ser muito útil para o planejamento. Deseja?`,
  },
  {
    keywords: ["crescimento", "expansão", "projeção", "meta", "2025", "2026"],
    response: `Projeções financeiras são ferramentas de tomada de decisão — não previsões do futuro, mas cenários que permitem antecipar riscos e calibrar metas.

**Estrutura de uma projeção robusta:**

**3 cenários obrigatórios**
Conservador (premissas mais pessimistas, útil para stress test), base (melhor estimativa com dados atuais) e otimista (se as principais apostas se confirmarem). A diferença entre conservador e otimista mostra a faixa de incerteza real.

**Premissas explícitas e auditáveis**
Cada linha do modelo deve ter uma premissa documentada: crescimento de receita baseado em quê? Taxa de churn estimada como? Isso facilita a revisão quando os resultados divergem.

**Indicadores-gatilho**
Definir métricas que, se não atingidas em determinado prazo, acionam um plano de contingência — corte de custos, captação ou revisão de estratégia.

**Revisão mensal**
Comparar realizado vs. projetado mensalmente, atualizar premissas e comunicar desvios aos sócios com clareza.

Posso montar um modelo de projeção para este cliente com os dados disponíveis. Qual é o horizonte desejado — 12 ou 24 meses?`,
  },
];

const FALLBACK_RESPONSES = [
  `Com base no perfil financeiro deste cliente, posso oferecer uma análise mais aprofundada se você detalhar o aspecto específico que deseja avaliar.

De forma geral, os principais vetores de atenção em qualquer análise financeira são:

**Rentabilidade** — A empresa gera retorno adequado sobre o capital investido? Margem líquida, EBITDA e ROIC são os indicadores centrais.

**Liquidez** — O negócio consegue honrar seus compromissos de curto prazo sem pressionar o caixa? O ciclo financeiro e o capital de giro precisam estar equilibrados.

**Endividamento** — A estrutura de capital é sustentável? O custo da dívida é inferior ao retorno gerado pelo negócio?

**Eficiência operacional** — Os custos estão sob controle e escalando abaixo da receita?

Qual dessas dimensões você gostaria de aprofundar?`,

  `Analisando o contexto financeiro deste cliente, há algumas perspectivas que merecem atenção estratégica.

O resultado financeiro de qualquer empresa é função de três variáveis fundamentais: **receita**, **custo** e **capital de giro**. Melhorias sustentáveis precisam atuar nas três frentes de forma coordenada — ganhos isolados de margem sem controle do caixa, por exemplo, podem criar uma ilusão de saúde financeira que não se confirma no longo prazo.

Para uma análise específica, me informe:
- Qual período ou competência deseja analisar?
- Há alguma decisão iminente que esta análise deve embasar (captação, renegociação, expansão)?
- Existem dados ou documentos recentes que devo considerar?

Com essas informações consigo ser muito mais preciso e útil na análise.`,

  `Boa pergunta. Para abordar este tema com profundidade, é importante contextualizar dentro da realidade financeira específica deste cliente.

No campo das finanças empresariais, raramente existe uma resposta única — a decisão correta depende sempre do regime tributário, do setor de atuação, da estrutura de capital e do momento do negócio.

Algumas perguntas que ajudam a calibrar a análise:

1. Qual é o horizonte de tempo desta decisão — curto prazo (< 12 meses) ou estratégico (1–3 anos)?
2. Há restrição de caixa que limita as opções disponíveis?
3. Existem covenants ou cláusulas contratuais que precisam ser respeitados?

Com base nas respostas, consigo estruturar uma análise mais direcionada e acionável. Pode detalhar um pouco mais o contexto?`,
];

export function getMockResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  for (const { keywords, response } of RESPONSES) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return response;
    }
  }

  // Return a random fallback
  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
}
