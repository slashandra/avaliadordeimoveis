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

export function descricaoFonteCub(padraoNome: string): string {
  const projetos = PROJETOS_DO_PADRAO[padraoNome];
  if (!projetos) return FONTE_CUB;
  return projetos.includes(" e ") || projetos.includes(",")
    ? `${FONTE_CUB}; média dos projetos ${projetos}.`
    : `${FONTE_CUB}; projeto ${projetos}.`;
}
