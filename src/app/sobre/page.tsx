import type { Metadata } from "next";
import { InfoPage } from "@/components/agent/InfoPage";
import { ADDRESS_CITY, FOUNDED_YEAR } from "@/lib/business-info";
import { BRANDS } from "@/lib/agent-data";

export const metadata: Metadata = { title: "Sobre", alternates: { canonical: "/sobre" } };

export default function SobrePage() {
  return (
    <InfoPage title="Sobre a CR Mesquita">
      <p>
        A CR Mesquita &amp; Cia Ltda. atua desde {FOUNDED_YEAR} em {ADDRESS_CITY}, com venda de motores elétricos
        industriais, peças de reposição, manutenção, rebobinagem e assistência técnica.
      </p>
      <p>
        Mantemos estoque e pronta entrega de motores das marcas {BRANDS.join(", ")}, além de oficina própria para
        diagnóstico, reforma e recuperação de motores e geradores de todas as potências.
      </p>
      <p>
        <a className="underline" href="/contato">Fale com a gente</a>
      </p>
    </InfoPage>
  );
}
