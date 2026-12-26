import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { NavHeader } from "@/components/NavHeader";
import { AvaliadoresClient, type AvaliadorLinha } from "@/components/AvaliadoresClient";

export const dynamic = "force-dynamic";

export default async function AvaliadoresPage() {
  const supabase = createClient();
  const { data } = await supabase.rpc("listar_avaliadores");
  const lista = (data ?? []) as AvaliadorLinha[];
  if (lista.length === 0) notFound();

  return (
    <>
      <NavHeader />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="mb-1 text-3xl">Avaliadores</h1>
        <p className="mb-8 text-sm text-ink/60">
          Libere quem pode usar o aplicativo. Quem está bloqueado não vê nem cria avaliações; nada é apagado.
        </p>
        <AvaliadoresClient inicial={lista} />
      </main>
    </>
  );
}
