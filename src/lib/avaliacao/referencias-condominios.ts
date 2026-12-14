/**
 * Levantamento de anúncios de terrenos em condomínio fechado de Passos/MG (coletado em 14/12/2026).
 * Valor pedido ÷ área do anúncio. São preços de oferta (não de fechamento) e cada anúncio foi aberto e
 * conferido na página da imobiliária. Anúncios idênticos de imobiliárias diferentes para o mesmo lote
 * (mesma área e mesmo preço) entram uma vez só. Os valores-base gravados em parametros_terreno
 * (migration 0007) são a média simples do R$/m² de cada grupo, arredondada para o real.
 */
export interface ReferenciaCondominio {
  condominio: string;
  imobiliaria: string;
  area_m2: number;
  valor: number;
  url: string;
}

export const DATA_LEVANTAMENTO_CONDOMINIOS = "14/12/2026";

export const REFERENCIAS_CONDOMINIO_ALTO: ReferenciaCondominio[] = [
  { condominio: "Vale Verde", imobiliaria: "Deltha Negócios Imobiliários", area_m2: 450, valor: 1200000, url: "https://www.delthanegociosimobiliarios.com.br/imovel/venda/terreno/passos-mg/condominio-vale-verde/lote-a-venda--condominio-vale-verde--passos---mg-com-450-metros/746216" },
  { condominio: "Vale Verde", imobiliaria: "Telinveste", area_m2: 450, valor: 1250000, url: "https://telinveste.com.br/imovel/3321/lote-no-condominio-vale-verde" },
  { condominio: "Vale Verde", imobiliaria: "Meares Imóveis (ref. 1950, área aprox.)", area_m2: 400, valor: 1200000, url: "https://www.mearesimoveis.com.br/1950/imoveis/venda-terreno-condominio-vale-verde-passos-mg" },
  { condominio: "Vale Verde", imobiliaria: "Meares Imóveis (ref. 1924)", area_m2: 596, valor: 1300000, url: "https://www.mearesimoveis.com.br/1924/imoveis/venda-terreno-condominio-vale-verde-passos-mg" },
  { condominio: "Nações", imobiliaria: "Odair Oliveira Negócios Imobiliários", area_m2: 450, valor: 1200000, url: "https://www.odairoliveiraimoveis.com.br/imovel/venda/terreno/passos-mg/condominio-das-nacoes/terreno-plano-de-450m-plano-no-condominio-das-nacoes--passos---mg/529336" },
  { condominio: "Nações", imobiliaria: "Meares Imóveis (ref. 1996, área aprox.)", area_m2: 450, valor: 948000, url: "https://www.mearesimoveis.com.br/1996/imoveis/venda-terreno-vila-rica-passos-mg" },
  { condominio: "Nações", imobiliaria: "Meares Imóveis (ref. 1976, área aprox.)", area_m2: 390, valor: 842000, url: "https://www.mearesimoveis.com.br/1976/imoveis/venda-terreno-vila-rica-passos-mg" },
  { condominio: "Nações", imobiliaria: "Meares Imóveis (ref. 1995, área aprox.)", area_m2: 480, valor: 999000, url: "https://www.mearesimoveis.com.br/1995/imoveis/venda-terreno-vila-rica-passos-mg" },
];

const MGF_MONTE_BELO = "https://www.mgfimoveis.com.br/buscar/imoveis/mg-passos-condominio-monte-belo";

export const REFERENCIAS_CONDOMINIO_MEDIO: ReferenciaCondominio[] = [
  { condominio: "Vale Verde II", imobiliaria: "Jorge Paiva Imóveis", area_m2: 484.63, valor: 530000, url: "https://www.jorgepaivaimoveis.com.br/imovel/7117" },
  { condominio: "Vale Verde II", imobiliaria: "Facilita Imóveis MG", area_m2: 484.63, valor: 540000, url: "https://facilitaimoveismg.com/imovel/terreno-a-venda-no-bairro-condominio-vale-verde-ii-em-passos-mg/3022" },
  { condominio: "Vale Verde II", imobiliaria: "Agnus Negócios Imobiliários", area_m2: 300, valor: 330000, url: "https://agnusnegociosimobiliarios.com.br/imovel/terreno-a-venda-no-bairro-vale-verde-ii-em-passos-mg/133" },
  { condominio: "Vale Verde II", imobiliaria: "DL Consultoria Imobiliária (ref. 5397)", area_m2: 414, valor: 725000, url: "https://www.dlimobiliaria.com.br/imovel/5397/terreno-a-venda-condominio-vale-verde-ii-passos---mg" },
  { condominio: "Vale Verde II", imobiliaria: "DL Consultoria Imobiliária (ref. 5396)", area_m2: 415, valor: 727000, url: "https://www.dlimobiliaria.com.br/imovel/5396/terreno-a-venda-condominio-vale-verde-ii-passos---mg" },
  { condominio: "Monte Belo", imobiliaria: "MGF Imóveis (lote de 360 m²)", area_m2: 360, valor: 840000, url: MGF_MONTE_BELO },
  { condominio: "Monte Belo", imobiliaria: "MGF Imóveis (lote de 360 m²)", area_m2: 360, valor: 790000, url: MGF_MONTE_BELO },
  { condominio: "Monte Belo", imobiliaria: "MGF Imóveis (lote de 300 m²)", area_m2: 300, valor: 650000, url: MGF_MONTE_BELO },
];

export function mediaPorM2(refs: ReferenciaCondominio[]): number {
  return refs.reduce((s, r) => s + r.valor / r.area_m2, 0) / refs.length;
}
