import prodHoney from "@/assets/prod-honey.jpg";
import prodOil from "@/assets/prod-oil.jpg";
import prodHerbs from "@/assets/prod-herbs.jpg";
import prodSoap from "@/assets/prod-soap.jpg";

export const WHATSAPP = "21653910621";
export const PHONE_DISPLAY = "+216 53 910 621";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export type Category = {
  slug: "miel" | "huile" | "herbes" | "savons";
  label: string;
  labelAr: string;
  emoji: string;
};

export const categories: Category[] = [
  { slug: "miel", label: "Miel", labelAr: "عسل", emoji: "🍯" },
  { slug: "huile", label: "Huile d'olive", labelAr: "زيت زيتون", emoji: "🫒" },
  { slug: "herbes", label: "Herbes", labelAr: "أعشاب", emoji: "🌿" },
  { slug: "savons", label: "Savons", labelAr: "أصناف صابون", emoji: "🧼" },
];

export type Variant = { label: string; labelAr?: string; price: number };

export type Product = {
  slug: string;
  name: string;
  nameAr: string;
  category: Category["slug"];
  short: string;
  shortAr: string;
  description: string;
  descriptionAr: string;
  benefits: string[];
  benefitsAr: string[];
  variants: Variant[];
  image: string;
  tag?: string;
};

export const products: Product[] = [
  {
    slug: "miel-de-montagne",
    name: "Miel Pur de Montagne",
    nameAr: "عسل جبلي نقي",
    category: "miel",
    short: "Récolté à la main, cru et non filtré.",
    shortAr: "مقتطف يدويًا، خام وغير مصفى.",
    description:
      "Notre miel de montagne provient de ruches installées dans les collines du nord tunisien. Récolté à la main puis simplement filtré à froid, il conserve toutes ses enzymes, pollens et arômes floraux.",
    descriptionAr:
      "يأتي عسلنا الجبلي من خلايا نصبّت على تلال شمال تونس. يُجمع يدويًا ثم يُصفّى ببرودة بسيطة، فيحتفظ بجميع الإنزيمات وحبوب اللقاح والنكهات الزهرية.",
    benefits: ["100% pur, non chauffé", "Riche en antioxydants", "Récolte limitée 2025"],
    benefitsAr: ["نقي 100% وغير مسخّن", "غني بمضادات الأكسدة", "محصول محدود 2025"],
    variants: [
      { label: "Pot 250g", labelAr: "علبة 250 غ", price: 18 },
      { label: "Pot 500g", labelAr: "علبة 500 غ", price: 32 },
      { label: "Pot 1kg", labelAr: "علبة 1 كغ", price: 58 },
    ],
    image: prodHoney,
    tag: "Best-seller",
  },
  {
    slug: "miel-de-thym",
    name: "Miel de Thym Sauvage",
    nameAr: "عسل الزعتر البري",
    category: "miel",
    short: "Puissant, aromatique, aux notes herbacées.",
    shortAr: "قوي ومشبع بالنكهة العشبية.",
    description:
      "Un miel monofloral rare, récolté sur les plateaux couverts de thym sauvage. Reconnu pour ses vertus apaisantes sur la gorge.",
    descriptionAr:
      "عسل أحادي الزهور نادر، يُجمع من السهول المغطاة بالزعتر البري. معروف بخصائصه المهدئة للحلق.",
    benefits: ["Apaise la gorge", "Arôme intense", "Origine Kasserine"],
    benefitsAr: ["يهدئ الحلق", "نكهة قوية", "أصل من قصرين"],
    variants: [
      { label: "Pot 250g", labelAr: "علبة 250 غ", price: 22 },
      { label: "Pot 500g", labelAr: "علبة 500 غ", price: 40 },
    ],
    image: prodHoney,
  },
  {
    slug: "huile-olive-extra-vierge",
    name: "Huile d'Olive Extra Vierge",
    nameAr: "زيت زيتون بكر ممتاز",
    category: "huile",
    short: "Pressée à froid, fruitée et intense.",
    shortAr: "مضغوط على البارد، فاكهي وقوي.",
    description:
      "Issue de nos oliveraies tunisiennes, cette huile est pressée à froid dans les 24h suivant la récolte. Fruité intense, finale poivrée.",
    descriptionAr:
      "مستخرج من بساتين الزيتون التونسية، يُضغط على البارد خلال 24 ساعة من الحصاد. فاكهي وقوي، بنهاية فلفلية.",
    benefits: ["Pressée à froid", "Acidité < 0,3%", "Récolte 2025"],
    benefitsAr: ["مضغوط على البارد", "حمضية أقل من 0.3%", "حصاد 2025"],
    variants: [
      { label: "Bouteille 500ml", labelAr: "زجاجة 500 مل", price: 24 },
      { label: "Bouteille 1L", labelAr: "زجاجة 1 لتر", price: 42 },
      { label: "Bidon 5L", labelAr: "برميل 5 ل", price: 180 },
    ],
    image: prodOil,
    tag: "Récolte 2025",
  },
  {
    slug: "huile-nigelle",
    name: "Huile de Nigelle Pure",
    nameAr: "زيت الحبة السوداء النقي",
    category: "huile",
    short: "Habba sawda pressée à froid.",
    shortAr: "حبّة سوداء مضغوطة على البارد.",
    description:
      "Huile de nigelle 100% pure, extraite par première pression à froid. Utilisée depuis des siècles pour ses bienfaits sur l'immunité et la peau.",
    descriptionAr:
      "زيت الحبة السوداء 100% نقي، مستخلص بالضغط الأول على البارد. استُخدم منذ قرون لفوائده على المناعة والجلد.",
    benefits: ["Pressée à froid", "100% pure", "Multi-usages"],
    benefitsAr: ["مضغوط على البارد", "نقي 100%", "متعدد الاستخدامات"],
    variants: [
      { label: "Flacon 100ml", labelAr: "قارورة 100 مل", price: 28 },
      { label: "Flacon 250ml", labelAr: "قارورة 250 مل", price: 62 },
    ],
    image: prodOil,
  },
  {
    slug: "herbes-aromatiques",
    name: "Trio d'Herbes Aromatiques",
    nameAr: "مجموعة أعشاب عطرية",
    category: "herbes",
    short: "Thym, romarin, lavande — séchés au soleil.",
    shortAr: "زعتر، إكليل الجبل، لافندر — مجففة تحت الشمس.",
    description:
      "Un trio d'herbes cueillies à la main et séchées naturellement au soleil, pour parfumer plats, infusions et huiles.",
    descriptionAr:
      "مجموعة من الأعشاب تُجمع يدويًا وتُجفف طبيعيًا تحت الشمس، لتعطي نكهة رائعة للأطباق والشاي والزيوت.",
    benefits: ["Séchage naturel", "Sans traitement", "Origine locale"],
    benefitsAr: ["تجفيف طبيعي", "بدون معالجة", "أصل محلي"],
    variants: [
      { label: "Sachet 50g", labelAr: "كيس 50 غ", price: 9 },
      { label: "Sachet 150g", labelAr: "كيس 150 غ", price: 22 },
    ],
    image: prodHerbs,
  },
  {
    slug: "romarin-sauvage",
    name: "Romarin Sauvage",
    nameAr: "إكليل الجبل البري",
    category: "herbes",
    short: "Cueillette sauvage du Cap Bon.",
    shortAr: "مقتطف من غابات رأس الطيب.",
    description:
      "Feuilles de romarin sauvage cueillies dans les maquis du Cap Bon. Parfait en infusion, en cuisine ou pour parfumer une huile maison.",
    descriptionAr:
      "أوراق إكليل الجبل البري تُجمع من غابات رأس الطيب. مثالي للشاي والطبخ أو لإعطاء نكهة زيوت منزلية.",
    benefits: ["Cueillette sauvage", "Séché à l'ombre", "Arôme puissant"],
    benefitsAr: ["جمع بري", "مجفف في الظل", "نكهة قوية"],
    variants: [
      { label: "Sachet 50g", labelAr: "كيس 50 غ", price: 8 },
      { label: "Sachet 150g", labelAr: "كيس 150 غ", price: 20 },
    ],
    image: prodHerbs,
  },
  {
    slug: "savon-olive",
    name: "Savon à l'Huile d'Olive",
    nameAr: "صابون بزيت الزيتون",
    category: "savons",
    short: "Fabriqué à froid, doux pour toutes peaux.",
    shortAr: "مصنوع على البارد، لطيف لجميع الأنواع.",
    description:
      "Savon saponifié à froid, à base de notre huile d'olive extra vierge. Enrichi en fleurs séchées pour un moment de soin quotidien.",
    descriptionAr:
      "صابون مصنّع على البارد، مصنوع من زيت الزيتون البكر الممتاز. يُغنى بأزهار مجففة لوقت عناية يومي.",
    benefits: ["Saponification à froid", "Sans huile de palme", "Fait main"],
    benefitsAr: ["تصبن على البارد", "بدون زيت النخيل", "مصنوع يدويًا"],
    variants: [
      { label: "Bar 100g", labelAr: "شريط 100 غ", price: 12 },
      { label: "Lot de 3", labelAr: "3 قطع", price: 32 },
    ],
    image: prodSoap,
    tag: "Fait main",
  },
  {
    slug: "savon-nigelle",
    name: "Savon Nigelle & Miel",
    nameAr: "صابون الحبة السوداء والعسل",
    category: "savons",
    short: "Purifiant, pour peaux mixtes à grasses.",
    shortAr: "منظف، للجلد المختلط أو الدهني.",
    description:
      "Savon artisanal enrichi en huile de nigelle et miel pur. Purifie sans agresser, laisse la peau douce.",
    descriptionAr:
      "صابون حرفي مُغنى بزيت الحبة السوداء والعسل النقي. ينظف دون إزعاج ويترك الجلد ناعمًا.",
    benefits: ["Purifiant", "Enrichi au miel", "Fait main"],
    benefitsAr: ["منظف", "مغنى بالعسل", "مصنوع يدويًا"],
    variants: [
      { label: "Bar 100g", labelAr: "شريط 100 غ", price: 14 },
      { label: "Lot de 3", labelAr: "3 قطع", price: 38 },
    ],
    image: prodSoap,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
