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
import budget1 from "@/assets/site/budget1.webp";
import budget2 from "@/assets/site/budget2.webp";
import planning1 from "@/assets/site/planning1.webp";
import materiel1 from "@/assets/site/materiel1.webp";
import materiaux1 from "@/assets/site/materiaux1.webp";
import materiaux2 from "@/assets/site/materiaux2.webp";
import epicerie1 from "@/assets/site/epicerie1.webp";
import epicerie2 from "@/assets/site/epicerie2.webp";

/** Types de projets réalisés. Les visuels sont des illustrations : pas de nom de client ni de chiffre inventé. */
export interface Project {
  slug: string;
  service: ServiceId;
  title: Text;
  summary: Text;
  problem: Text;
  features: Text[];
  value: Text[];
  images: string[];
}

export const projects: Project[] = [
  {
    slug: "residences",
    service: "vitrine",
    title: { fr: "Résidences immobilières", ar: "إقامات عقارية" },
    summary: { fr: "Un site où chaque bien a sa page et sa demande de visite.", ar: "موقع لكل عقار فيه صفحته وطلب الزيارة." },
    problem: { fr: "Les acheteurs posent les mêmes questions au téléphone et les photos circulent en désordre sur les réseaux.", ar: "المشترون يطرحون نفس الأسئلة هاتفياً والصور متفرقة على مواقع التواصل." },
    features: [
      { fr: "Fiche par bien avec photos", ar: "بطاقة لكل عقار مع الصور" },
      { fr: "Recherche par type et par budget", ar: "بحث حسب النوع والميزانية" },
      { fr: "Demande de visite en quelques champs", ar: "طلب زيارة في بضع خانات" },
    ],
    value: [
      { fr: "Chaque bien est présenté une fois, proprement", ar: "كل عقار يُعرض مرة واحدة وبشكل مرتب" },
      { fr: "Les demandes arrivent avec le bien concerné", ar: "الطلبات تصل مع تحديد العقار" },
      { fr: "Votre programme inspire confiance", ar: "مشروعكم يبعث على الثقة" },
    ],
    images: [immo2, immo3],
  },
  {
    slug: "studio-pilates",
    service: "vitrine",
    title: { fr: "Studio de pilates", ar: "استوديو بيلاتس" },
    summary: { fr: "Une atmosphère calme et une réservation à portée de main.", ar: "أجواء هادئة وحجز في متناول اليد." },
    problem: { fr: "Le studio dépend des messages privés pour expliquer ses séances et prendre les réservations.", ar: "الاستوديو يعتمد على الرسائل الخاصة لشرح الحصص وأخذ الحجوزات." },
    features: [
      { fr: "Présentation du lieu en images", ar: "عرض المكان بالصور" },
      { fr: "Bouton de réservation toujours visible", ar: "زر الحجز ظاهر دائماً" },
      { fr: "Lecture confortable sur téléphone", ar: "قراءة مريحة على الهاتف" },
    ],
    value: [
      { fr: "Le visiteur comprend l’offre avant d’écrire", ar: "الزائر يفهم العرض قبل المراسلة" },
      { fr: "Réserver devient simple", ar: "الحجز يصبح بسيطاً" },
      { fr: "L’image du lieu est à la hauteur", ar: "صورة تليق بالمكان" },
    ],
    images: [pilates1, pilates2, pilates3],
  },
  {
    slug: "boutique-mobilier",
    service: "ecommerce",
    title: { fr: "Boutique de mobilier", ar: "متجر أثاث" },
    summary: { fr: "Un catalogue aéré qui laisse voir chaque pièce.", ar: "كتالوج مريح يُبرز كل قطعة." },
    problem: { fr: "Les meubles sont montrés en story, sans prix ni dimensions, et chaque vente demande de longs échanges.", ar: "الأثاث يُعرض في القصص دون أسعار أو أبعاد، وكل بيع يتطلب محادثات طويلة." },
    features: [
      { fr: "Catégories claires", ar: "فئات واضحة" },
      { fr: "Fiche produit avec dimensions", ar: "بطاقة المنتج مع الأبعاد" },
      { fr: "Panier et commande en peu d’étapes", ar: "سلة وطلب في خطوات قليلة" },
    ],
    value: [
      { fr: "Les prix et les dimensions répondent aux questions", ar: "الأسعار والأبعاد تجيب عن الأسئلة" },
      { fr: "La boutique vend aussi le soir", ar: "المتجر يبيع حتى ليلاً" },
      { fr: "Les pièces sont mises en valeur", ar: "القطع تظهر بأفضل شكل" },
    ],
    images: [meuble1, meuble2, meuble3],
  },
  {
    slug: "boutique-beaute",
    service: "ecommerce",
    title: { fr: "Boutique beauté", ar: "متجر تجميل" },
    summary: { fr: "Produits, teintes et panier, pensés pour commander vite.", ar: "المنتجات والألوان والسلة لطلب سريع." },
    problem: { fr: "Les commandes par messages se perdent et les erreurs de teinte coûtent des retours.", ar: "الطلبات عبر الرسائل تضيع وأخطاء الألوان تسبب إرجاع السلع." },
    features: [
      { fr: "Fiche produit avec disponibilité", ar: "بطاقة المنتج مع التوفر" },
      { fr: "Panier avec total en dinars", ar: "سلة بالمجموع بالدينار" },
      { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" },
    ],
    value: [
      { fr: "Chaque commande est écrite et complète", ar: "كل طلبية مكتوبة وكاملة" },
      { fr: "Moins d’erreurs sur les teintes", ar: "أخطاء أقل في الألوان" },
      { fr: "Du temps gagné sur les réponses", ar: "ربح وقت الردود" },
    ],
    images: [beaute1, beaute2, beaute3],
  },
  {
    slug: "maroquinerie",
    service: "ecommerce",
    title: { fr: "Maison de maroquinerie", ar: "دار المصنوعات الجلدية" },
    summary: { fr: "Une collection courte, mise en scène comme en boutique.", ar: "تشكيلة محدودة معروضة كما في المحل." },
    problem: { fr: "Un produit artisanal de qualité perd sa valeur quand il est présenté comme une annonce.", ar: "منتج حرفي جيد يفقد قيمته عندما يُعرض كإعلان عادي." },
    features: [
      { fr: "Page histoire de l’atelier", ar: "صفحة قصة الورشة" },
      { fr: "Collection présentée en grand", ar: "عرض التشكيلة بصور كبيرة" },
      { fr: "Commande en ligne", ar: "الطلب عبر الإنترنت" },
    ],
    value: [
      { fr: "Le savoir-faire devient visible", ar: "الحرفة تصبح ظاهرة" },
      { fr: "Le prix se justifie de lui-même", ar: "السعر يبرّر نفسه" },
      { fr: "La marque a sa propre adresse", ar: "للعلامة عنوانها الخاص" },
    ],
    images: [cuir2, cuir1],
  },
  {
    slug: "suivi-chantier",
    service: "btp",
    title: { fr: "Suivi de chantier", ar: "متابعة الورشات" },
    summary: { fr: "L’avancement de tous les chantiers sur un écran.", ar: "تقدم كل الورشات في شاشة واحدة." },
    problem: { fr: "Le bureau apprend les retards par téléphone, souvent trop tard pour réagir.", ar: "المكتب يعلم بالتأخيرات هاتفياً وغالباً بعد فوات الأوان." },
    features: [
      { fr: "Compte rendu quotidien", ar: "تقرير يومي" },
      { fr: "Effectifs et tâches par équipe", ar: "العمال والمهام حسب الفريق" },
      { fr: "Livraisons en retard signalées", ar: "الإشعار بتأخر التسليمات" },
    ],
    value: [
      { fr: "Les blocages sont vus le jour même", ar: "العوائق تُكتشف في نفس اليوم" },
      { fr: "Moins d’appels entre bureau et chantier", ar: "مكالمات أقل بين المكتب والورشة" },
      { fr: "Un historique en cas de litige", ar: "سجل يُرجع إليه عند الخلاف" },
    ],
    images: [chantier1, chantier2],
  },
  {
    slug: "stock-commandes",
    service: "erp",
    title: { fr: "Stock et commandes", ar: "المخزون والطلبيات" },
    summary: { fr: "De la commande à la facture sans ressaisie.", ar: "من الطلبية إلى الفاتورة دون إعادة إدخال." },
    problem: { fr: "La même commande est recopiée plusieurs fois et personne ne connaît le stock exact.", ar: "نفس الطلبية تُنسخ عدة مرات ولا أحد يعرف المخزون بدقة." },
    features: [
      { fr: "Alerte de seuil", ar: "تنبيه عند انخفاض المخزون" },
      { fr: "Suivi de chaque commande", ar: "متابعة كل طلبية" },
      { fr: "Facture générée depuis la commande", ar: "فاتورة تُنشأ من الطلبية" },
    ],
    value: [
      { fr: "On sait quoi vendre et quoi racheter", ar: "معرفة ما يُباع وما يجب شراؤه" },
      { fr: "Moins d’erreurs de ressaisie", ar: "أخطاء أقل في إعادة الإدخال" },
      { fr: "La facturation suit sans attendre", ar: "الفوترة تتم دون انتظار" },
    ],
    images: [stock1, stock2],
  },
  {
    slug: "gestion-salon",
    service: "erp",
    title: { fr: "Gestion de salon", ar: "تسيير صالون" },
    summary: { fr: "Agenda, clientes et stock réunis.", ar: "المواعيد والزبونات والمخزون معاً." },
    problem: { fr: "Le cahier de rendez-vous crée des doublons et l’historique des clientes se perd.", ar: "دفتر المواعيد يسبب تداخلاً وسجل الزبونات يضيع." },
    features: [
      { fr: "Planning par personne", ar: "جدول لكل موظف" },
      { fr: "Fiche cliente", ar: "بطاقة الزبونة" },
      { fr: "Stock des consommables", ar: "مخزون المواد" },
    ],
    value: [
      { fr: "Un planning sans doublons", ar: "جدول دون تداخل" },
      { fr: "La cliente est reconnue à chaque visite", ar: "معرفة الزبونة في كل زيارة" },
      { fr: "Le stock ne surprend plus", ar: "لا مفاجآت في المخزون" },
    ],
    images: [agenda1, agenda2, agenda3],
  },
  {
    slug: "budget-chantier",
    service: "btp",
    title: { fr: "Budget et dépenses de chantier", ar: "ميزانية ومصاريف الورشة" },
    summary: { fr: "Ce qui était prévu et ce qui est dépensé, lot par lot.", ar: "المقرر والمصروف، حصة بحصة." },
    problem: { fr: "Les dépassements se découvrent à la fin, quand il n’est plus possible de corriger.", ar: "تجاوز الميزانية يُكتشف في النهاية حين يتعذر التصحيح." },
    features: [
      { fr: "Budget par lot", ar: "ميزانية لكل حصة" },
      { fr: "Saisie des achats avec justificatif", ar: "تسجيل المشتريات مع الوثائق" },
      { fr: "Comparaison prévu et dépensé", ar: "مقارنة المقرر بالمصروف" },
    ],
    value: [
      { fr: "Un dépassement se voit tôt", ar: "التجاوز يظهر مبكراً" },
      { fr: "La marge de chaque chantier est lisible", ar: "ربح كل ورشة واضح" },
      { fr: "Les justificatifs sont retrouvés", ar: "الوثائق سهلة الإيجاد" },
    ],
    images: [budget1, budget2],
  },
  {
    slug: "planning-materiel",
    service: "btp",
    title: { fr: "Planning et matériel de chantier", ar: "برنامج وعتاد الورشة" },
    summary: { fr: "Les phases du chantier et les engins sur le même outil.", ar: "مراحل الأشغال والعتاد في أداة واحدة." },
    problem: { fr: "Une équipe attend parce que l’engin ou la livraison prévus ne sont pas là.", ar: "فريق ينتظر لأن الآلة أو التسليم لم يصل." },
    features: [
      { fr: "Planning par phase", ar: "برنامج حسب المرحلة" },
      { fr: "Affectation des engins", ar: "توزيع الآلات" },
      { fr: "Demandes et livraisons suivies", ar: "متابعة الطلبات والتسليمات" },
    ],
    value: [
      { fr: "Moins d’heures perdues à attendre", ar: "ساعات انتظار أقل" },
      { fr: "Le matériel est partagé sans conflit", ar: "تقاسم العتاد دون تعارض" },
      { fr: "Les retards s’anticipent", ar: "توقّع التأخيرات" },
    ],
    images: [planning1, materiel1],
  },
  {
    slug: "materiaux-en-ligne",
    service: "ecommerce",
    title: { fr: "Matériaux et finitions en ligne", ar: "مواد البناء عبر الإنترنت" },
    summary: { fr: "Un catalogue avec prix et disponibilité, prêt à commander.", ar: "كتالوج بالأسعار والتوفر جاهز للطلب." },
    problem: { fr: "Les clients se déplacent ou appellent pour connaître un prix et savoir si le produit est là.", ar: "الزبائن يتنقلون أو يتصلون لمعرفة السعر والتوفر." },
    features: [
      { fr: "Prix et disponibilité affichés", ar: "عرض السعر والتوفر" },
      { fr: "Choix du format", ar: "اختيار الحجم" },
      { fr: "Livraison par wilaya", ar: "التوصيل حسب الولاية" },
    ],
    value: [
      { fr: "Moins d’appels pour un simple prix", ar: "اتصالات أقل لمجرد السعر" },
      { fr: "Des commandes même hors horaires", ar: "طلبات حتى خارج أوقات العمل" },
      { fr: "De nouveaux clients au-delà du quartier", ar: "زبائن جدد خارج الحي" },
    ],
    images: [materiaux1, materiaux2],
  },
  {
    slug: "epicerie-terroir",
    service: "ecommerce",
    title: { fr: "Épicerie du terroir", ar: "متجر المنتجات المحلية" },
    summary: { fr: "Des produits locaux commandés en quelques clics.", ar: "منتجات محلية تُطلب ببضع نقرات." },
    problem: { fr: "La vente s’arrête aux personnes qui connaissent déjà le producteur.", ar: "البيع يقتصر على من يعرف المنتج مسبقاً." },
    features: [
      { fr: "Catalogue par famille", ar: "كتالوج حسب الصنف" },
      { fr: "Choix du poids", ar: "اختيار الوزن" },
      { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" },
    ],
    value: [
      { fr: "Vendre dans d’autres wilayas", ar: "البيع في ولايات أخرى" },
      { fr: "Des commandes claires à préparer", ar: "طلبات واضحة للتحضير" },
      { fr: "Une marque reconnaissable", ar: "علامة يسهل تمييزها" },
    ],
    images: [epicerie1, epicerie2],
  },
];
