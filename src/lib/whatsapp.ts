import { business, whatsappMessages } from "../content/siteConfig";

/** Link wa.me com a mensagem codificada. Sem número, o WhatsApp abre para escolher o contato. */
export function whatsappLink(message: string = whatsappMessages.general): string {
  const digits = business.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

/** Troca {chaves} de um modelo de texto pelos valores. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** "2027-08-15" → "15/08/2027", sem passar por Date (evita erro de fuso). */
export function formatDateBR(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
