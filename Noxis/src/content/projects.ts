import type { ServiceId, Text } from "./services";
import immo2 from "@/assets/site/immo2.webp";
import immo3 from "@/assets/site/immo3.webp";
import pilates1 from "@/assets/site/pilates1.webp";
import pilates2 from "@/assets/site/pilates2.webp";
import pilates3 from "@/assets/site/pilates3.webp";
import meuble1 from "@/assets/site/meuble1.webp";
import meuble2 from "@/assets/site/meuble2.webp";
import meuble3 from "@/assets/site/meuble3.webp";
import beaute1 from "@/assets/site/beaute1.webp";
import beaute2 from "@/assets/site/beaute2.webp";
import beaute3 from "@/assets/site/beaute3.webp";
import cuir1 from "@/assets/site/cuir1.webp";
import cuir2 from "@/assets/site/cuir2.webp";
import chantier1 from "@/assets/site/chantier1.webp";
import chantier2 from "@/assets/site/chantier2.webp";
import stock1 from "@/assets/site/stock1.webp";
import stock2 from "@/assets/site/stock2.webp";
import agenda1 from "@/assets/site/agenda1.webp";
import agenda2 from "@/assets/site/agenda2.webp";
import agenda3 from "@/assets/site/agenda3.webp";

/** Concepts du studio : ni client, ni résultat chiffré tant qu'il n'y a pas de livraison réelle. */
export interface Project {
  slug: string;
  service: ServiceId;
  title: Text;
  summary: Text;
  need: Text;
  features: Text[];
  images: string[];
}

export const projects: Project[] = [
  {
    slug: "residences",
    service: "vitrine",
    title: { fr: "Résidences immobilières", ar: "إقامات عقارية" },
    summary: { fr: "Un site où chaque bien a sa page et sa demande de visite.", ar: "موقع لكل عقار فيه صفحته وطلب الزيارة." },
    need: { fr: "Un acheteur veut voir le bien, comprendre où il se trouve et demander une visite sans chercher.", ar: "المشتري يريد رؤية العقار ومعرفة موقعه وطلب زيارة بسهولة." },
    features: [
      { fr: "Fiche par bien avec photos", ar: "بطاقة لكل عقار مع الصور" },
      { fr: "Recherche par type et par budget", ar: "بحث حسب النوع والميزانية" },
      { fr: "Demande de visite en quelques champs", ar: "طلب زيارة في بضع خانات" },
    ],
    images: [immo2, immo3],
  },
  {
    slug: "studio-pilates",
    service: "vitrine",
    title: { fr: "Studio de pilates", ar: "استوديو بيلاتس" },
    summary: { fr: "Une atmosphère calme et une réservation à portée de main.", ar: "أجواء هادئة وحجز في متناول اليد." },
    need: { fr: "Donner envie de venir et permettre de réserver une première séance.", ar: "تشجيع الزائر على القدوم وحجز أول حصة." },
    features: [
      { fr: "Présentation du lieu en images", ar: "عرض المكان بالصور" },
      { fr: "Bouton de réservation toujours visible", ar: "زر الحجز ظاهر دائماً" },
      { fr: "Lecture confortable sur téléphone", ar: "قراءة مريحة على الهاتف" },
    ],
    images: [pilates1, pilates2, pilates3],
  },
  {
    slug: "boutique-mobilier",
    service: "ecommerce",
    title: { fr: "Boutique de mobilier", ar: "متجر أثاث" },
    summary: { fr: "Un catalogue aéré qui laisse voir chaque pièce.", ar: "كتالوج مريح يُبرز كل قطعة." },
    need: { fr: "Présenter des produits qui se choisissent à l’œil et simplifier la commande.", ar: "عرض منتجات تُختار بالنظر وتبسيط الطلب." },
    features: [
      { fr: "Catégories claires", ar: "فئات واضحة" },
      { fr: "Fiche produit avec dimensions", ar: "بطاقة المنتج مع الأبعاد" },
      { fr: "Panier et commande en peu d’étapes", ar: "سلة وطلب في خطوات قليلة" },
    ],
    images: [meuble1, meuble2, meuble3],
  },
  {
    slug: "boutique-beaute",
    service: "ecommerce",
    title: { fr: "Boutique beauté", ar: "متجر تجميل" },
    summary: { fr: "Produits, teintes et panier, pensés pour commander vite.", ar: "المنتجات والألوان والسلة لطلب سريع." },
    need: { fr: "Remplacer les commandes par messages par un parcours simple.", ar: "تعويض الطلب عبر الرسائل بمسار بسيط." },
    features: [
      { fr: "Fiche produit avec disponibilité", ar: "بطاقة المنتج مع التوفر" },
      { fr: "Panier avec total en dinars", ar: "سلة بالمجموع بالدينار" },
      { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" },
    ],
    images: [beaute1, beaute2, beaute3],
  },
  {
    slug: "maroquinerie",
    service: "ecommerce",
    title: { fr: "Maison de maroquinerie", ar: "دار المصنوعات الجلدية" },
    summary: { fr: "Une collection courte, mise en scène comme en boutique.", ar: "تشكيلة محدودة معروضة كما في المحل." },
    need: { fr: "Raconter le savoir-faire et vendre sans surcharger la page.", ar: "إبراز الحرفة والبيع دون إثقال الصفحة." },
    features: [
      { fr: "Page histoire de l’atelier", ar: "صفحة قصة الورشة" },
      { fr: "Collection présentée en grand", ar: "عرض التشكيلة بصور كبيرة" },
      { fr: "Commande en ligne", ar: "الطلب عبر الإنترنت" },
    ],
    images: [cuir2, cuir1],
  },
  {
    slug: "suivi-chantier",
    service: "btp",
    title: { fr: "Suivi de chantier", ar: "متابعة الورشات" },
    summary: { fr: "L’avancement de tous les chantiers sur un écran.", ar: "تقدم كل الورشات في شاشة واحدة." },
    need: { fr: "Savoir chaque jour où en est chaque chantier et ce qui bloque.", ar: "معرفة حالة كل ورشة وما يعيقها يومياً." },
    features: [
      { fr: "Compte rendu quotidien", ar: "تقرير يومي" },
      { fr: "Effectifs et tâches par équipe", ar: "العمال والمهام حسب الفريق" },
      { fr: "Livraisons en retard signalées", ar: "الإشعار بتأخر التسليمات" },
    ],
    images: [chantier1, chantier2],
  },
  {
    slug: "stock-commandes",
    service: "erp",
    title: { fr: "Stock et commandes", ar: "المخزون والطلبيات" },
    summary: { fr: "De la commande à la facture sans ressaisie.", ar: "من الطلبية إلى الفاتورة دون إعادة إدخال." },
    need: { fr: "Savoir ce qui est disponible, ce qui est réservé et ce qui doit partir.", ar: "معرفة المتوفر والمحجوز وما يجب إرساله." },
    features: [
      { fr: "Alerte de seuil", ar: "تنبيه عند انخفاض المخزون" },
      { fr: "Suivi de chaque commande", ar: "متابعة كل طلبية" },
      { fr: "Facture générée depuis la commande", ar: "فاتورة تُنشأ من الطلبية" },
    ],
    images: [stock1, stock2],
  },
  {
    slug: "gestion-salon",
    service: "erp",
    title: { fr: "Gestion de salon", ar: "تسيير صالون" },
    summary: { fr: "Agenda, clientes et stock réunis.", ar: "المواعيد والزبونات والمخزون معاً." },
    need: { fr: "Organiser les rendez-vous de plusieurs personnes et garder l’historique.", ar: "تنظيم مواعيد عدة موظفين والاحتفاظ بالسجل." },
    features: [
      { fr: "Planning par personne", ar: "جدول لكل موظف" },
      { fr: "Fiche cliente", ar: "بطاقة الزبونة" },
      { fr: "Stock des consommables", ar: "مخزون المواد" },
    ],
    images: [agenda1, agenda2, agenda3],
  },
];
