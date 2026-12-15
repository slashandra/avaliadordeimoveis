/** Limite do arquivo do IPTU depois da redução (PDF não é reduzido). */
export const LIMITE_IPTU_MB = 5;

/**
 * Reduz uma imagem no navegador antes do envio: no máximo `ladoMax` px no maior
 * lado, em JPEG. Uma foto de celular de 5–10 MB costuma cair para 200–400 KB.
 * Se não for imagem ou algo falhar, devolve o arquivo original.
 */
export async function reduzirImagem(arquivo: File, ladoMax = 1600, qualidade = 0.8): Promise<File> {
  if (!arquivo.type.startsWith("image/") || arquivo.type === "image/gif") return arquivo;
  try {
    const bitmap = await createImageBitmap(arquivo);
    const escala = Math.min(1, ladoMax / Math.max(bitmap.width, bitmap.height));
    const largura = Math.round(bitmap.width * escala);
    const altura = Math.round(bitmap.height * escala);
    const canvas = document.createElement("canvas");
    canvas.width = largura;
    canvas.height = altura;
    const ctx = canvas.getContext("2d");
    if (!ctx) return arquivo;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, largura, altura);
    ctx.drawImage(bitmap, 0, 0, largura, altura);
    bitmap.close?.();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", qualidade));
    if (!blob || blob.size >= arquivo.size) return arquivo;
    const nome = arquivo.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], nome, { type: "image/jpeg" });
  } catch {
    return arquivo;
  }
}

/** Caminho do arquivo dentro do bucket de fotos, a partir da URL pública salva na avaliação. */
export function caminhoDaFoto(url: string | null | undefined): string | null {
  if (!url) return null;
  const marca = "/fotos-imoveis/";
  const i = url.indexOf(marca);
  return i === -1 ? null : decodeURIComponent(url.slice(i + marca.length).split("?")[0]);
}
