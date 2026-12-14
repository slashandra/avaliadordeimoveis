/**
 * Pesquisa de mercado de terrenos em Passos/MG (fora de condomínio), levantada em dezembro/2026 em
 * classificados e sites de imobiliárias. R$/m² = preço pedido ÷ área do anúncio (oferta, não fechamento).
 * Classificação dos bairros em central/perimetral/periférica revisada pela equipe da AF/Passos.
 * Valores-base gravados em parametros_terreno (migration 0009), arredondados para o real:
 *   máxima = maior R$/m² · média = média simples do R$/m² · mínima = menor R$/m² — de cada área.
 */
import type { ReferenciaCondominio } from "./referencias-condominios";

export type ReferenciaTerreno = ReferenciaCondominio & { obs?: string };

export const DATA_LEVANTAMENTO_TERRENOS = "dezembro/2026";

export const REFERENCIAS_TERRENO_CENTRAL: ReferenciaTerreno[] = [
  { condominio: "Centro — Rua Cel. João de Barros", imobiliaria: "Viva Real", area_m2: 240, valor: 280000, url: "https://www.vivareal.com.br/venda/minas-gerais/passos/bairros/centro/rua-coronel-joao-de-barros/lote-terreno_residencial/", obs: "Uma página do portal já o mostra como indisponível" },
  { condominio: "Centro — Rua Dep. Lourenço de Andrade — LEILÃO", imobiliaria: "Nestoria", area_m2: 275, valor: 200000, url: "https://www.nestoria.com.br/passos/terreno/venda", obs: "Imóvel de leilão: tende a ficar abaixo do mercado" },
  { condominio: "Centro — Lote 8 m de frente, pronto p/ construir", imobiliaria: "Costa e Silva Imóveis", area_m2: 220, valor: 430000, url: "https://costaesilvaimoveis.com.br/imovel/a/1248", obs: "Conferir se o link é deste lote" },
  { condominio: "Centro — Rua Bernardino Vieira, perto da Av. Arouca — resid./comercial", imobiliaria: "Odair Oliveira Imóveis", area_m2: 500, valor: 440000, url: "https://www.odairoliveiraimoveis.com.br/imovel/venda/terreno/passos-mg/centro/terreno-de-500m---a-venda-no-bairro-centro---passos---mg/542905" },
  { condominio: "Centro — Rua Dep. Lourenço de Andrade — murado", imobiliaria: "Deltha Negócios Imobiliários", area_m2: 300, valor: 650000, url: "https://www.delthanegociosimobiliarios.com.br/imovel/venda/terreno/passos-mg/centro/lote-a-venda--centro--passos---mg-rua-deputado-lourenco-de-andrade/817096" },
  { condominio: "Centro — Rua Oliveira — residencial", imobiliaria: "Viva Real", area_m2: 394, valor: 598000, url: "https://www.vivareal.com.br/venda/minas-gerais/passos/bairros/centro/lote-terreno_residencial/", obs: "Link é a lista de anúncios" },
  { condominio: "Centro — Travessa Joaquim Getúlio, 81", imobiliaria: "Imovelweb / Mitula", area_m2: 778, valor: 980000, url: "https://www.imovelweb.com.br/terrenos-venda-passos-mg.html", obs: "Outro anúncio do mesmo endereço pede R$ 440.000 — conferir" },
  { condominio: "Centro — Terreno central", imobiliaria: "Imovelweb", area_m2: 442, valor: 580000, url: "https://www.imovelweb.com.br/terrenos-venda-passos-mg.html", obs: "Link é a lista de anúncios" },
];

export const REFERENCIAS_TERRENO_PERIMETRAL: ReferenciaTerreno[] = [
  { condominio: "Penha — Lote", imobiliaria: "MGF Imóveis", area_m2: 200, valor: 110000, url: "https://www.mgfimoveis.com.br/venda/imoveis/mg-passos-penha" },
  { condominio: "Penha — Terreno", imobiliaria: "Imovelweb", area_m2: 493, valor: 440000, url: "https://www.imovelweb.com.br/terrenos-venda-passos-mg-ordem-precio-menor.html", obs: "Link é a lista de anúncios" },
  { condominio: "Coimbras — Lote", imobiliaria: "MGF Imóveis", area_m2: 705, valor: 300000, url: "https://www.mgfimoveis.com.br/venda/terreno-lote/mg-passos", obs: "Link é a lista de anúncios" },
  { condominio: "São Francisco — Rua Indiana", imobiliaria: "Wimoveis", area_m2: 224, valor: 105000, url: "https://www.wimoveis.com.br/venda/terrenos/mg/passos", obs: "Link é a lista de anúncios" },
  { condominio: "São Francisco — Lote", imobiliaria: "Wimoveis", area_m2: 500, valor: 125000, url: "https://www.wimoveis.com.br/venda/terrenos/mg/passos", obs: "Link é a lista de anúncios" },
  { condominio: "Jardim Colégio de Passos — 2 lotes de 360 m²", imobiliaria: "Telinveste", area_m2: 720, valor: 315000, url: "https://telinveste.com.br/imovel/1848/lote-a-venda-no-colegio-de-passos-" },
  { condominio: "Jardim Colégio de Passos — Lote 6x30, murado", imobiliaria: "Facilita Imóveis", area_m2: 180, valor: 110000, url: "https://facilitaimoveismg.com/imovel/terreno-lote-para-venda-em-jardim-colegio-de-passos-passos-mg/374" },
  { condominio: "Jardim Colégio de Passos — Lote murado", imobiliaria: "Facilita Imóveis", area_m2: 300, valor: 180000, url: "https://facilitaimoveismg.com/imovel/terreno-a-venda-no-bairro-jardim-colegio-de-passos-em-passos-mg/4301" },
  { condominio: "Jardim Colégio de Passos — Terreno", imobiliaria: "Meares Imóveis", area_m2: 270, valor: 226000, url: "https://www.mearesimoveis.com.br/780/imoveis/venda-terreno-jardim-colegio-de-passos-passos-mg" },
  { condominio: "Jardim Colégio de Passos / Bela Vista — Lote 10x25, pronto p/ construir", imobiliaria: "Facilita Imóveis", area_m2: 250, valor: 180000, url: "https://facilitaimoveismg.com/imovel/terreno-a-venda-em-passos-mg/3815", obs: "Bairro diverge entre fontes — conferir" },
  { condominio: "Jardim Líbano — Loteamento, uso resid./comercial", imobiliaria: "Telinveste", area_m2: 419.17, valor: 340000, url: "https://www.telinveste.com.br/imovel/5182/terreno--loteamento---jardim-libano" },
  { condominio: "Umuarama II — Lote c/ financiamento da construtora", imobiliaria: "Mercado Livre", area_m2: 250, valor: 250000, url: "https://imoveis.mercadolivre.com.br/terrenos/venda/minas-gerais/vendo-terreno-em-passos-mg", obs: "Preço com financiamento — pode estar acima do à vista" },
];

export const REFERENCIAS_TERRENO_PERIFERICA: ReferenciaTerreno[] = [
  { condominio: "Vila São José — Lote de esquina", imobiliaria: "Telinveste", area_m2: 552, valor: 325000, url: "https://telinveste.com.br/imovel/5915/lote-a-venda---vila-sao-josa" },
  { condominio: "Vila São José — Lote plano, rua asfaltada", imobiliaria: "Facilita Imóveis", area_m2: 360, valor: 110000, url: "https://facilitaimoveismg.com/imovel/terreno-a-venda-no-bairro-vila-sao-jose-em-passos-mg/3585" },
  { condominio: "Jardim Cidade — Terreno", imobiliaria: "Play Imóveis", area_m2: 226.09, valor: 160000, url: "https://www.playimoveispassos.com.br/imovel/venda/terreno/passos/jardim-cidade/terreno-a-venda-no-bairro-jardim-cidade-------passos-mg/681049" },
  { condominio: "Parque das Aroeiras — Terreno", imobiliaria: "Play Imóveis", area_m2: 200, valor: 140000, url: "https://www.playimoveispassos.com.br/imovel/venda/terreno/passos/parque-das-aroeiras/terreno-a-venda-no-bairro-parque-das-aroeiras---passos-mg/667352" },
  { condominio: "Parque das Aroeiras — Terreno", imobiliaria: "Meares Imóveis", area_m2: 204.24, valor: 125000, url: "https://www.mearesimoveis.com.br/753/imoveis/venda-terreno-parque-das-aroeiras-passos-mg" },
  { condominio: "Jardim Florença — Terreno", imobiliaria: "Play Imóveis", area_m2: 270, valor: 103950, url: "https://www.playimoveispassos.com.br/imovel/venda/terreno/passos/jardim-florenca/terreno-a-venda-no-bairro-jardim-florenca---passos-mg--/677556" },
  { condominio: "Jardim Florença — Lote", imobiliaria: "Play Imóveis", area_m2: 200, valor: 97000, url: "https://www.playimoveispassos.com.br/imovel/venda/terreno/passos/jardim-florenca/lote-a-venda-no-loteamento-jardim-florenca---passos-mg/745377" },
  { condominio: "Jardim Polivalente — Lote", imobiliaria: "Play Imóveis", area_m2: 200, valor: 95000, url: "https://www.playimoveispassos.com.br/imovel/venda/terreno/passos/jardim-polivalente/lote-a-venda--jardim-polivalente--passos---mg/794239" },
  { condominio: "Jardim Polivalente — Terreno", imobiliaria: "Meares Imóveis", area_m2: 250, valor: 120000, url: "https://www.mearesimoveis.com.br/1023/imoveis/venda-terreno-jardim-polivalente-passos-mg" },
  { condominio: "Villagio d'Itália — Terreno", imobiliaria: "Play Imóveis", area_m2: 250, valor: 140000, url: "https://www.playimoveispassos.com.br/imovel/venda/terreno/passos/villagio-d-italia/terreno-a-venda--villagio-d-italia--passos---mg/583521" },
  { condominio: "Villagio d'Itália — Lote escriturado", imobiliaria: "Telinveste", area_m2: 208, valor: 160000, url: "https://www.telinveste.com.br/imovel/4223/lote-no-villagio-ditalia" },
  { condominio: "Parque Tropical — Terreno", imobiliaria: "Play Imóveis", area_m2: 200, valor: 110000, url: "https://www.playimoveispassos.com.br/imovel/venda/terreno/passos/parque-tropical/terreno-a-venda-no-bairro-parque-tropical-----passos-mg/673696" },
  { condominio: "Parque Alvorada — Lote 10x25", imobiliaria: "Telinveste", area_m2: 250, valor: 130000, url: "https://telinveste.com.br/imovel/1662/lote---parque-alvorada" },
  { condominio: "Jardim Primavera II — Lote", imobiliaria: "Facilita Imóveis", area_m2: 200, valor: 110000, url: "https://facilitaimoveismg.com/imovel/terreno-a-venda-em-passos-mg/2352" },
  { condominio: "Jardim Satélite — 3 lotes — Rua Saturno", imobiliaria: "Facilita Imóveis", area_m2: 749, valor: 250000, url: "https://facilitaimoveismg.com/imovel/terreno-para-venda-em-jardim-satelite-passos-mg/370" },
  { condominio: "COHAB — Terreno", imobiliaria: "Wimoveis", area_m2: 206, valor: 84845, url: "https://www.wimoveis.com.br/venda/terrenos/mg/passos", obs: "Link é a lista de anúncios" },
];
