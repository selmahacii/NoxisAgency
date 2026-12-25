import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Motion";
import { services, type ServiceId } from "@/content/services";
import { useI18n } from "@/lib/i18n";

const span: Record<ServiceId, string> = {
  vitrine: "lg:col-span-7",
  ecommerce: "lg:col-span-5 bento-dark",
  btp: "lg:col-span-5",
  erp: "lg:col-span-7 bento-dark",
};

export function Bento() {
  const { tr } = useI18n();
  return (
    <section className="wrap section">
      <h2 className="h2 max-w-2xl">{tr({ fr: "De quoi avez-vous besoin ?", ar: "ما الذي تحتاجونه؟" })}</h2>
      <Reveal items className="mt-10 grid gap-4 lg:grid-cols-12">
        {services.map((service) => (
          <Link key={service.id} to="/contact" search={{ service: service.id }} className={`bento group ${span[service.id]}`}>
            <div>
              <div className="flex items-start justify-between gap-4">
                <h3 className="display text-2xl md:text-3xl">{tr(service.need)}</h3>
                <ArrowUpRight className="size-7 shrink-0 transition-transform group-hover:rotate-45 rtl:-scale-x-100" />
              </div>
              <p className="mt-3 max-w-md opacity-75">{tr(service.summary)}</p>
            </div>
            <img src={service.image} alt="" loading="lazy" />
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
