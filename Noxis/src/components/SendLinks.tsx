export function SendLinks({ links }: { links: { email: string; whatsapp: string } }) {
  return (
    <div role="status" className="space-y-3 text-center">
      <p className="text-foreground/70 font-body text-sm">
        Votre demande n'est pas encore partie. Choisissez comment l'envoyer :
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="bg-primary text-primary-foreground rounded-full px-6 py-3 text-sm font-medium hover:opacity-90 transition"
        >
          Envoyer par WhatsApp
        </a>
        <a
          href={links.email}
          className="border border-foreground/20 text-foreground rounded-full px-6 py-3 text-sm font-medium hover:bg-foreground/5 transition"
        >
          Envoyer par email
        </a>
      </div>
    </div>
  );
}
