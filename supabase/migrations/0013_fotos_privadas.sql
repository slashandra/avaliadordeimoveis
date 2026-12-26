-- Parte 2 (rodar DEPOIS de publicar o app que usa links temporários): fotos dos imóveis privadas.
-- Cada avaliador vê, envia e apaga só as fotos da própria pasta (o nome da pasta é o id do usuário).
begin;
drop policy if exists "fotos de imoveis sao publicas para leitura" on storage.objects;
drop policy if exists "avaliador envia fotos de imoveis" on storage.objects;
drop policy if exists "avaliador atualiza as proprias fotos" on storage.objects;
drop policy if exists "avaliador remove as proprias fotos" on storage.objects;

create policy "avaliador ve as proprias fotos" on storage.objects for select to authenticated
  using (bucket_id = 'fotos-imoveis' and (storage.foldername(name))[1] = (select auth.uid())::text and (select public.eh_aprovado()));
create policy "avaliador envia as proprias fotos" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos-imoveis' and (storage.foldername(name))[1] = (select auth.uid())::text and (select public.eh_aprovado()));
create policy "avaliador remove as proprias fotos" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos-imoveis' and (storage.foldername(name))[1] = (select auth.uid())::text and (select public.eh_aprovado()));

update storage.buckets set public = false where id = 'fotos-imoveis';
commit;
