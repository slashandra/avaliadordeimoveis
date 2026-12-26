"use client";

import { useState } from "react";
import { lerNumero, mostrarNumero } from "@/lib/numero";

interface Props {
  /** Valor no formato 1500.5, ou "" quando vazio. */
  valor: string;
  aoMudar: (valor: string) => void;
  /** Dinheiro: mostra sempre os centavos ao sair do campo. */
  moeda?: boolean;
  disabled?: boolean;
  id?: string;
}

/** Campo numérico no padrão brasileiro: aceita ponto de milhar e formata ao sair. */
export function CampoNumero({ valor, aoMudar, moeda = false, disabled, id }: Props) {
  const [digitando, setDigitando] = useState<string | null>(null);
  return (
    <input
      id={id}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      disabled={disabled}
      value={digitando ?? mostrarNumero(valor, moeda ? 2 : 0)}
      onChange={(e) => {
        setDigitando(e.target.value);
        aoMudar(lerNumero(e.target.value));
      }}
      onBlur={() => setDigitando(null)}
      className="input disabled:opacity-50"
    />
  );
}
