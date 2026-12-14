-- Índices dos municípios (Passos = 1,00), proposta B aprovada em 13/12/2026.
-- Nota composta (média geométrica, pesos de 25%) em relação a Passos de: PIB municipal 2023 (IBGE),
-- população estimada 2026 (IBGE), empregos formais 2024 e salário médio mensal 2024 (IBGE, Cadastro Central de Empresas).
-- Índice = 0,5 + 0,5 × raiz(nota), arredondado de 0,05 em 0,05. Ver o Manual do Avaliador (seção Índice dos municípios).
-- Rodar no SQL Editor do Supabase. Avaliações já salvas guardam o resultado calculado e não mudam.

update public.cidades set indice = 1.00 where nome = 'Passos';
update public.cidades set indice = 0.85 where nome = 'Piumhi';
update public.cidades set indice = 0.75 where nome = 'Carmo do Rio Claro';
update public.cidades set indice = 0.75 where nome = 'Itaú de Minas';
update public.cidades set indice = 0.75 where nome = 'Alpinópolis';
update public.cidades set indice = 0.75 where nome = 'Cássia';
update public.cidades set indice = 0.70 where nome = 'Ibiraci';
update public.cidades set indice = 0.70 where nome = 'São José da Barra';
update public.cidades set indice = 0.70 where nome = 'Capitólio';
update public.cidades set indice = 0.70 where nome = 'São Roque de Minas';
update public.cidades set indice = 0.70 where nome = 'Delfinópolis';
update public.cidades set indice = 0.70 where nome = 'Pimenta';
update public.cidades set indice = 0.70 where nome = 'Conceição da Aparecida';
update public.cidades set indice = 0.65 where nome = 'Pratápolis';
update public.cidades set indice = 0.65 where nome = 'São João Batista do Glória';
update public.cidades set indice = 0.65 where nome = 'Capetinga';
update public.cidades set indice = 0.65 where nome = 'Claraval';
update public.cidades set indice = 0.60 where nome = 'Fortaleza de Minas';
update public.cidades set indice = 0.60 where nome = 'Vargem Bonita';
