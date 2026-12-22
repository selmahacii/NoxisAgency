export const CONTACT_EMAIL = "selmaahacii@gmail.com";
export const CONTACT_WHATSAPP = "213780125700";
export const CONTACT_PHONE = "+213 780 12 57 00";
export const SOCIAL = {
  instagram: "https://www.instagram.com/noxistudioo",
  tiktok: "https://www.tiktok.com/@noxistudioo",
  linkedin: "https://www.linkedin.com/company/noxisstudio",
};

/** Liens d'envoi d'une demande : le visiteur l'envoie depuis sa messagerie, sans serveur. */
export function contactLinks(subject: string, fields: Record<string, string>) {
  const body = Object.entries(fields)
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label} : ${value.trim()}`)
    .join("\n");

  return {
    email: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    whatsapp: `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(`${subject}\n${body}`)}`,
  };
}
