-- Valores-base do m² de terreno em Passos/MG (central/perimetral/periférica × máxima/média/mínima)
-- substituídos pela pesquisa de mercado de dezembro/2026: anúncios de terrenos (fora de condomínio)
-- em classificados e imobiliárias, lista com links no app (Parâmetros → aba Terreno).
-- Para cada área: máxima = maior R$/m², média = média simples do R$/m², mínima = menor R$/m²
-- (preço pedido ÷ área), arredondados para o real.
--   central: 8 anúncios
--   perimetral: 12 anúncios
--   periferica: 16 anúncios
-- Rodar no SQL Editor do Supabase. Avaliações já salvas guardam o resultado calculado e não mudam.

insert into public.parametros_terreno (categoria, padrao, valor_m2) values
  ('central', 'maxima', 2167.00),
  ('central', 'media', 1373.00),
  ('central', 'minima', 727.00),
  ('perimetral', 'maxima', 1000.00),
  ('perimetral', 'media', 634.00),
  ('perimetral', 'minima', 250.00),
  ('periferica', 'maxima', 769.00),
  ('periferica', 'media', 527.00),
  ('periferica', 'minima', 306.00)
on conflict (categoria, padrao) do update set valor_m2 = excluded.valor_m2;
