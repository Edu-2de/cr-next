import type { Metadata } from "next";
import { InfoPage } from "@/components/agent/InfoPage";

export const metadata: Metadata = { title: "Termos de uso e privacidade", alternates: { canonical: "/termos" } };

export default function TermosPage() {
  return (
    <InfoPage title="Termos de uso e privacidade">
      <p>
        As informações deste site têm caráter informativo. Preços, prazos e disponibilidade de produtos e serviços são
        confirmados no orçamento.
      </p>
      <p>
        Os dados que você nos envia por telefone ou WhatsApp são usados apenas para atendimento e orçamento, e não são
        compartilhados com terceiros. Para solicitar a exclusão dos seus dados, fale conosco pelo WhatsApp ou telefone
        da página de contato.
      </p>
    </InfoPage>
  );
}
