import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Eye,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import hero from "@/assets/hero-bio.jpg";
import prodHoney from "@/assets/prod-honey.jpg";
import prodOil from "@/assets/prod-oil.jpg";
import { categories, products, waLink, PHONE_DISPLAY, WHATSAPP } from "@/lib/products";
import { Reveal } from "@/components/Reveal";
import { BioArafaIcon } from "@/components/BioArafaIcon";
import { useLanguage } from "@/lib/i18n";
import { BUSINESS_ADDRESS, BUSINESS_LOCATION } from "@/lib/site";
import { terroirResearch } from "@/lib/research";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bio Arafa — منتجات طبيعية | عسل وزيت زيتون" },
      {
        name: "description",
        content:
          "Bio Arafa — عسل نقي، زيت زيتون بكر ممتاز، أعشاب وصابون طبيعي. طلب سريع عبر واتساب، توصيل في تونس.",
      },
      { property: "og:title", content: "Bio Arafa — منتجات طبيعية" },
      {
        property: "og:description",
        content: "عسل، زيت زيتون ومنتجات طبيعية 100%. توصيل سريع في تونس.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { lang, setLanguage } = useLanguage();
  const isArabic = lang === "ar";
  const [activeCat, setActiveCat] = useState<"all" | (typeof categories)[number]["slug"]>("all");

  const filtered = useMemo(
    () => (activeCat === "all" ? products : products.filter((p) => p.category === activeCat)),
    [activeCat],
  );

  const features = [
    {
      icon: Leaf,
      title: isArabic ? "100% طبيعي" : "100% Naturel",
      desc: isArabic ? "لا يوجد مبيدات ولا مواد حافظة." : "Zéro pesticide, zéro conservateur.",
    },
    {
      icon: ShieldCheck,
      title: isArabic ? "معتمد بيولوجيًا" : "Certifié Bio",
      desc: isArabic
        ? "تم فحصه واعتماده من قبل منتجين شركائنا."
        : "Contrôlé et validé par nos producteurs partenaires.",
    },
    {
      icon: Truck,
      title: isArabic ? "توصيل سريع" : "Livraison rapide",
      desc: isArabic ? "في كل تونس خلال 24–48 ساعة." : "Partout en Tunisie, en 24–48h.",
    },
  ];

  const copy = isArabic
    ? {
        nav: {
          products: "المنتجات",
          offers: "العروض",
          about: "من نحن",
          contact: "اتصل بنا",
        },
        hero: {
          badge: "متجر بيولوجي موثوق",
          title: "الطبيعة,",
          titleAccent: "بصدق.",
          subtitle:
            "تختار Bio Arafa لك أفضل المنتجات الطبيعية في تونس — عسل نقي، زيت زيتون بكر ممتاز، أعشاب وصابون حرفي.",
          ctaPrimary: "اكتشف منتجاتنا",
          ctaSecondary: "اطلب الآن",
          stat1Label: "طبيعي",
          stat2Label: "توصيل",
          stat3Label: "عميل سعيد",
        },
        sectionTitles: {
          products: "منتجات طبيعية",
          productsSubtitle: "نختار بعناية من المنتج إلى طاولتك.",
          offers: "عرض الشهر",
          about: "قصة Bio Arafa",
          research: "تراث غمراسن",
          contact: "ابدأ طلبك",
        },
        filters: {
          all: "الكل",
        },
        productCard: {
          details: "عرض التفاصيل",
          buy: "شراء",
        },
        offers: {
          description:
            "عبوة عسل نقي + زجاجة زيت زيتون بكر ممتاز وبسعر مناسب. اطلب الباقة عبر واتساب — توصيل مجاني إلى تطاوين.",
          cta: "احصل على العرض",
        },
        about: {
          intro:
            "ولدت من شغف بالطبيعة والحرف التونسية، تجمع Bio Arafa بين أفضل ما في أراضينا: عسل ذهبي بنكهة الأزهار البرية، زيت زيتون فاكهي مضغوط على البارد، وأعشاب مجففة تحت شمس زراعاتنا.",
          outro: "نعمل مباشرة مع صغار المنتجين المحليين، دون وسطاء، لنضمن لكم منتجات أصلية وسعرًا عادلًا.",
        },
        research: {
          intro:
            "نبني اختيارنا حول الأصل والموسم والحرف المحلي. هذه المعايير تجعل katalogنا أوضح وتجعلكم أكثر وضوحًا عند كل طلب.",
        },
        contact: {
          intro: "الأبسط: أرسل لنا رسالة عبر واتساب. سنرد عليك خلال اليوم.",
          whatsapp: "واتساب",
          phone: "الهاتف",
          hours: "الساعات",
          address: "العنوان",
          hoursValue: "الاثنين – السبت · 8:00 – 19:00",
        },
        footer: {
          tagline: "منتجات طبيعية أصلية · تونس",
          rights: "© {year} Bio Arafa. جميع الحقوق محفوظة.",
        },
        floating: "واتساب",
        languageSwitch: isArabic ? "FR" : "AR",
        categoryLabel: "اختيارنا",
        heroBadge: "متجر بيولوجي موثوق",
      }
    : {
        nav: {
          products: "Produits",
          offers: "Offres",
          about: "À propos",
          contact: "Contact",
        },
        hero: {
          badge: "Boutique bio de confiance",
          title: "La nature,",
          titleAccent: "honnêtement.",
          subtitle:
            "Bio Arafa sélectionne pour vous les meilleurs produits naturels de Tunisie — miel pur, huile d'olive extra vierge, herbes et savons artisanaux.",
          ctaPrimary: "Découvrir nos produits",
          ctaSecondary: "Commander",
          stat1Label: "Naturel",
          stat2Label: "Livraison",
          stat3Label: "Clients heureux",
        },
        sectionTitles: {
          products: "Produits bio",
          productsSubtitle: "Choisis avec soin, du producteur à votre table.",
          offers: "Offre du mois",
          about: "L'histoire de Bio Arafa",
          research: "Le terroir d'Omrasn",
          contact: "Passez commande",
        },
        filters: {
          all: "Tout",
        },
        productCard: {
          details: "Voir détails",
          buy: "Acheter",
        },
        offers: {
          description:
            "Un pot de miel pur + une bouteille d'huile d'olive extra vierge, à prix doux. Demandez votre pack sur WhatsApp — livraison offerte à Tataouine.",
          cta: "Réclamer l'offre",
        },
        about: {
          intro:
            "Née d'une passion pour la nature et le savoir-faire tunisien, Bio Arafa rassemble le meilleur de nos terres : un miel doré aux notes de fleurs sauvages, une huile d'olive fruitée pressée à froid, et des herbes séchées au soleil de nos oliveraies.",
          outro:
            "Nous travaillons directement avec de petits producteurs locaux, sans intermédiaires, pour vous garantir des produits authentiques et un prix juste.",
        },
        research: {
          intro:
            "Nous construisons notre sélection autour de l'origine, de la saison et du savoir-faire local. Ces repères rendent notre catalogue plus clair et chaque commande plus transparente.",
        },
        contact: {
          intro: "Le plus simple : envoyez-nous un message WhatsApp. On vous répond dans la journée.",
          whatsapp: "WhatsApp",
          phone: "Téléphone",
          hours: "Horaires",
          address: "Adresse",
          hoursValue: "Lun – Sam · 8h00 – 19h00",
        },
        footer: {
          tagline: "Produits bio authentiques · Tunisie",
          rights: "© {year} Bio Arafa. Tous droits réservés.",
        },
        floating: "WhatsApp",
        languageSwitch: isArabic ? "FR" : "AR",
        categoryLabel: "Notre sélection",
        heroBadge: "Boutique bio de confiance",
      };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <BioArafaIcon className="h-10 w-10" />
            <span className="font-serif text-xl font-semibold text-primary">Bio Arafa</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#products" className="hover:text-primary transition">
              {copy.nav.products}
            </a>
            <a href="#offers" className="hover:text-primary transition">
              {copy.nav.offers}
            </a>
            <a href="#about" className="hover:text-primary transition">
              {copy.nav.about}
            </a>
            <a href="#contact" className="hover:text-primary transition">
              {copy.nav.contact}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(isArabic ? "fr" : "ar")}
              className="rounded-full border border-primary/30 bg-background px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/5 transition"
            >
              {copy.languageSwitch}
            </button>
            <a
              href={waLink("Bonjour Bio Arafa, je souhaite plus d'infos sur vos produits.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-primary-glow transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-leaf)" }} />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-float -z-10" />
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" /> {copy.hero.badge}
              </span>
              <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-primary">
                {copy.hero.title}
                <br />
                <span className="italic text-primary-glow">{copy.hero.titleAccent}</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
                {copy.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-primary-glow transition"
                >
                  <ShoppingBag className="h-4 w-4" /> {copy.hero.ctaPrimary}
                </a>
                <a
                  href={waLink(isArabic ? "مرحبا Bio Arafa، أريد الطلب." : "Bonjour Bio Arafa, je souhaite commander.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-6 py-3 text-sm font-medium text-primary hover:bg-primary/5 transition"
                >
                  <MessageCircle className="h-4 w-4" /> {copy.hero.ctaSecondary}
                </a>
              </div>
              <div className="mt-10 flex items-center gap-8 text-sm text-muted-foreground">
                <div>
                  <div className="font-serif text-2xl text-primary font-semibold">100%</div>
                  {copy.hero.stat1Label}
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-semibold">24h</div>
                  {copy.hero.stat2Label}
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-semibold">+500</div>
                  {copy.hero.stat3Label}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-primary/5 -z-10" />
              <img
                src={hero}
                alt="Produits bio Bio Arafa"
                width={1600}
                height={1000}
                className="rounded-[2rem] shadow-[var(--shadow-soft)] w-full h-[420px] md:h-[520px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-[var(--shadow-card)] border border-border animate-float">
                <BioArafaIcon className="h-10 w-10" />
                <div className="text-sm">
                  <div className="font-semibold text-foreground">Bio Arafa</div>
                  <div className="text-muted-foreground text-xs">Depuis nos terres 🇹🇳</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 100}>
            <div className="h-full rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)] hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition duration-300">
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <span className="text-sm font-medium text-primary">{copy.categoryLabel}</span>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
              {copy.sectionTitles.products}
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">{copy.sectionTitles.productsSubtitle}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          <FilterPill
            active={activeCat === "all"}
            onClick={() => setActiveCat("all")}
            label={copy.filters.all}
            count={products.length}
          />
          {categories.map((c) => (
            <FilterPill
              key={c.slug}
              active={activeCat === c.slug}
              onClick={() => setActiveCat(c.slug)}
              label={`${c.emoji} ${isArabic ? c.labelAr : c.label}`}
              count={products.filter((p) => p.category === c.slug).length}
            />
          ))}
        </div>

        <div key={activeCat} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p, i) => (
            <article
              key={p.slug}
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
              className="group rounded-2xl overflow-hidden bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-1 transition duration-300 animate-in fade-in slide-in-from-bottom-4 flex flex-col"
            >
              <Link
                to="/produits/$slug"
                params={{ slug: p.slug }}
                className="relative aspect-square overflow-hidden block"
              >
                <img
                  src={p.image}
                  alt={isArabic ? p.nameAr : p.name}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
                />
                {p.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                    {p.tag}
                  </span>
                )}
              </Link>
              <div className="p-5 flex flex-col flex-1">
                <Link to="/produits/$slug" params={{ slug: p.slug }} className="block">
                  <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition">
                    {isArabic ? p.nameAr : p.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {isArabic ? p.shortAr : p.short}
                  </p>
                </Link>
                <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-serif text-primary">
                      dès <span className="text-lg font-semibold">{p.variants[0].price}</span> DT
                    </span>
                    <Link
                      to="/produits/$slug"
                      params={{ slug: p.slug }}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-glow transition"
                    >
                      <Eye className="h-4 w-4" /> {copy.productCard.details} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <a
                    href={waLink(isArabic ? `مرحبا Bio Arafa، أريد شراء ${isArabic ? p.nameAr : p.name}.` : `Bonjour Bio Arafa, je souhaite acheter ${p.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={isArabic ? `شراء ${isArabic ? p.nameAr : p.name}` : `Acheter ${p.name}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-3.5 py-2 text-xs font-medium hover:bg-primary-glow transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> {copy.productCard.buy}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Offers */}
      <section id="offers" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div
              className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-primary-foreground"
              style={{ background: "var(--gradient-hero)" }}
            >
              <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary-glow/30 blur-3xl animate-float" />
              <div className="relative grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1 text-xs font-medium">
                    <Sparkles className="h-3.5 w-3.5" /> {copy.sectionTitles.offers}
                  </span>
                  <h2 className="mt-4 font-serif text-4xl md:text-5xl font-semibold">
                    {isArabic ? "باقة الاكتشاف" : "Pack Découverte"}
                    <br />
                    <span className="italic text-accent">−15%</span>
                  </h2>
                  <p className="mt-4 text-primary-foreground/80 max-w-md">{copy.offers.description}</p>
                  <a
                    href={waLink(isArabic ? "مرحبا، أريد الاستفادة من باقة الاكتشاف -15%" : "Bonjour, je souhaite profiter de l'offre découverte -15%")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-primary hover:bg-accent hover:text-accent-foreground transition"
                  >
                    <MessageCircle className="h-4 w-4" /> {copy.offers.cta}
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <img
                    src={prodHoney}
                    alt=""
                    loading="lazy"
                    className="rounded-2xl aspect-square object-cover"
                  />
                  <img
                    src={prodOil}
                    alt=""
                    loading="lazy"
                    className="rounded-2xl aspect-square object-cover mt-8"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center"
      >
        <Reveal>
          <div className="mx-auto flex h-72 w-72 items-center justify-center animate-float">
            <BioArafaIcon className="h-64 w-64" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <span className="text-sm font-medium text-primary">{copy.nav.about}</span>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
              {copy.sectionTitles.about}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{copy.about.intro}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{copy.about.outro}</p>
          </div>
        </Reveal>
      </section>

      {/* Research */}
      <section id="terroir" className="max-w-7xl mx-auto px-6 py-20">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary">{copy.sectionTitles.research}</span>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
              {isArabic ? "تراث غمراسن" : "Le terroir d'Omrasn"}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{copy.research.intro}</p>
          </div>
        </Reveal>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {terroirResearch.map((note, i) => (
            <Reveal key={note.title} delay={i * 100}>
              <div className="h-full rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-card)]">
                <div className="text-3xl" aria-hidden="true">
                  {note.icon === "sun" ? "☀️" : note.icon === "water" ? "💧" : "🤲"}
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{note.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact + Map */}
      <section id="contact" className="bg-secondary/40 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <Reveal>
            <div>
              <span className="text-sm font-medium text-primary">{copy.nav.contact}</span>
              <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
                {copy.sectionTitles.contact}
              </h2>
              <p className="mt-4 text-muted-foreground">{copy.contact.intro}</p>

              <div className="mt-8 space-y-4">
                <a
                  href={waLink("Bonjour Bio Arafa, je souhaite passer commande.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)] hover:border-primary/50 transition"
                >
                  <div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">
                      {copy.contact.whatsapp}
                    </div>
                    <div className="font-medium text-foreground">{PHONE_DISPLAY}</div>
                  </div>
                </a>
                <a
                  href={`tel:+${WHATSAPP}`}
                  className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)] hover:border-primary/50 transition"
                >
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">
                      {copy.contact.phone}
                    </div>
                    <div className="font-medium text-foreground">{PHONE_DISPLAY}</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)]">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">
                      {copy.contact.hours}
                    </div>
                    <div className="font-medium text-foreground">{copy.contact.hoursValue}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)]">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">
                      {copy.contact.address}
                    </div>
                    <div className="font-medium text-foreground">{BUSINESS_ADDRESS}</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl overflow-hidden shadow-[var(--shadow-card)] border border-border min-h-[420px] h-full">
              <iframe
                title="Bio Arafa — carte"
                src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS_LOCATION.mapQuery)}&output=embed`}
                className="w-full h-full min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BioArafaIcon className="h-9 w-9" />
            <div>
              <div className="font-serif text-lg font-semibold text-primary">Bio Arafa</div>
              <div className="text-xs text-muted-foreground">{copy.footer.tagline}</div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">{copy.footer.rights.replace('{year}', String(new Date().getFullYear()))}</div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={waLink("Bonjour Bio Arafa !")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Discuter sur WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-primary-glow transition animate-pulse-ring"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="text-sm font-medium hidden sm:inline">{copy.floating}</span>
      </a>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
        active
          ? "border-primary bg-primary text-primary-foreground shadow-[var(--shadow-card)]"
          : "border-border bg-card text-foreground hover:border-primary/40 hover:text-primary"
      }`}
    >
      <span>{label}</span>
      <span
        className={`text-xs rounded-full px-2 py-0.5 ${
          active
            ? "bg-primary-foreground/20 text-primary-foreground"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
