import type { Language } from "./i18n";

type LocalizedText = Record<Language, string>;

export type Perfume = {
  id: string;
  name: string;
  category: "women" | "men" | "arabic" | "french" | "oriental" | "unisex";
  price: number;
  family: LocalizedText;
  top: LocalizedText;
  heart: LocalizedText;
  base: LocalizedText;
  sizes: string;
  image: string;
  accent: string;
  description: Record<Language, string>;
};

const localized = (fr: string, en: string, ar: string): LocalizedText => ({ fr, en, ar });

export const perfumes: Perfume[] = [
  {
    id: "rose-eternelle", name: "Rose Éternelle", category: "women", price: 890,
    family: localized("Floral · Musqué", "Floral · Musky", "زهري · مسكي"),
    top: localized("Bergamote, poivre rose", "Bergamot, pink pepper", "البرغموت، الفلفل الوردي"),
    heart: localized("Rose de Damas, pivoine", "Damask rose, peony", "الورد الدمشقي، الفاوانيا"),
    base: localized("Musc blanc, bois de cachemire", "White musk, cashmere wood", "المسك الأبيض، خشب الكشمير"), sizes: "50 ml · 100 ml",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85", accent: "#b78383",
    description: { fr: "Une rose de Damas veloutée, cueillie à l'aube et enveloppée de muscs précieux.", en: "A velvety Damask rose, gathered at dawn and wrapped in precious musks.", ar: "وردة دمشقية مخملية قُطفت عند الفجر واحتضنتها خلاصات المسك الثمينة." },
  },
  {
    id: "oud-royale", name: "Oud Royale", category: "oriental", price: 1190,
    family: localized("Oriental · Boisé", "Oriental · Woody", "شرقي · خشبي"),
    top: localized("Safran, cardamome", "Saffron, cardamom", "الزعفران، الهيل"),
    heart: localized("Oud cambodgien, rose", "Cambodian oud, rose", "العود الكمبودي، الورد"),
    base: localized("Ambre, bois fumés", "Amber, smoked woods", "العنبر، الأخشاب المدخنة"), sizes: "50 ml · 100 ml",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85", accent: "#a77a3b",
    description: { fr: "Un oud profond et magnétique, relevé de safran et posé sur un ambre incandescent.", en: "A deep, magnetic oud brightened with saffron and grounded in glowing amber.", ar: "عود عميق آسر يلمع بالزعفران ويرتكز على عنبر دافئ." },
  },
  {
    id: "santal-imperial", name: "Santal Impérial", category: "men", price: 990,
    family: localized("Boisé · Épicé", "Woody · Spicy", "خشبي · متبّل"),
    top: localized("Poivre noir, bergamote", "Black pepper, bergamot", "الفلفل الأسود، البرغموت"),
    heart: localized("Bois de santal, iris", "Sandalwood, iris", "خشب الصندل، السوسن"),
    base: localized("Vétiver, fève tonka", "Vetiver, tonka bean", "نجيل الهند، حبوب التونكا"), sizes: "50 ml · 100 ml",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85", accent: "#a78c67",
    description: { fr: "Le santal crémeux rencontre le vétiver fumé dans une composition d'une élégance tranquille.", en: "Creamy sandalwood meets smoky vetiver in a composition of effortless elegance.", ar: "يلتقي خشب الصندل الكريمي بنجيل الهند المدخن في تركيبة تنبض بالأناقة." },
  },
  {
    id: "neroli-solaire", name: "Néroli Solaire", category: "french", price: 790,
    family: localized("Hespéridé · Floral", "Citrus · Floral", "حمضي · زهري"),
    top: localized("Néroli, citron de Sicile", "Neroli, Sicilian lemon", "النيرولي، ليمون صقلية"),
    heart: localized("Fleur d'oranger, jasmin", "Orange blossom, jasmine", "زهر البرتقال، الياسمين"),
    base: localized("Bois blonds, musc doux", "Blond woods, soft musk", "أخشاب فاتحة، مسك ناعم"), sizes: "50 ml · 100 ml",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85", accent: "#d3b46e",
    description: { fr: "La lumière d'un jardin méditerranéen, capturée entre néroli pétillant et fleur d'oranger.", en: "The light of a Mediterranean garden, captured between sparkling neroli and orange blossom.", ar: "نور حديقة متوسطية بين زهر النارنج المتألق وزهر البرتقال." },
  },
  {
    id: "ambre-sacre", name: "Ambre Sacré", category: "arabic", price: 1090,
    family: localized("Ambré · Oriental", "Amber · Oriental", "عنبرى · شرقي"),
    top: localized("Encens, cannelle", "Incense, cinnamon", "البخور، القرفة"),
    heart: localized("Labdanum, fleur d'oranger", "Labdanum, orange flower", "اللادن، زهر البرتقال"),
    base: localized("Ambre doré, vanille", "Golden amber, vanilla", "عنبر ذهبي، فانيليا"), sizes: "50 ml · 100 ml",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=85", accent: "#a96c3e",
    description: { fr: "Un ambre spirituel et enveloppant, inspiré par la chaleur des soirs de Marrakech.", en: "A spiritual, enveloping amber inspired by the warmth of Marrakech evenings.", ar: "عنبر روحاني دافئ مستوحى من أمسيات مراكش الساحرة." },
  },
  {
    id: "musc-velours", name: "Musc Velours", category: "unisex", price: 850,
    family: localized("Musqué · Poudré", "Musky · Powdery", "مسكي · بودري"),
    top: localized("Poire, aldéhydes", "Pear, aldehydes", "الكمثرى، الألدهيدات"),
    heart: localized("Iris, fleur de coton", "Iris, cotton flower", "السوسن، زهرة القطن"),
    base: localized("Musc blanc, bois de santal", "White musk, sandalwood", "المسك الأبيض، خشب الصندل"), sizes: "50 ml · 100 ml",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85&sat=-35", accent: "#b3a68f",
    description: { fr: "Un voile de musc seconde peau, doux, lumineux et délicieusement intime.", en: "A second-skin veil of musk: soft, luminous and deliciously intimate.", ar: "وشاح من المسك يلامس البشرة بنعومة وإشراق وقرب." },
  },
];
