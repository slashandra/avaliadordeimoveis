export type CategoriaTerreno =
  | "central"
  | "perimetral"
  | "periferica"
  | "condominio_alto"
  | "condominio_medio"
  | "escarpas_maximo"
  | "escarpas_medio";

/** Condomínio fechado: um valor único de m² por categoria (padrão "media"). */
export const ehCondominio = (c: CategoriaTerreno) =>
  c === "condominio_alto" || c === "condominio_medio" || ehEscarpas(c);

/** Escarpas do Lago: valores pesquisados em Capitólio, sem índice do município. */
export const ehEscarpas = (c: CategoriaTerreno) => c === "escarpas_maximo" || c === "escarpas_medio";

export const ROTULO_CATEGORIA_TERRENO: Record<CategoriaTerreno, string> = {
  central: "Área central",
  perimetral: "Área perimetral",
  periferica: "Área periférica",
  condominio_alto: "Condomínio — alto",
  condominio_medio: "Condomínio — médio",
  escarpas_maximo: "Condomínio Escarpas do Lago — máximo",
  escarpas_medio: "Condomínio Escarpas do Lago — médio",
};
export type PadraoTerreno = "maxima" | "media" | "minima";
/** Estados da depreciação simplificada (sem idade). */
export type EstadoSimples = "NOVO" | "BOM" | "REGULAR" | "REPAROS" | "SEM_VALOR";
/** Letras A–I = avaliações antigas (Ross-Heidecke com idade); as demais = depreciação simplificada. */
export type EstadoConservacao =
  | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I"
  | EstadoSimples;

export interface ParametroTerreno {
  categoria: CategoriaTerreno;
  padrao: PadraoTerreno;
  valor_m2: number;
}

export interface PadraoConstrutivo {
  id: string;
  nome: string;
  tipo: "residencial" | "comercial" | "industrial";
  valor_m2: number;
}

export interface TipoConstrucao {
  id: string;
  nome: string;
  vida_util_anos: number;
}

export interface Cidade {
  id: string;
  nome: string;
  indice: number;
}

export interface FatorRossHeidecke {
  idade_pct: number;
  estado_conservacao: EstadoConservacao;
  fator: number;
}

export interface DadosTerreno {
  area_m2: number;
  categoria: CategoriaTerreno;
  padrao: PadraoTerreno;
}

export interface DadosConstrucao {
  area_m2: number;
  padrao_construtivo_id: string;
  /** Só nas avaliações antigas (depreciação por idade). */
  tipo_construcao_id?: string;
  /** Só nas avaliações antigas (depreciação por idade). */
  idade_anos?: number;
  estado_conservacao: EstadoConservacao;
}

/** Valores venais do IPTU apresentado pelo contribuinte (R$). Opcional. */
export interface DadosIptu {
  /** O analista declarou que o imóvel será avaliado sem IPTU (não há IPTU a apresentar). */
  sem_iptu?: boolean;
  valor_venal_terreno?: number;
  valor_venal_construcao?: number;
  /** Caminho do arquivo do IPTU no bucket privado `iptu-anexos`. */
  anexo_path?: string;
  anexo_nome?: string;
}

export interface DadosAvaliacaoUrbana {
  terreno: DadosTerreno;
  construcao: DadosConstrucao | null;
  iptu?: DadosIptu;
}

export type OrigemValor = "avaliacao" | "iptu";

export interface ResultadoAvaliacaoUrbana {
  valor_terreno: number;
  valor_m2_terreno_base: number;
  indice_cidade: number;
  valor_construcao_bruto: number;
  /** Fonte do CUB usada neste cálculo (as avaliações salvas antes de 25/12/2026 não têm). */
  referencia_cub?: string;
  idade_pct_calculada: number;
  idade_pct_arredondada: number;
  fator_depreciacao: number;
  valor_construcao_depreciado: number;
  valor_total: number;
  /** Valor do IPTU informado (se houver). */
  iptu_valor_terreno?: number | null;
  iptu_valor_construcao?: number | null;
  /** Maior entre a nossa avaliação e o IPTU, separadamente para terreno e construção. */
  valor_terreno_adotado?: number;
  valor_construcao_adotada?: number;
  origem_terreno?: OrigemValor;
  origem_construcao?: OrigemValor;
}
