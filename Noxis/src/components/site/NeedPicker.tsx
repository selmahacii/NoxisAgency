import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { services, serviceById, type ServiceId } from "@/content/services";
import { useI18n } from "@/lib/i18n";

/** L'élément central : le visiteur choisit son besoin, le service et un écran s'affichent. */
export function NeedPicker() {
  const { tr } = useI18n();
  const [selected, setSelected] = useState<ServiceId>("vitrine");
  const service = serviceById(selected);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <fieldset>
        <legend className="mb-4 font-medium">
          {tr({ fr: "De quoi avez-vous besoin ?", ar: "ما الذي تحتاجونه؟" })}
        </legend>
        <div className="flex flex-col gap-2">
          {services.map((item) => (
            <label
              key={item.id}
              className="display flex min-h-16 cursor-pointer items-center rounded-xl border border-border bg-card px-5 text-lg transition-colors hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary md:text-xl"
            >
              <input
                type="radio"
                name="need"
                className="sr-only"
                checked={selected === item.id}
                onChange={() => setSelected(item.id)}
              />
              {tr(item.need)}
            </label>
          ))}
        </div>
      </fieldset>

      <div key={service.id} className="appear overflow-hidden rounded-2xl border border-border bg-card">
        <img src={service.image} alt="" className="aspect-[16/10] w-full object-cover object-top" />
        <div className="p-6 md:p-8" aria-live="polite">
          <h2 className="display text-2xl">{tr(service.name)}</h2>
          <p className="mt-2 text-muted-foreground">{tr(service.summary)}</p>
          <ul className="mt-5 space-y-2">
            {service.includes.map((line) => (
              <li key={line.fr} className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-primary" />
                {tr(line)}
              </li>
            ))}
          </ul>
          <Link to="/contact" search={{ service: service.id }} className="btn mt-6">
            {tr({ fr: "Parler de mon projet", ar: "تحدّثوا معنا عن مشروعكم" })}
          </Link>
        </div>
      </div>
    </div>
  );
}
