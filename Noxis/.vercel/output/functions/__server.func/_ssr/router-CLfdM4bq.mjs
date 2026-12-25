import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { c as createRouter, u as useRouter, a as createRootRoute, b as createFileRoute, l as lazyRouteComponent, O as Outlet, H as HeadContent, S as Scripts, L as Link } from "../_libs/tanstack__react-router.mjs";
import { G as notFound } from "../_libs/tanstack__router-core.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
const I18nContext = reactExports.createContext(null);
function I18nProvider({ children }) {
  const [lang, setLangState] = reactExports.useState("fr");
  reactExports.useEffect(() => {
    try {
      const stored = localStorage.getItem("noxis-lang");
      if (stored === "ar") setLangState(stored);
    } catch {
    }
  }, []);
  reactExports.useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (next) => {
    setLangState(next);
    try {
      localStorage.setItem("noxis-lang", next);
    } catch {
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(I18nContext.Provider, { value: { lang, setLang, tr: (text) => text[lang] }, children });
}
function useI18n() {
  const ctx = reactExports.useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
const appCss = "/assets/styles-eytbobez.css";
const logoIcon = "/assets/icon-DqMIxLbo.png";
function NotFound() {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid min-h-screen place-items-center p-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "display text-4xl", children: tr({ fr: "Cette page n’existe pas", ar: "هذه الصفحة غير موجودة" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn mt-6", children: tr({ fr: "Retour à l’accueil", ar: "العودة إلى الرئيسية" }) })
  ] }) });
}
const Route$5 = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Noxis Studio" },
      { property: "og:title", content: "Noxis Studio" },
      { property: "og:description", content: "Sites et logiciels sur mesure, conçus à Alger." },
      { property: "og:type", content: "website" }
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400..800&family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: logoIcon }
    ]
  }),
  shellComponent: RootShell,
  component: () => /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}),
  notFoundComponent: NotFound
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(I18nProvider, { children }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
const $$splitComponentImporter$4 = () => import("./services-BJV7qv_o.mjs");
const Route$4 = createFileRoute("/services")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
  head: () => ({
    meta: [{
      title: "Services | Noxis Studio"
    }, {
      name: "description",
      content: "Site vitrine, e-commerce, solution BTP et ERP sur mesure : ce que chaque service comprend."
    }]
  })
});
const immo2 = "/assets/immo2-DO8cwlSu.webp";
const meuble1 = "/assets/meuble1-Bvam7kn4.webp";
const chantier1 = "/assets/chantier1-B0ziSgDi.webp";
const stock1 = "/assets/stock1-DRPljt0P.webp";
const services = [
  {
    id: "vitrine",
    need: { fr: "Être trouvé et contacté", ar: "أن يجدني الزبائن ويتصلوا بي" },
    name: { fr: "Site vitrine", ar: "موقع تعريفي" },
    summary: {
      fr: "Un site clair qui présente votre activité et transforme les visiteurs en demandes.",
      ar: "موقع واضح يعرّف بنشاطكم ويحوّل الزوار إلى طلبات."
    },
    forWho: { fr: "Promoteurs, industriels, cabinets, commerces", ar: "المرقون العقاريون، المصنّعون، المكاتب والمحلات" },
    includes: [
      { fr: "Des pages pensées pour le téléphone", ar: "صفحات مصممة للهاتف" },
      { fr: "Un formulaire et un bouton WhatsApp", ar: "استمارة وزر واتساب" },
      { fr: "Les bases pour être trouvé sur Google", ar: "أساسيات الظهور في محرك البحث" }
    ],
    image: immo2
  },
  {
    id: "ecommerce",
    need: { fr: "Vendre en ligne", ar: "أن أبيع عبر الإنترنت" },
    name: { fr: "E-commerce sur mesure", ar: "متجر إلكتروني حسب الطلب" },
    summary: {
      fr: "Une boutique construite autour de vos produits, de vos livraisons et de votre stock.",
      ar: "متجر مبني حول منتجاتكم وطريقة التوصيل والمخزون."
    },
    forWho: { fr: "Marques, boutiques, distributeurs", ar: "العلامات التجارية والمتاجر والموزعون" },
    includes: [
      { fr: "Catalogue, panier et commande", ar: "الكتالوج والسلة والطلب" },
      { fr: "Paiement à la livraison ou par carte", ar: "الدفع عند الاستلام أو بالبطاقة" },
      { fr: "Un espace pour suivre chaque commande", ar: "فضاء لمتابعة كل طلبية" }
    ],
    image: meuble1
  },
  {
    id: "btp",
    need: { fr: "Suivre mes chantiers", ar: "أن أتابع ورشاتي" },
    name: { fr: "Solution BTP sur mesure", ar: "حلول البناء والأشغال العمومية" },
    summary: {
      fr: "Le bureau voit ce qui se passe sur le chantier sans attendre un appel.",
      ar: "يرى المكتب ما يجري في الورشة دون انتظار مكالمة."
    },
    forWho: { fr: "Entreprises de construction et promoteurs", ar: "مؤسسات البناء والمرقون العقاريون" },
    includes: [
      { fr: "Comptes rendus depuis le téléphone", ar: "تقارير يومية من الهاتف" },
      { fr: "Avancement, effectifs et matériel", ar: "تقدم الأشغال والعمال والعتاد" },
      { fr: "Les blocages visibles tout de suite", ar: "العوائق ظاهرة فوراً" }
    ],
    image: chantier1
  },
  {
    id: "erp",
    need: { fr: "Gérer mon entreprise", ar: "أن أسيّر مؤسستي" },
    name: { fr: "ERP sur mesure", ar: "نظام تسيير حسب الطلب" },
    summary: {
      fr: "Stock, commandes et factures au même endroit, organisés comme vous travaillez.",
      ar: "المخزون والطلبيات والفواتير في مكان واحد، حسب طريقة عملكم."
    },
    forWho: { fr: "Industrie, distribution, commerce de gros", ar: "الصناعة والتوزيع وتجارة الجملة" },
    includes: [
      { fr: "Une information saisie une seule fois", ar: "المعلومة تُدخل مرة واحدة" },
      { fr: "Des accès différents selon le rôle", ar: "صلاحيات حسب المنصب" },
      { fr: "La reprise de vos fichiers Excel", ar: "استرجاع ملفات إكسل الحالية" }
    ],
    image: stock1
  }
];
const serviceById = (id) => services.find((s) => s.id === id);
const $$splitComponentImporter$3 = () => import("./contact-Ba8JwwXv.mjs");
const Route$3 = createFileRoute("/contact")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  validateSearch: (search) => {
    const found = services.find((s) => s.id === search.service);
    return found ? {
      service: found.id
    } : {};
  },
  head: () => ({
    meta: [{
      title: "Contact | Noxis Studio"
    }, {
      name: "description",
      content: "Décrivez votre projet à Noxis Studio par WhatsApp ou par email."
    }]
  })
});
const $$splitComponentImporter$2 = () => import("./index-ClqHrMOE.mjs");
const Route$2 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  head: () => ({
    meta: [{
      title: "Noxis Studio : sites, e-commerce, BTP et ERP sur mesure à Alger"
    }, {
      name: "description",
      content: "Noxis Studio conçoit à Alger des sites vitrines, des boutiques en ligne, des solutions BTP et des ERP sur mesure."
    }]
  })
});
const $$splitComponentImporter$1 = () => import("./work.index-ZoExz0m2.mjs");
const Route$1 = createFileRoute("/work/")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  validateSearch: (search) => {
    const found = services.find((s) => s.id === search.service);
    return found ? {
      service: found.id
    } : {};
  },
  head: () => ({
    meta: [{
      title: "Réalisations | Noxis Studio"
    }, {
      name: "description",
      content: "Sites, boutiques en ligne, outils BTP et de gestion réalisés par Noxis Studio."
    }]
  })
});
const elhuyam1 = "/assets/elhuyam1-DmLiScWL.webp";
const elhuyam2 = "/assets/elhuyam2-B1koq3Iy.webp";
const elhuyam3 = "/assets/elhuyam3-XB1BhrSE.webp";
const azconfort1 = "/assets/azconfort1-B6yAUF7h.webp";
const azconfort2 = "/assets/azconfort2-BKyXHQXd.webp";
const azconfort3 = "/assets/azconfort3-CBQQbyK9.webp";
const rouage1 = "/assets/rouage1-Cqb_K62R.webp";
const rouage2 = "/assets/rouage2-jbzTN9ME.webp";
const rouage3 = "/assets/rouage3-Barr1ioP.webp";
const assise1 = "/assets/assise1-CPpDRwcM.webp";
const assise2 = "/assets/assise2-BbOxrbx5.webp";
const assise3 = "/assets/assise3-Cqgi2wfx.webp";
const teinte1 = "/assets/teinte1-wGi3rCaj.webp";
const teinte2 = "/assets/teinte2--20YNsbT.webp";
const teinte3 = "/assets/teinte3-rH9V_jtY.webp";
const rivage1 = "/assets/rivage1-DWsn6MJj.webp";
const rivage2 = "/assets/rivage2-l8761Bgt.webp";
const rivage3 = "/assets/rivage3-Bwna3frV.webp";
const cadence1 = "/assets/cadence1-1Fnyd3EW.webp";
const cadence2 = "/assets/cadence2-C9SrEj1-.webp";
const cadence3 = "/assets/cadence3-C8QUOGdP.webp";
const immo3 = "/assets/immo3-Dxz7Qs5B.webp";
const pilates1 = "/assets/pilates1-M7FLbpBR.webp";
const pilates2 = "/assets/pilates2-BVghJXAF.webp";
const pilates3 = "/assets/pilates3--RVXYtll.webp";
const meuble2 = "/assets/meuble2-D4krHFpI.webp";
const meuble3 = "/assets/meuble3-De9cjihp.webp";
const beaute1 = "/assets/beaute1-CdtAjNL1.webp";
const beaute2 = "/assets/beaute2-DtkLxp5g.webp";
const beaute3 = "/assets/beaute3-DxUh8QhI.webp";
const cuir1 = "/assets/cuir1-6Lu75Rsh.webp";
const cuir2 = "/assets/cuir2-CIpFqXdk.webp";
const chantier2 = "/assets/chantier2-rIq3292j.webp";
const stock2 = "/assets/stock2-psTd9XQI.webp";
const agenda1 = "/assets/agenda1-CZoZ24zn.webp";
const agenda2 = "/assets/agenda2-D9M4vFIp.webp";
const agenda3 = "/assets/agenda3-RR-8puWW.webp";
const budget1 = "/assets/budget1-Bs9AoDqv.webp";
const budget2 = "/assets/budget2-DGc2DKzx.webp";
const planning1 = "/assets/planning1-BxpVl33M.webp";
const materiel1 = "/assets/materiel1-CVhECUUK.webp";
const materiaux1 = "/assets/materiaux1-DCpenu4o.webp";
const materiaux2 = "/assets/materiaux2-B6umyfzF.webp";
const epicerie1 = "/assets/epicerie1-Cc209OHb.webp";
const epicerie2 = "/assets/epicerie2-DZZtGWSy.webp";
const projects = [
  {
    slug: "el-huyam",
    service: "ecommerce",
    title: { fr: "El Huyam", ar: "الهُيام" },
    summary: { fr: "Boutique en ligne de mode pudique : abayas, niqabs et ensembles.", ar: "متجر إلكتروني للباس المحتشم: عبايات ونقاب وأطقم." },
    problem: { fr: "Présenter chaque pièce, sa couleur et sa disponibilité sans devoir répondre à chaque message.", ar: "عرض كل قطعة ولونها وتوفرها دون الحاجة للرد على كل رسالة." },
    features: [
      { fr: "Collections par type de pièce", ar: "مجموعات حسب نوع القطعة" },
      { fr: "Panier et suivi de commande", ar: "السلة وتتبع الطلبية" },
      { fr: "Site disponible aussi en arabe", ar: "الموقع متوفر أيضاً بالعربية" }
    ],
    value: [
      { fr: "La marque a sa propre adresse", ar: "للعلامة عنوانها الخاص" },
      { fr: "Les prix et les stocks limités sont visibles", ar: "الأسعار والكميات المحدودة ظاهرة" },
      { fr: "Commander se fait depuis le téléphone", ar: "الطلب يتم من الهاتف" }
    ],
    images: [elhuyam1, elhuyam2, elhuyam3],
    site: "https://elhuyam.com"
  },
  {
    slug: "az-confort",
    service: "ecommerce",
    title: { fr: "AZ Confort", ar: "AZ Confort" },
    summary: { fr: "Boutique en ligne d’accessoires de voyage, livrés dans les 58 wilayas.", ar: "متجر إلكتروني لمستلزمات السفر مع التوصيل إلى 58 ولاية." },
    problem: { fr: "Vendre des accessoires de voyage partout en Algérie, avec le choix de la couleur et une commande simple.", ar: "بيع مستلزمات السفر في كل الجزائر مع اختيار اللون وطلب بسيط." },
    features: [
      { fr: "Fiche produit avec choix de couleur", ar: "صفحة المنتج مع اختيار اللون" },
      { fr: "Commande rapide et paiement à la livraison", ar: "طلب سريع والدفع عند الاستلام" },
      { fr: "Suivi de commande", ar: "تتبع الطلبية" }
    ],
    value: [
      { fr: "Les prix et les remises sont visibles", ar: "الأسعار والتخفيضات ظاهرة" },
      { fr: "La boutique a sa propre adresse", ar: "للمتجر عنوانه الخاص" },
      { fr: "Commander se fait depuis le téléphone", ar: "الطلب يتم من الهاتف" }
    ],
    images: [azconfort1, azconfort2, azconfort3],
    site: "https://azconfort.azghub.com"
  },
  {
    slug: "rouage",
    service: "btp",
    title: { fr: "Rouage, GMAO industrielle", ar: "Rouage، إدارة الصيانة الصناعية" },
    summary: { fr: "La maintenance d’une usine : capteurs, ordres de travail, préventif et pièces.", ar: "صيانة المصنع: المستشعرات وأوامر العمل والوقائية وقطع الغيار." },
    problem: { fr: "Les pannes sont découvertes à l’arrêt de la ligne et la pièce manque au moment de réparer.", ar: "الأعطال تُكتشف عند توقف الخط، والقطعة غير متوفرة وقت الإصلاح." },
    features: [
      { fr: "Surveillance des capteurs avec seuil d’alerte", ar: "مراقبة المستشعرات مع عتبة إنذار" },
      { fr: "Ordres de travail avec consignation et liste de contrôle", ar: "أوامر العمل مع العزل وقائمة التحقق" },
      { fr: "Planning préventif, pièces de rechange et AMDEC", ar: "البرنامج الوقائي وقطع الغيار وتحليل الأعطال" }
    ],
    value: [
      { fr: "Une alerte crée l’ordre de travail", ar: "الإنذار ينشئ أمر العمل" },
      { fr: "La clôture met le stock à jour", ar: "الإغلاق يحدّث المخزون" },
      { fr: "Interface en français et en arabe", ar: "واجهة بالفرنسية والعربية" }
    ],
    images: [rouage1, rouage2, rouage3],
    demo: "/demos/rouage/index.html"
  },
  {
    slug: "assise",
    service: "btp",
    title: { fr: "Assise, gestion de chantiers", ar: "Assise، تسيير الورشات" },
    summary: { fr: "Planning, budget, situations de travaux, achats et réserves dans un seul outil.", ar: "الجدول الزمني والميزانية ووضعيات الأشغال والمشتريات والتحفظات في أداة واحدة." },
    problem: { fr: "Le planning, le budget et la facturation sont tenus dans des fichiers séparés et se contredisent.", ar: "الجدول والميزانية والفوترة في ملفات منفصلة ومتناقضة." },
    features: [
      { fr: "Gantt avec chemin critique et pénalités de retard", ar: "مخطط غانت مع المسار الحرج وغرامات التأخير" },
      { fr: "Métré, budget et situations de travaux", ar: "الكشف الكمي والميزانية ووضعيات الأشغال" },
      { fr: "Achats, pointage, réserves sur plan et journal", ar: "المشتريات والحضور والتحفظات على المخطط ويومية الورشة" }
    ],
    value: [
      { fr: "L’avancement saisi met à jour planning, budget et décompte", ar: "إدخال التقدم يحدّث الجدول والميزانية والكشف" },
      { fr: "Les retards et les dépassements sont visibles tôt", ar: "التأخر وتجاوز الميزانية يظهران مبكرا" },
      { fr: "Plusieurs chantiers suivis depuis un seul écran", ar: "متابعة عدة ورشات من شاشة واحدة" }
    ],
    images: [assise1, assise2, assise3],
    demo: "/demos/assise/index.html"
  },
  {
    slug: "teinte",
    service: "ecommerce",
    title: { fr: "Teinte, boutique de vêtements", ar: "Teinte، متجر ملابس" },
    summary: { fr: "Une boutique de vêtements claire, avec rayons, tailles et panier.", ar: "متجر ملابس واضح: أقسام ومقاسات وسلة." },
    problem: { fr: "Les clients demandent les tailles et les prix par message avant chaque commande.", ar: "الزبائن يسألون عن المقاسات والأسعار في الرسائل قبل كل طلب." },
    features: [
      { fr: "Rayons et filtres par type d’article", ar: "أقسام وتصفية حسب نوع القطعة" },
      { fr: "Choix de la taille et ajout au panier", ar: "اختيار المقاس والإضافة إلى السلة" },
      { fr: "Lecture pensée pour le téléphone", ar: "تصميم مريح على الهاتف" }
    ],
    value: [
      { fr: "Les tailles et les prix sont affichés", ar: "المقاسات والأسعار ظاهرة" },
      { fr: "Commander demande peu de gestes", ar: "الطلب في خطوات قليلة" },
      { fr: "La marque a une allure à elle", ar: "للعلامة هوية خاصة" }
    ],
    images: [teinte1, teinte2, teinte3],
    demo: "/demos/teinte/index.html"
  },
  {
    slug: "rivage",
    service: "vitrine",
    title: { fr: "Rivage, maisons à visiter", ar: "Rivage، منازل للزيارة" },
    summary: { fr: "Une maison en plein écran, les autres à un clic.", ar: "منزل بملء الشاشة والبقية بنقرة." },
    problem: { fr: "Des photos en vrac ne donnent pas envie de visiter et les demandes arrivent sans préciser le bien.", ar: "الصور المبعثرة لا تشجّع على الزيارة والطلبات تصل دون تحديد العقار." },
    features: [
      { fr: "Galerie immersive en plein écran", ar: "معرض غامر بملء الشاشة" },
      { fr: "Récit en images au défilement", ar: "قصة بالصور أثناء التمرير" },
      { fr: "Demande de visite par maison", ar: "طلب زيارة لكل منزل" }
    ],
    value: [
      { fr: "Le visiteur se projette", ar: "الزائر يتخيّل نفسه في المكان" },
      { fr: "La demande nomme la maison", ar: "الطلب يحدّد المنزل" },
      { fr: "Le programme paraît haut de gamme", ar: "المشروع يبدو راقياً" }
    ],
    images: [rivage1, rivage2, rivage3],
    demo: "/demos/rivage/index.html"
  },
  {
    slug: "cadence",
    service: "erp",
    title: { fr: "Cadence, gestion d’entreprise", ar: "Cadence، تسيير المؤسسة" },
    summary: { fr: "Ventes, stock, achats et équipes au même endroit.", ar: "المبيعات والمخزون والمشتريات والفرق في مكان واحد." },
    problem: { fr: "Chaque service tient son propre fichier et personne n’a les mêmes chiffres.", ar: "كل مصلحة تمسك ملفها الخاص ولا أحد لديه نفس الأرقام." },
    features: [
      { fr: "Tableaux par module", ar: "جداول لكل وحدة" },
      { fr: "Alertes de stock et d’impayés", ar: "تنبيهات المخزون والديون" },
      { fr: "Bons d’achat préparés automatiquement", ar: "أوامر شراء تُحضّر آلياً" }
    ],
    value: [
      { fr: "Une seule version des chiffres", ar: "نسخة واحدة للأرقام" },
      { fr: "Les ruptures se voient à temps", ar: "النقص يظهر في وقته" },
      { fr: "Moins de ressaisie", ar: "إعادة إدخال أقل" }
    ],
    images: [cadence1, cadence2, cadence3],
    demo: "/demos/cadence/index.html"
  },
  {
    slug: "residences",
    service: "vitrine",
    title: { fr: "Résidences immobilières", ar: "إقامات عقارية" },
    summary: { fr: "Un site où chaque bien a sa page et sa demande de visite.", ar: "موقع لكل عقار فيه صفحته وطلب الزيارة." },
    problem: { fr: "Les acheteurs posent les mêmes questions au téléphone et les photos circulent en désordre sur les réseaux.", ar: "المشترون يطرحون نفس الأسئلة هاتفياً والصور متفرقة على مواقع التواصل." },
    features: [
      { fr: "Fiche par bien avec photos", ar: "بطاقة لكل عقار مع الصور" },
      { fr: "Recherche par type et par budget", ar: "بحث حسب النوع والميزانية" },
      { fr: "Demande de visite en quelques champs", ar: "طلب زيارة في بضع خانات" }
    ],
    value: [
      { fr: "Chaque bien est présenté une fois, proprement", ar: "كل عقار يُعرض مرة واحدة وبشكل مرتب" },
      { fr: "Les demandes arrivent avec le bien concerné", ar: "الطلبات تصل مع تحديد العقار" },
      { fr: "Votre programme inspire confiance", ar: "مشروعكم يبعث على الثقة" }
    ],
    images: [immo2, immo3]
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
      { fr: "Lecture confortable sur téléphone", ar: "قراءة مريحة على الهاتف" }
    ],
    value: [
      { fr: "Le visiteur comprend l’offre avant d’écrire", ar: "الزائر يفهم العرض قبل المراسلة" },
      { fr: "Réserver devient simple", ar: "الحجز يصبح بسيطاً" },
      { fr: "L’image du lieu est à la hauteur", ar: "صورة تليق بالمكان" }
    ],
    images: [pilates1, pilates2, pilates3]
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
      { fr: "Panier et commande en peu d’étapes", ar: "سلة وطلب في خطوات قليلة" }
    ],
    value: [
      { fr: "Les prix et les dimensions répondent aux questions", ar: "الأسعار والأبعاد تجيب عن الأسئلة" },
      { fr: "La boutique vend aussi le soir", ar: "المتجر يبيع حتى ليلاً" },
      { fr: "Les pièces sont mises en valeur", ar: "القطع تظهر بأفضل شكل" }
    ],
    images: [meuble1, meuble2, meuble3]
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
      { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" }
    ],
    value: [
      { fr: "Chaque commande est écrite et complète", ar: "كل طلبية مكتوبة وكاملة" },
      { fr: "Moins d’erreurs sur les teintes", ar: "أخطاء أقل في الألوان" },
      { fr: "Du temps gagné sur les réponses", ar: "ربح وقت الردود" }
    ],
    images: [beaute1, beaute2, beaute3]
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
      { fr: "Commande en ligne", ar: "الطلب عبر الإنترنت" }
    ],
    value: [
      { fr: "Le savoir-faire devient visible", ar: "الحرفة تصبح ظاهرة" },
      { fr: "Le prix se justifie de lui-même", ar: "السعر يبرّر نفسه" },
      { fr: "La marque a sa propre adresse", ar: "للعلامة عنوانها الخاص" }
    ],
    images: [cuir2, cuir1]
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
      { fr: "Livraisons en retard signalées", ar: "الإشعار بتأخر التسليمات" }
    ],
    value: [
      { fr: "Les blocages sont vus le jour même", ar: "العوائق تُكتشف في نفس اليوم" },
      { fr: "Moins d’appels entre bureau et chantier", ar: "مكالمات أقل بين المكتب والورشة" },
      { fr: "Un historique en cas de litige", ar: "سجل يُرجع إليه عند الخلاف" }
    ],
    images: [chantier1, chantier2]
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
      { fr: "Facture générée depuis la commande", ar: "فاتورة تُنشأ من الطلبية" }
    ],
    value: [
      { fr: "On sait quoi vendre et quoi racheter", ar: "معرفة ما يُباع وما يجب شراؤه" },
      { fr: "Moins d’erreurs de ressaisie", ar: "أخطاء أقل في إعادة الإدخال" },
      { fr: "La facturation suit sans attendre", ar: "الفوترة تتم دون انتظار" }
    ],
    images: [stock1, stock2]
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
      { fr: "Stock des consommables", ar: "مخزون المواد" }
    ],
    value: [
      { fr: "Un planning sans doublons", ar: "جدول دون تداخل" },
      { fr: "La cliente est reconnue à chaque visite", ar: "معرفة الزبونة في كل زيارة" },
      { fr: "Le stock ne surprend plus", ar: "لا مفاجآت في المخزون" }
    ],
    images: [agenda1, agenda2, agenda3]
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
      { fr: "Comparaison prévu et dépensé", ar: "مقارنة المقرر بالمصروف" }
    ],
    value: [
      { fr: "Un dépassement se voit tôt", ar: "التجاوز يظهر مبكراً" },
      { fr: "La marge de chaque chantier est lisible", ar: "ربح كل ورشة واضح" },
      { fr: "Les justificatifs sont retrouvés", ar: "الوثائق سهلة الإيجاد" }
    ],
    images: [budget1, budget2]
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
      { fr: "Demandes et livraisons suivies", ar: "متابعة الطلبات والتسليمات" }
    ],
    value: [
      { fr: "Moins d’heures perdues à attendre", ar: "ساعات انتظار أقل" },
      { fr: "Le matériel est partagé sans conflit", ar: "تقاسم العتاد دون تعارض" },
      { fr: "Les retards s’anticipent", ar: "توقّع التأخيرات" }
    ],
    images: [planning1, materiel1]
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
      { fr: "Livraison par wilaya", ar: "التوصيل حسب الولاية" }
    ],
    value: [
      { fr: "Moins d’appels pour un simple prix", ar: "اتصالات أقل لمجرد السعر" },
      { fr: "Des commandes même hors horaires", ar: "طلبات حتى خارج أوقات العمل" },
      { fr: "De nouveaux clients au-delà du quartier", ar: "زبائن جدد خارج الحي" }
    ],
    images: [materiaux1, materiaux2]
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
      { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" }
    ],
    value: [
      { fr: "Vendre dans d’autres wilayas", ar: "البيع في ولايات أخرى" },
      { fr: "Des commandes claires à préparer", ar: "طلبات واضحة للتحضير" },
      { fr: "Une marque reconnaissable", ar: "علامة يسهل تمييزها" }
    ],
    images: [epicerie1, epicerie2]
  }
];
const $$splitComponentImporter = () => import("./work._slug-DrjwdKQr.mjs");
const Route = createFileRoute("/work/$slug")({
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  loader: ({
    params
  }) => {
    if (!projects.some((p) => p.slug === params.slug)) throw notFound();
  },
  head: ({
    params
  }) => {
    const project = projects.find((p) => p.slug === params.slug);
    return {
      meta: [{
        title: `${project?.title.fr ?? "Projet"} | Noxis Studio`
      }]
    };
  }
});
const ServicesRoute = Route$4.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$5
});
const ContactRoute = Route$3.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$5
});
const IndexRoute = Route$2.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$5
});
const WorkIndexRoute = Route$1.update({
  id: "/work/",
  path: "/work/",
  getParentRoute: () => Route$5
});
const WorkSlugRoute = Route.update({
  id: "/work/$slug",
  path: "/work/$slug",
  getParentRoute: () => Route$5
});
const rootRouteChildren = {
  IndexRoute,
  ContactRoute,
  ServicesRoute,
  WorkSlugRoute,
  WorkIndexRoute
};
const routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
function DefaultErrorComponent({ error, reset }) {
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-8 w-8 text-destructive",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold tracking-tight text-foreground", children: "Something went wrong" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "An unexpected error occurred. Please try again." }),
    false,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const getRouter = () => {
  const router2 = createRouter({
    routeTree,
    context: {},
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$3 as R,
  serviceById as a,
  Route$1 as b,
  Route as c,
  projects as p,
  router as r,
  services as s,
  useI18n as u
};
