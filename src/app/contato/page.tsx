import type { Metadata } from "next";
import { InfoPage } from "@/components/agent/InfoPage";
import { ADDRESS_CITY, MAPS_PLACE_URL, PHONE_HREF, PHONE_NUMBER, WHATSAPP_HREF, WHATSAPP_NUMBER } from "@/lib/business-info";

export const metadata: Metadata = { title: "Contato", alternates: { canonical: "/contato" } };

export default function ContatoPage() {
  return (
    <InfoPage title="Contato">
      <p>
        Telefone: <a className="underline" href={PHONE_HREF}>{PHONE_NUMBER}</a>
      </p>
      <p>
        WhatsApp: <a className="underline" href={WHATSAPP_HREF}>{WHATSAPP_NUMBER}</a>
      </p>
      <p>
        {ADDRESS_CITY} — <a className="underline" href={MAPS_PLACE_URL}>ver no Google Maps</a>
      </p>
    </InfoPage>
  );
}
