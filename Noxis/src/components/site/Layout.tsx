import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_WHATSAPP } from "@/lib/contact";
import { Social } from "@/components/site/Social";
import logo from "@/assets/site/logo.png";

const nav = [
  { to: "/services", label: { fr: "Services", ar: "خدماتنا" } },
  { to: "/work", label: { fr: "Réalisations", ar: "أعمالنا" } },
  { to: "/contact", label: { fr: "Contact", ar: "اتصل بنا" } },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const { lang, setLang, tr } = useI18n();
  const [open, setOpen] = useState(false);

  const links = nav.map((item) => (
    <Link
      key={item.to}
      to={item.to}
      onClick={() => setOpen(false)}
      className="py-2 text-muted-foreground hover:text-foreground [&.active]:text-primary [&.active]:font-medium"
    >
      {tr(item.label)}
    </Link>
  ));

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-3 z-40 mt-3">
        <div className="wrap nav-pill">
          <Link to="/" onClick={() => setOpen(false)} aria-label="Noxis Studio">
            <img src={logo} alt="Noxis Studio" className="h-10 w-auto" />
          </Link>
          <nav className="hidden items-center gap-8 md:flex">{links}</nav>
          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <Social />
            </div>
            <button
              type="button"
              onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
              lang={lang === "fr" ? "ar" : "fr"}
              className="h-11 rounded-lg px-3 hover:bg-muted"
            >
              {lang === "fr" ? "العربية" : "Français"}
            </button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-lg hover:bg-muted md:hidden"
              aria-expanded={open}
              aria-label="Menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && <nav className="wrap appear mt-2 flex flex-col rounded-3xl border border-border bg-card px-6 py-3 text-lg shadow-xl md:hidden">{links}</nav>}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-24 overflow-hidden rounded-t-[2rem] bg-foreground text-background">
        <div className="wrap grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="display max-w-md text-2xl">
              {tr({ fr: "Sites et logiciels sur mesure, conçus à Alger.", ar: "مواقع وبرمجيات حسب الطلب، من الجزائر العاصمة." })}
            </p>
            <div className="mt-6">
              <Social labels />
            </div>
          </div>
          <nav className="flex flex-col gap-2">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="hover:underline">
                {tr(item.label)}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2">
            <a href={`https://wa.me/${CONTACT_WHATSAPP}`} className="hover:underline">WhatsApp</a>
            <a href={`tel:+${CONTACT_WHATSAPP}`} dir="ltr" className="self-start hover:underline">{CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-all hover:underline">{CONTACT_EMAIL}</a>
          </div>
        </div>
        <p aria-hidden="true" dir="ltr" className="wordmark">NOXIS</p>
      </footer>
    </div>
  );
}
