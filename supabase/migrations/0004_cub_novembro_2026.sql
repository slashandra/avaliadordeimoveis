-- CUB/m² SINDUSCON-MG, novembro/2026 (NBR 12.721:2006), mão de obra com encargos sociais ONERADOS.
-- Fonte: tabela_cub_novembro_2026.pdf (emitida em 07/12/2026).
-- Cada padrão usa a MÉDIA SIMPLES dos projetos-padrão listados na tabela:
--   Residencial Baixo     = R-1 2.555,98 · PP-4 2.405,27 · R-8 2.265,94 · PIS 1.769,44      -> 2.249,16
--   Residencial Normal    = R-1 3.136,37 · PP-4 2.962,78 · R-8 2.575,15 · R-16 2.506,56     -> 2.795,22
--   Residencial Alto      = R-1 3.914,29 · R-8 3.161,06 · R-16 3.238,12                     -> 3.437,82
--   Sala Comercial Normal = CSL-8 2.500,36 · CSL-16 3.348,12                                -> 2.924,24
--   Sala Comercial Alto   = CSL-8 2.771,76 · CSL-16 3.709,58                                -> 3.240,67
--   Residencial Popular   = RP1Q 2.675,18
--   Galpão Industrial     = GI 1.323,91
-- Rodar no SQL Editor do Supabase. Avaliações já salvas guardam o resultado calculado e não mudam.

update public.padroes_construtivos set valor_m2 = 2249.16 where nome = 'Residencial Baixo';
update public.padroes_construtivos set valor_m2 = 2795.22 where nome = 'Residencial Normal';
update public.padroes_construtivos set valor_m2 = 3437.82 where nome = 'Residencial Alto';
update public.padroes_construtivos set nome = 'Sala Comercial Normal', valor_m2 = 2924.24 where nome = 'Comercial Normal';
update public.padroes_construtivos set nome = 'Sala Comercial Alto', valor_m2 = 3240.67 where nome = 'Comercial Alto';
update public.padroes_construtivos set valor_m2 = 2675.18 where nome = 'Residencial Popular';
update public.padroes_construtivos set valor_m2 = 1323.91 where nome = 'Galpão Industrial';
