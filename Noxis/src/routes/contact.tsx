import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Social } from "@/components/site/Social";
import { SendLinks } from "@/components/SendLinks";
import { services, type ServiceId } from "@/content/services";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_WHATSAPP, contactLinks } from "@/lib/contact";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  validateSearch: (search: Record<string, unknown>): { service?: ServiceId } => {
    const found = services.find((s) => s.id === search.service);
    return found ? { service: found.id } : {};
  },
  head: () => ({
    meta: [
      { title: "Contact | Noxis Studio" },
      { name: "description", content: "Décrivez votre projet à Noxis Studio par WhatsApp ou par email." },
    ],
  }),
});

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-medium">{label}</span>
      {children}
    </label>
  );
}

function ContactPage() {
  const { tr } = useI18n();
  const { service } = Route.useSearch();
  const [links, setLinks] = useState<ReturnType<typeof contactLinks> | null>(null);

  return (
    <Layout>
      <div className="wrap grid gap-12 pt-14 md:pt-20 lg:grid-cols-[2fr_3fr]">
        <div>
          <h1 className="display text-4xl md:text-6xl">{tr({ fr: "Parlons de votre projet", ar: "لنتحدث عن مشروعكم" })}</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {tr({ fr: "Quelques lignes suffisent. Vous pouvez aussi nous appeler directement.", ar: "تكفي بضعة أسطر. يمكنكم أيضاً الاتصال بنا مباشرة." })}
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 text-lg">
            <a href={`https://wa.me/${CONTACT_WHATSAPP}`} className="text-primary underline underline-offset-4">WhatsApp</a>
            <a href={`tel:+${CONTACT_WHATSAPP}`} dir="ltr" className="text-primary underline underline-offset-4">{CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-primary underline underline-offset-4">{CONTACT_EMAIL}</a>
          </div>
          <p className="mt-8 mb-3 font-medium">{tr({ fr: "Suivez-nous", ar: "تابعونا" })}</p>
          <Social labels />
        </div>

        <form
          className="space-y-5 rounded-2xl border border-border bg-card p-6 md:p-8"
          onChange={() => setLinks(null)}
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const value = (name: string) => String(data.get(name) ?? "");
            setLinks(
              contactLinks("Demande de projet (site Noxis)", {
                Service: services.find((s) => s.id === value("service"))?.name.fr ?? "",
                Nom: value("name"),
                Entreprise: value("company"),
                Téléphone: value("phone"),
                Projet: value("message"),
              }),
            );
          }}
        >
          <Field label={tr({ fr: "Votre besoin", ar: "حاجتكم" })}>
            <select key={service ?? ""} name="service" defaultValue={service ?? ""} className="field">
              <option value="">{tr({ fr: "Je ne sais pas encore", ar: "لم أحدد بعد" })}</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>{`${tr(s.need)} (${tr(s.name)})`}</option>
              ))}
            </select>
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={tr({ fr: "Votre nom", ar: "الاسم" })}>
              <input name="name" required autoComplete="name" className="field" />
            </Field>
            <Field label={tr({ fr: "Entreprise", ar: "المؤسسة" })}>
              <input name="company" autoComplete="organization" className="field" />
            </Field>
          </div>
          <Field label={tr({ fr: "Téléphone (facultatif)", ar: "الهاتف (اختياري)" })}>
            <input name="phone" type="tel" autoComplete="tel" dir="ltr" className="field" />
          </Field>
          <Field label={tr({ fr: "Votre projet", ar: "مشروعكم" })}>
            <textarea name="message" required rows={5} className="field" />
          </Field>
          <button type="submit" className="btn">{tr({ fr: "Préparer mon message", ar: "تحضير الرسالة" })}</button>
          {links && <SendLinks links={links} />}
        </form>
      </div>
    </Layout>
  );
}
