import {
  ADDRESS_CITY,
  FOUNDED_YEAR,
  MAPS_PLACE_URL,
  PHONE_NUMBER,
  WEBSITE_URL,
  WHATSAPP_HREF,
  WHATSAPP_NUMBER,
} from "@/lib/business-info";
import { CATALOG_PRODUCTS } from "@/lib/products-info";
import { SERVICES } from "@/lib/services-info";

export const BRANDS = ["WEG", "Hércules", "Marathon", "Nova", "Mercosul"];

export const SAME_AS = [MAPS_PLACE_URL, WHATSAPP_HREF];

export const FAQ = [
  { q: "Quais marcas de motores a CR Mesquita vende?", a: `${BRANDS.join(", ")}.` },
  { q: "A CR Mesquita faz rebobinagem de motores?", a: "Sim. Em oficina própria, para motores e geradores de todas as potências e portes." },
  { q: "Onde fica a CR Mesquita?", a: `Em ${ADDRESS_CITY}, atuando desde ${FOUNDED_YEAR}.` },
];

export const contactInfo = {
  name: "CR Mesquita Motores Elétricos",
  phone: PHONE_NUMBER,
  whatsapp: WHATSAPP_NUMBER,
  whatsappUrl: WHATSAPP_HREF,
  city: ADDRESS_CITY,
  mapUrl: MAPS_PLACE_URL,
  website: WEBSITE_URL,
};

export const productList = CATALOG_PRODUCTS.map((p) => ({ name: p.title, description: p.description, specs: p.specs }));
export const serviceList = SERVICES.map((s) => ({ name: s.title, description: s.description }));

export const AGENT_TOOLS = [
  { name: "get_contact_info", description: "Telefone, WhatsApp e cidade da CR Mesquita.", run: () => contactInfo },
  { name: "list_products", description: "Lista motores e chaves de partida com especificações.", run: () => productList },
  { name: "list_services", description: "Lista os serviços oferecidos.", run: () => serviceList },
];

export function homepageMarkdown() {
  return `# CR Mesquita — Motores elétricos de alta performance

Venda de motores elétricos industriais, peças de reposição e serviços em ${ADDRESS_CITY}, desde ${FOUNDED_YEAR}.

Contato: ${PHONE_NUMBER} · WhatsApp ${WHATSAPP_NUMBER} (${WHATSAPP_HREF})

Marcas: ${BRANDS.join(", ")}.

## Produtos
${CATALOG_PRODUCTS.map((p) => `- **${p.title}**: ${p.specs.join("; ")}`).join("\n")}

## Serviços
${SERVICES.map((s) => `- **${s.title}**: ${s.description}`).join("\n")}

## Links
[Sobre](${WEBSITE_URL}/sobre) · [Contato](${WEBSITE_URL}/contato) · [Termos](${WEBSITE_URL}/termos) · [llms.txt](${WEBSITE_URL}/llms.txt)
`;
}
