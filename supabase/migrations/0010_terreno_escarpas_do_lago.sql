-- Terrenos em Escarpas do Lago (Capitólio/MG): duas categorias (Máximo e Médio), média simples do R$/m²
-- dos anúncios de 22/12/2026. Máximo: 4 anúncios. Médio: 20 anúncios.
-- Valores já são de Capitólio: o app não aplica o índice do município nessas categorias.

alter table public.parametros_terreno drop constraint if exists parametros_terreno_categoria_check;
alter table public.parametros_terreno add constraint parametros_terreno_categoria_check
  check (categoria in ('central', 'perimetral', 'periferica', 'condominio_alto', 'condominio_medio', 'escarpas_maximo', 'escarpas_medio'));

insert into public.parametros_terreno (categoria, padrao, valor_m2) values
  ('escarpas_maximo', 'media', 1281.00),
  ('escarpas_medio', 'media', 541.00)
on conflict (categoria, padrao) do update set valor_m2 = excluded.valor_m2;
