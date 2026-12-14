-- Terrenos em condomínio fechado de Passos/MG: duas categorias novas, com um valor de m² cada (padrão "media").
-- Levantamento de anúncios em 14/12/2026 (lista com links no app, aba Terreno de Parâmetros).
--   Condomínio padrão alto  = Vale Verde e das Nações:    8 anúncios, média simples R$ 2.454,90/m² -> 2.455,00
--   Condomínio padrão médio = Monte Belo e Vale Verde II: 8 anúncios, média simples R$ 1.688,17/m² -> 1.688,00
-- Rodar no SQL Editor do Supabase. Avaliações já salvas guardam o resultado calculado e não mudam.

alter table public.parametros_terreno drop constraint if exists parametros_terreno_categoria_check;
alter table public.parametros_terreno add constraint parametros_terreno_categoria_check
  check (categoria in ('central', 'perimetral', 'periferica', 'condominio_alto', 'condominio_medio'));

insert into public.parametros_terreno (categoria, padrao, valor_m2) values
  ('condominio_alto', 'media', 2455.00),
  ('condominio_medio', 'media', 1688.00)
on conflict (categoria, padrao) do update set valor_m2 = excluded.valor_m2;
