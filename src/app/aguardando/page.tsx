import { BotaoSair } from "@/components/BotaoSair";

export default function AguardandoPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6 py-12">
      <span className="eyebrow mb-2">Avaliador de Imóveis</span>
      <h1 className="mb-3 text-3xl">Aguardando liberação</h1>
      <p className="mb-6 text-sm text-ink/60">
        Seu cadastro foi recebido. O responsável pelo aplicativo precisa liberar o acesso; depois disso, é só
        recarregar esta página.
      </p>
      <BotaoSair />
    </main>
  );
}
