import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * Rota legada do protocolo V1 (Transferência Kevin) — descontinuada.
 * O pareamento oficial (protocolo V2, códigos KVN) vive no Modo Deus,
 * aba "Sistema Kevin" (/dev). Redirecionar evita que um código KVN
 * seja inserido por engano nesta tela V1 e invalidado sem sucesso.
 * Os servidores/funções V1 permanecem intactos; só a rota foi desativada.
 */
export const Route = createFileRoute("/_authenticated/transferencia")({
  head: () => ({
    meta: [
      { title: "Transferência — Ecossistema Kevin" },
      {
        name: "description",
        content:
          "O pareamento agora é feito no Modo Deus, aba Sistema Kevin (protocolo V2).",
      },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/dev" });
  },
  component: () => null,
});
