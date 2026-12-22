import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { I18nProvider, useI18n } from "@/lib/i18n";

import appCss from "../styles.css?url";
import logoIcon from "@/assets/noxis-logo.png";

function NotFound() {
  const { tr } = useI18n();
  return (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <h1 className="display text-4xl">{tr({ fr: "Cette page n’existe pas", ar: "هذه الصفحة غير موجودة" })}</h1>
        <Link to="/" className="btn mt-6">{tr({ fr: "Retour à l’accueil", ar: "العودة إلى الرئيسية" })}</Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Noxis Studio" },
      { property: "og:title", content: "Noxis Studio" },
      { property: "og:description", content: "Sites et logiciels sur mesure, conçus à Alger." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..700&family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: logoIcon },
    ],
  }),
  shellComponent: RootShell,
  component: () => <Outlet />,
  notFoundComponent: NotFound,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        <I18nProvider>{children}</I18nProvider>
        <Scripts />
      </body>
    </html>
  );
}
