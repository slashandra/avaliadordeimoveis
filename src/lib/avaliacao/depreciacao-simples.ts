import type { EstadoSimples } from "./tipos";

/**
 * Depreciação simplificada por estado de conservação (sem considerar a idade).
 *
 * Cada fator é a média simples dos fatores da tabela de Ross-Heidecke
 * (versão oficial, migration 0003) para as letras da faixa, nas idades de 0%
 * a 50% da vida útil (primeira metade da vida útil, o caso mais comum de
 * avaliação). A idade do imóvel não entra no cálculo.
 *
 *   NOVO       letra A em 0% ........................ 1,000 (nada a depreciar)
 *   BOM        letras B e C, média 0–50% ............ 0,821
 *   REGULAR    letras D e E, média 0–50% ............ 0,724
 *   REPAROS    letras F e G, média 0–50% ............ 0,476
 *   SEM_VALOR  letra I ............................... 0,000 (construção sem valor)
 */
export const FATOR_ESTADO_SIMPLES: Record<EstadoSimples, number> = {
  NOVO: 1,
  BOM: 0.821,
  REGULAR: 0.724,
  REPAROS: 0.476,
  SEM_VALOR: 0,
};

export const ROTULO_ESTADO_SIMPLES: Record<EstadoSimples, string> = {
  NOVO: "Novo",
  BOM: "Bom",
  REGULAR: "Regular",
  REPAROS: "Precisa de reparos",
  SEM_VALOR: "Sem valor",
};

export const JUSTIFICATIVA_ESTADO_SIMPLES: Record<EstadoSimples, string> = {
  NOVO: "imóvel novo, sem depreciação.",
  BOM: "média dos fatores de Ross-Heidecke das letras B e C (de novo a regular), nas idades de 0% a 50% da vida útil.",
  REGULAR: "média dos fatores de Ross-Heidecke das letras D e E (de regular a reparos simples), nas idades de 0% a 50% da vida útil.",
  REPAROS: "média dos fatores de Ross-Heidecke das letras F e G (de reparos simples a importantes), nas idades de 0% a 50% da vida útil.",
  SEM_VALOR: "construção sem valor econômico (letra I de Ross-Heidecke); considera-se apenas o terreno.",
};

export const LETRAS_ESTADO_SIMPLES: Record<EstadoSimples, string> = {
  NOVO: "A (0%)",
  BOM: "B e C",
  REGULAR: "D e E",
  REPAROS: "F e G",
  SEM_VALOR: "I",
};

export const ORDEM_ESTADOS_SIMPLES: EstadoSimples[] = ["NOVO", "BOM", "REGULAR", "REPAROS", "SEM_VALOR"];

const CODIGOS: EstadoSimples[] = ["NOVO", "BOM", "REGULAR", "REPAROS", "SEM_VALOR"];

export function ehEstadoSimples(codigo: string): codigo is EstadoSimples {
  return (CODIGOS as string[]).includes(codigo);
}
