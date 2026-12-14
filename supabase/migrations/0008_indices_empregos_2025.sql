-- Índices dos municípios recalculados com empregos formais de 2025 (RAIS 2025, Ministério do Trabalho e Emprego,
-- tabela municipal de estoque de vínculos em 31/12). PIB 2023, população 2026 e salário médio 2024 (IBGE) não mudaram;
-- a RAIS 2025 não publica salário por município. Das 19 cidades, só duas mudam de faixa (arredondamento de 0,05 em 0,05).
-- Rodar no SQL Editor do Supabase. Avaliações já salvas guardam o resultado calculado e não mudam.
update public.cidades set indice = 0.75 where nome = 'Ibiraci';
update public.cidades set indice = 0.70 where nome = 'São João Batista do Glória';
