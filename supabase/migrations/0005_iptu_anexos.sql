-- Anexo do IPTU do contribuinte: bucket PRIVADO (contém dados pessoais), cada avaliador
-- enxerga só os próprios arquivos (pasta com o id do usuário). Rodar no SQL Editor do Supabase.
insert into storage.buckets (id, name, public)
values ('iptu-anexos', 'iptu-anexos', false)
on conflict (id) do nothing;

create policy "avaliador envia iptu"
  on storage.objects for insert
  with check (bucket_id = 'iptu-anexos' and auth.role() = 'authenticated'
              and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avaliador le o proprio iptu"
  on storage.objects for select
  using (bucket_id = 'iptu-anexos' and auth.role() = 'authenticated'
         and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avaliador remove o proprio iptu"
  on storage.objects for delete
  using (bucket_id = 'iptu-anexos' and auth.role() = 'authenticated'
         and (storage.foldername(name))[1] = auth.uid()::text);
