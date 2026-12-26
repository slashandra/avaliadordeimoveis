/**
 * Lê um número digitado no padrão brasileiro e devolve no formato 1500.5 ("" se não houver número).
 * Aceita 1500 · 1.500 · 1.500,50 · 1500,50 · 1500.5 · R$ 150.000,00.
 */
export function lerNumero(texto: string): string {
  let x = texto.replace(/[^\d.,-]/g, "");
  if (!/\d/.test(x)) return "";
  const negativo = x.startsWith("-");
  x = x.replace(/-/g, "");
  if (x.includes(".") && x.includes(",")) {
    const decimal = x.lastIndexOf(".") > x.lastIndexOf(",") ? "." : ",";
    x = x.split(decimal === "." ? "," : ".").join("").replace(decimal, ".");
  } else if (x.split(".").length > 2 || /^[1-9]\d{0,2}\.\d{3}$/.test(x)) {
    x = x.split(".").join("");
  } else if (x.split(",").length > 2) {
    x = x.split(",").join("");
  } else {
    x = x.replace(",", ".");
  }
  const n = parseFloat(x);
  return Number.isFinite(n) ? String(negativo ? -n : n) : "";
}

/** Mostra o valor guardado (1500.5) no padrão brasileiro (1.500,5). */
export function mostrarNumero(valor: string, casasMinimas = 0): string {
  if (valor === "") return "";
  const n = Number(valor);
  if (!Number.isFinite(n)) return "";
  return n.toLocaleString("pt-BR", { minimumFractionDigits: casasMinimas, maximumFractionDigits: 4 });
}
