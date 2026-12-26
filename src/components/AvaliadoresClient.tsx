"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export interface AvaliadorLinha {
  id: string;
  nome: string;
  masp: string | null;
  email: string;
  email_confirmado: boolean;
  aprovado: boolean;
  admin: boolean;
  criado_em: string;
}

export function AvaliadoresClient({ inicial }: { inicial: AvaliadorLinha[] }) {
  const [lista, setLista] = useState(inicial);
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  async function mudar(a: AvaliadorLinha) {
    if (a.aprovado && !confirm(`Bloquear o acesso de ${a.nome}? As avaliações dessa pessoa continuam guardadas.`)) return;
    setErro(null);
    setOcupado(a.id);
    const { error } = await createClient().rpc("definir_aprovacao", { alvo: a.id, liberar: !a.aprovado });
    setOcupado(null);
    if (error) {
      setErro("Não foi possível alterar o acesso. Tente de novo.");
      return;
    }
    setLista((l) => l.map((x) => (x.id === a.id ? { ...x, aprovado: !a.aprovado } : x)));
  }

  return (
    <>
      {erro && <p className="mb-4 text-sm text-red-700">{erro}</p>}
      <div className="card divide-y divide-ink/8">
        {lista.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-2">
                <p className="font-medium">{a.nome}</p>
                <span className={`badge ${a.aprovado ? "badge-concluida" : "badge-rascunho"}`}>
                  {a.admin ? "Responsável" : a.aprovado ? "Liberado" : "Aguardando"}
                </span>
              </div>
              <p className="break-words text-sm text-ink/50">
                {a.email}
                {a.masp ? ` · MASP ${a.masp}` : ""}
                {a.email_confirmado ? "" : " · e-mail ainda não confirmado"}
              </p>
            </div>
            {!a.admin && (
              <button
                onClick={() => mudar(a)}
                disabled={ocupado === a.id}
                className={a.aprovado ? "btn-secondary" : "btn-primary"}
              >
                {ocupado === a.id ? "..." : a.aprovado ? "Bloquear" : "Liberar"}
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
