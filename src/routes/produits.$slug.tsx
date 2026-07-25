import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Leaf, MapPin, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { getProduct, products, waLink, type Product } from "@/lib/products";
import { Reveal } from "@/components/Reveal";
import { BioArafaIcon } from "@/components/BioArafaIcon";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/produits/$slug")({
  loader: ({ params }): { product: NonNullable<ReturnType<typeof getProduct>> } => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const title = p ? `${p.name} — Bio Arafa` : "منتج — Bio Arafa";
    const desc = p?.short ?? "منتجات طبيعية Bio Arafa";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="font-serif text-3xl text-primary">المنتج غير موجود</h1>
        <Link to="/" className="mt-4 inline-block text-primary underline">
          العودة
        </Link>
      </div>
    </div>
  ),
  component: ProductPage,
});

function buildBuyMessage(product: Product, variant: Product["variants"][number], isArabic: boolean) {
  const productName = isArabic ? product.nameAr : product.name;
  const variantLabel = isArabic ? (variant.labelAr ?? variant.label) : variant.label;
  return isArabic
    ? `مرحبا Bio Arafa، أريد شراء ${productName} (${variantLabel}) بسعر ${variant.price} دينار.`
    : `Bonjour Bio Arafa, je souhaite acheter ${productName} (${variantLabel}) pour ${variant.price} DT.`;
}

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const { lang, setLanguage } = useLanguage();
  const isArabic = lang === "ar";
  const [variantIdx, setVariantIdx] = useState(0);
  const variant = product.variants[variantIdx];

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const copy = isArabic
    ? {
        back: "العودة إلى المتجر",
        home: "الرئيسية",
        buy: "شراء عبر واتساب",
        question: "أطرح سؤالًا",
        visit: "مكان الزيارة / الاستلام",
        location: "القرية الحرفية غمراسن 3220",
        maybe: "قد يعجبك أيضًا",
        format: "الصيغة",
        details: "التفاصيل",
      }
    : {
        back: "Back to shop",
        home: "Home",
        buy: "Buy via WhatsApp",
        question: "Ask a question",
        visit: "Pickup / visit location",
        location: "قرية الحرفية غمراسن 3220",
        maybe: "You may also like",
        format: "Format",
        details: "Details",
      };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 backdrop-blur-lg bg-background/80 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <BioArafaIcon className="h-10 w-10" />
            <span className="font-serif text-xl font-semibold text-primary">Bio Arafa</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(isArabic ? "fr" : "ar")}
              className="rounded-full border border-primary/30 bg-background px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/5 transition"
            >
              {isArabic ? "FR" : "AR"}
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition"
            >
              <ArrowLeft className="h-4 w-4" /> {copy.back}
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <nav className="text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary">
            {copy.home}
          </Link>
          <span className="mx-2">/</span>
          <Link to="/" hash={`cat-${product.category}`} className="hover:text-primary capitalize">
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{isArabic ? product.nameAr : product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-primary/5 -z-10" />
              <img
                src={product.image}
                alt={isArabic ? product.nameAr : product.name}
                className="w-full aspect-square object-cover rounded-[2rem] shadow-[var(--shadow-soft)]"
              />
              {product.tag && (
                <span className="absolute top-5 left-5 rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
                  {product.tag}
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <span className="text-sm font-medium text-primary capitalize">
                {product.category}
              </span>
              <h1 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary leading-tight">
                {isArabic ? product.nameAr : product.name}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                {isArabic ? product.descriptionAr : product.description}
              </p>

              <ul className="mt-6 space-y-2">
                {(isArabic ? product.benefitsAr : product.benefits).map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {copy.format}
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((v, i) => (
                    <button
                      key={v.label}
                      onClick={() => setVariantIdx(i)}
                      className={`rounded-xl border px-4 py-3 text-sm transition ${
                        i === variantIdx
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border hover:border-primary/40 text-foreground"
                      }`}
                    >
                      <span className="font-medium">{isArabic ? (v.labelAr ?? v.label) : v.label}</span>
                      <span className="ml-2 font-serif text-primary">{v.price} DT</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-baseline gap-3">
                <span className="font-serif text-5xl font-semibold text-primary">
                  {variant.price}
                </span>
                <span className="text-lg text-muted-foreground">DT</span>
                <span className="text-sm text-muted-foreground">· {variant.label}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={waLink(buildBuyMessage(product, variant, isArabic))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-glow px-6 py-3.5 text-primary-foreground font-medium shadow-[var(--shadow-soft)] transition"
                >
                  <MessageCircle className="h-5 w-5" /> {copy.buy}
                </a>
                <a
                  href={waLink(isArabic ? `مرحبا، أريد مزيدًا من المعلومات عن ${isArabic ? product.nameAr : product.name}` : `Bonjour, je souhaite plus d'informations sur ${product.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-6 py-3.5 text-primary hover:bg-primary/5 transition font-medium"
                >
                  {copy.question}
                </a>
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
                <div className="flex items-start gap-3">
                  <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">
                      {copy.visit}
                    </div>
                    <div className="mt-1 font-medium text-foreground">{copy.location}</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 text-xs">
                {[
                  { icon: Leaf, t: isArabic ? "100% طبيعي" : "100% naturel" },
                  { icon: ShieldCheck, t: isArabic ? "معتمد بيولوجيًا" : "Certifié bio" },
                  { icon: Truck, t: isArabic ? "توصيل خلال 24–48 ساعة" : "Livraison en 24–48h" },
                ].map((f) => (
                  <div
                    key={f.t}
                    className="rounded-xl border border-border bg-card p-3 text-center"
                  >
                    <f.icon className="h-5 w-5 text-primary mx-auto mb-1" />
                    <span className="text-muted-foreground">{f.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <div className="mt-20 md:mt-28">
            <h2 className="font-serif text-3xl font-semibold text-primary mb-8">{copy.maybe}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <Link
                    to="/produits/$slug"
                    params={{ slug: p.slug }}
                    className="group block rounded-2xl overflow-hidden bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] transition"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-lg font-semibold text-foreground">{isArabic ? p.nameAr : p.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{isArabic ? p.shortAr : p.short}</p>
                      <div className="mt-3 font-serif text-primary">
                        dès {p.variants[0].price} DT
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
