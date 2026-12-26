-- Parte 1 (rodar ANTES de publicar o app): liberação de contas pelo responsável.
-- Quem já tinha confirmado o e-mail continua liberado. Conta nova nasce bloqueada.
begin;

alter table public.avaliadores
  add column if not exists aprovado boolean not null default false,
  add column if not exists admin boolean not null default false;

update public.avaliadores a set aprovado = true
  from auth.users u where u.id = a.id and u.email_confirmed_at is not null;
update public.avaliadores a set admin = true
  from auth.users u where u.id = a.id and lower(u.email) = 'gustavo.padua@fazenda.mg.gov.br';

-- O perfil é criado pelo gatilho do cadastro; o próprio usuário não pode se liberar nem virar responsável.
drop policy if exists "avaliador cria o próprio perfil" on public.avaliadores;
drop policy if exists "avaliador edita o próprio perfil" on public.avaliadores;
revoke insert, update, delete, truncate on public.avaliadores from anon, authenticated;

create or replace function public.eh_aprovado() returns boolean
  language sql stable security definer set search_path = '' as
$$ select coalesce((select a.aprovado from public.avaliadores a where a.id = (select auth.uid())), false) $$;

create or replace function public.eh_responsavel() returns boolean
  language sql stable security definer set search_path = '' as
$$ select coalesce((select a.aprovado and a.admin from public.avaliadores a where a.id = (select auth.uid())), false) $$;

create or replace function public.listar_avaliadores()
  returns table (id uuid, nome text, masp text, email text, email_confirmado boolean, aprovado boolean, admin boolean, criado_em timestamptz)
  language sql stable security definer set search_path = '' as
$$
  select a.id, a.nome, a.masp, u.email::text, u.email_confirmed_at is not null, a.aprovado, a.admin, a.created_at
  from public.avaliadores a join auth.users u on u.id = a.id
  where public.eh_responsavel()
  order by a.aprovado, a.nome
$$;

create or replace function public.definir_aprovacao(alvo uuid, liberar boolean) returns void
  language plpgsql security definer set search_path = '' as
$$
begin
  if not public.eh_responsavel() then raise exception 'sem permissão'; end if;
  update public.avaliadores set aprovado = liberar where id = alvo and not admin;
end
$$;

revoke execute on function public.eh_aprovado(), public.eh_responsavel(), public.listar_avaliadores(), public.definir_aprovacao(uuid, boolean) from public, anon;
grant execute on function public.eh_aprovado(), public.eh_responsavel(), public.listar_avaliadores(), public.definir_aprovacao(uuid, boolean) to authenticated;

-- Dados só para quem está liberado.
alter policy "avaliador gerencia as próprias avaliações" on public.avaliacoes to authenticated
  using ((select auth.uid()) = avaliador_id and (select public.eh_aprovado()))
  with check ((select auth.uid()) = avaliador_id and (select public.eh_aprovado()));
alter policy "avaliador gerencia os próprios clientes" on public.clientes to authenticated
  using ((select auth.uid()) = avaliador_id and (select public.eh_aprovado()))
  with check ((select auth.uid()) = avaliador_id and (select public.eh_aprovado()));
alter policy "autenticados leem cidades" on public.cidades to authenticated using ((select public.eh_aprovado()));
alter policy "autenticados leem parametros_terreno" on public.parametros_terreno to authenticated using ((select public.eh_aprovado()));
alter policy "autenticados leem padroes_construtivos" on public.padroes_construtivos to authenticated using ((select public.eh_aprovado()));
alter policy "autenticados leem tipos_construcao" on public.tipos_construcao to authenticated using ((select public.eh_aprovado()));
alter policy "autenticados leem ross_heidecke_fatores" on public.ross_heidecke_fatores to authenticated using ((select public.eh_aprovado()));
alter policy "avaliador envia iptu" on storage.objects to authenticated
  with check (bucket_id = 'iptu-anexos' and (storage.foldername(name))[1] = (select auth.uid())::text and (select public.eh_aprovado()));
alter policy "avaliador le o proprio iptu" on storage.objects to authenticated
  using (bucket_id = 'iptu-anexos' and (storage.foldername(name))[1] = (select auth.uid())::text and (select public.eh_aprovado()));

commit;
