export type Lang = "fr" | "ar";
export type Text = Record<Lang, string>;
export type ServiceId = "vitrine" | "ecommerce" | "btp" | "erp";

export interface Service {
  id: ServiceId;
  /** Le besoin, dit comme un client le dirait. */
  need: Text;
  name: Text;
  summary: Text;
  forWho: Text;
  includes: Text[];
  image: string;
}

import immo from "@/assets/site/immo2.webp";
import meuble from "@/assets/site/meuble1.webp";
import chantier from "@/assets/site/chantier1.webp";
import stock from "@/assets/site/stock1.webp";

export const services: Service[] = [
  {
    id: "vitrine",
    need: { fr: "Être trouvé et contacté", ar: "أن يجدني الزبائن ويتصلوا بي" },
    name: { fr: "Site vitrine", ar: "موقع تعريفي" },
    summary: {
      fr: "Un site clair qui présente votre activité et transforme les visiteurs en demandes.",
      ar: "موقع واضح يعرّف بنشاطكم ويحوّل الزوار إلى طلبات.",
    },
    forWho: { fr: "Promoteurs, industriels, cabinets, commerces", ar: "المرقون العقاريون، المصنّعون، المكاتب والمحلات" },
    includes: [
      { fr: "Des pages pensées pour le téléphone", ar: "صفحات مصممة للهاتف" },
      { fr: "Un formulaire et un bouton WhatsApp", ar: "استمارة وزر واتساب" },
      { fr: "Les bases pour être trouvé sur Google", ar: "أساسيات الظهور في محرك البحث" },
    ],
    image: immo,
  },
  {
    id: "ecommerce",
    need: { fr: "Vendre en ligne", ar: "أن أبيع عبر الإنترنت" },
    name: { fr: "E-commerce sur mesure", ar: "متجر إلكتروني حسب الطلب" },
    summary: {
      fr: "Une boutique construite autour de vos produits, de vos livraisons et de votre stock.",
      ar: "متجر مبني حول منتجاتكم وطريقة التوصيل والمخزون.",
    },
    forWho: { fr: "Marques, boutiques, distributeurs", ar: "العلامات التجارية والمتاجر والموزعون" },
    includes: [
      { fr: "Catalogue, panier et commande", ar: "الكتالوج والسلة والطلب" },
      { fr: "Paiement à la livraison ou par carte", ar: "الدفع عند الاستلام أو بالبطاقة" },
      { fr: "Un espace pour suivre chaque commande", ar: "فضاء لمتابعة كل طلبية" },
    ],
    image: meuble,
  },
  {
    id: "btp",
    need: { fr: "Suivre mes chantiers", ar: "أن أتابع ورشاتي" },
    name: { fr: "Solution BTP sur mesure", ar: "حلول البناء والأشغال العمومية" },
    summary: {
      fr: "Le bureau voit ce qui se passe sur le chantier sans attendre un appel.",
      ar: "يرى المكتب ما يجري في الورشة دون انتظار مكالمة.",
    },
    forWho: { fr: "Entreprises de construction et promoteurs", ar: "مؤسسات البناء والمرقون العقاريون" },
    includes: [
      { fr: "Comptes rendus depuis le téléphone", ar: "تقارير يومية من الهاتف" },
      { fr: "Avancement, effectifs et matériel", ar: "تقدم الأشغال والعمال والعتاد" },
      { fr: "Les blocages visibles tout de suite", ar: "العوائق ظاهرة فوراً" },
    ],
    image: chantier,
  },
  {
    id: "erp",
    need: { fr: "Gérer mon entreprise", ar: "أن أسيّر مؤسستي" },
    name: { fr: "ERP sur mesure", ar: "نظام تسيير حسب الطلب" },
    summary: {
      fr: "Stock, commandes et factures au même endroit, organisés comme vous travaillez.",
      ar: "المخزون والطلبيات والفواتير في مكان واحد، حسب طريقة عملكم.",
    },
    forWho: { fr: "Industrie, distribution, commerce de gros", ar: "الصناعة والتوزيع وتجارة الجملة" },
    includes: [
      { fr: "Une information saisie une seule fois", ar: "المعلومة تُدخل مرة واحدة" },
      { fr: "Des accès différents selon le rôle", ar: "صلاحيات حسب المنصب" },
      { fr: "La reprise de vos fichiers Excel", ar: "استرجاع ملفات إكسل الحالية" },
    ],
    image: stock,
  },
];

export const serviceById = (id: ServiceId) => services.find((s) => s.id === id)!;
