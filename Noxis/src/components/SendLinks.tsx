import { useI18n } from "@/lib/i18n";

export function SendLinks({ links }: { links: { email: string; whatsapp: string } }) {
  const { tr } = useI18n();
  return (
    <div role="status" className="rounded-xl bg-accent p-5">
      <p className="font-medium">
        {tr({ fr: "Votre message est prêt. Envoyez-le avec :", ar: "رسالتكم جاهزة. أرسلوها عبر:" })}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={links.whatsapp} target="_blank" rel="noreferrer" className="btn">WhatsApp</a>
        <a href={links.email} className="btn-ghost">Email</a>
      </div>
    </div>
  );
}
