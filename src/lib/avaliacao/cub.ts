/** Referência do CUB/m² usado nos parâmetros (SINDUSCON-MG, onerado). Ver migration 0004. */
export const FONTE_CUB = "CUB/m² do SINDUSCON-MG de novembro/2026 (NBR 12.721:2006), mão de obra com encargos sociais onerados";

/** Projetos-padrão da tabela do SINDUSCON cuja média compõe cada padrão construtivo. */
export const PROJETOS_DO_PADRAO: Record<string, string> = {
  "Residencial Baixo": "R-1, PP-4, R-8 e PIS",
  "Residencial Normal": "R-1, PP-4, R-8 e R-16",
  "Residencial Alto": "R-1, R-8 e R-16",
  "Sala Comercial Normal": "CSL-8 e CSL-16",
  "Sala Comercial Alto": "CSL-8 e CSL-16",
  "Residencial Popular": "RP1Q",
  "Galpão Industrial": "GI",
};

/** Valores da tabela acima (migration 0004), para reconhecer a referência das avaliações já salvas. */
const VALORES_DA_FONTE: Record<string, number> = {
  "Residencial Baixo": 2249.16,
  "Residencial Normal": 2795.22,
  "Residencial Alto": 3437.82,
  "Sala Comercial Normal": 2924.24,
  "Sala Comercial Alto": 3240.67,
  "Residencial Popular": 2675.18,
  "Galpão Industrial": 1323.91,
};

/**
 * Referência do CUB de uma avaliação salva. As novas guardam o texto no resultado; nas anteriores,
 * reconhece pelo valor do m² usado (custo bruto ÷ área).
 */
export function referenciaCubSalva(
  padraoNome: string,
  areaM2: number,
  resultado: { referencia_cub?: string; valor_construcao_bruto: number }
): string {
  if (resultado.referencia_cub) return resultado.referencia_cub;
  const m2 = areaM2 > 0 ? resultado.valor_construcao_bruto / areaM2 : 0;
  const daFonte = VALORES_DA_FONTE[padraoNome];
  if (daFonte && Math.abs(m2 - daFonte) < 0.05) return descricaoFonteCub(padraoNome);
  const valor = m2.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return `CUB/m² do SINDUSCON-MG (NBR 12.721:2006), valor de ${valor}/m² adotado no aplicativo na data do cálculo.`;
}

export function descricaoFonteCub(padraoNome: string): string {
  const projetos = PROJETOS_DO_PADRAO[padraoNome];
  if (!projetos) return FONTE_CUB;
  return projetos.includes(" e ") || projetos.includes(",")
    ? `${FONTE_CUB}; média dos projetos ${projetos}.`
    : `${FONTE_CUB}; projeto ${projetos}.`;
}
