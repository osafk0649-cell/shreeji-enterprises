import { extraProducts, originalMedia, galleries } from "@/lib/original-content";
const U = "https://www.shreejienterprise.com/wp-content/uploads";
const asset = (url: string) => originalMedia[url] ?? url;

const sourceIMG = {
  logo: `${U}/2023/09/logo.svg`,
  morgan: `${U}/2026/10/morgan.png`,
  thermal: `${U}/2026/10/thermal.png`,
  cumi: `${U}/2026/10/cumi.png`,
  map: `${U}/2023/09/map.png`,
  associates: [
    `${U}/2026/10/Image.png`,
    `${U}/2026/10/morgan.png`,
    `${U}/2026/10/Image-1-1.png`,
    `${U}/2026/10/cumi-1.png`,
    `${U}/2026/10/shivam.png`,
  ],
};

export const IMG = {
  logo: asset(sourceIMG.logo), morgan: asset(sourceIMG.morgan), thermal: asset(sourceIMG.thermal),
  cumi: asset(sourceIMG.cumi), map: asset(sourceIMG.map), associates: sourceIMG.associates.map(asset),
};

export const EVENTS = [
  { slug: "sub-dealers-meet-2014", title: "Sub Dealer’s Meet 2014", images: galleries["sub-dealers-meet-2014"] },
  { slug: "indian-ceramics-exhibition-2016", title: "Indian Ceramics Exhibition 2016", images: galleries["indian-ceramics-exhibition-2016"] },
];

export const SOCIAL = {
  facebook: "https://www.facebook.com/ShreejiEnterprises",
  linkedin: "https://www.linkedin.com/company/shreeji-enterprises/",
};

export const CONTACTS = [
  { name: "Paresh Bahuguna", phone: "+91 9824 076 542", tel: "+919824076542" },
  { name: "Amitesh Gupta", phone: "+91 9924 811 003", tel: "+919924811003" },
  { name: "Alpesh Gupta", phone: "+91 9824 013 885", tel: "+919824013885" },
];

export const EMAIL = "sales@shreejienterprise.com";

export const OFFICES = [
  {
    title: "Ahmedabad New Office",
    lines: ["201, Abhijit III, Near Mithakali Six Road", "Opp. Mayor’s Bungalow, Ellisbridge", "Ahmedabad Gujarat 380006", "India"],
  },
  {
    title: "Ahmedabad Office",
    lines: ["16 Laxmi Chambers, Navjivan Press Road", "Opp. Old High Court", "Ahmedabad Gujarat 380014", "India"],
  },
];

export const INDUSTRIES = [
  "Sanitary Ware", "Wall & Floor Tiles", "Vitrified Tiles", "Crockery", "Porcelain", "Glass",
  "Textile", "Cement", "Power", "Iron & Steel", "Rolling Mills",
];

export type Variant = { name: string; temp: string; image?: string };
export type Product = {
  slug: string;
  title: string;
  image: string;
  brand?: string;
  variants?: Variant[];
  description?: string[];
  features?: string[];
  applications?: string[];
  specs?: [string, string, string][];
  properties?: string[];
  datasheet?: string;
};

const sourceProducts: Product[] = [
  {
    slug: "ceramic-fibre-blanket",
    title: "Ceramic Fibre Blanket",
    image: `${U}/2026/10/blanket-1.jpg`,
    brand: "Murugappa Morgan Thermal Ceramics Ltd.",
    variants: [
      { name: "Cerawool Blanket", temp: "1200 C" },
      { name: "Cera Blanket", temp: "1260 C" },
      { name: "Cerachem Blanket", temp: "1425 C" },
      { name: "Superwool Blanket", temp: "1200 C" },
    ],
  },
  {
    slug: "ceramic-fibre-boards",
    title: "Ceramic Fibre Boards",
    image: `${U}/2026/10/Ceramic-Fibre-Board-1.jpg`,
    brand: "Murugappa Morgan Thermal Ceramics Ltd.",
    variants: [
      { name: "AZS Board", temp: "1400 C" },
      { name: "STD Board", temp: "1260 C" },
      { name: "HS 45 Board", temp: "1260 C" },
      { name: "E Board", temp: "1100 C" },
      { name: "Block 607", temp: "1100 C" },
    ],
  },
  {
    slug: "superwool-blanket",
    title: "Superwool Blanket",
    image: `${U}/2026/10/blanket-1.jpg`,
    datasheet: `${U}/2024/09/pdf_Superwool.pdf`,
    description: [
      "Superwool® Plus offers the same benefits as the other members of the Superwool family but with improved handling strength and enhanced thermal properties. Superwool® Plus is manufactured from pure raw materials using a new manufacturing technology. In addition to enhanced thermal properties, large nuisance dust particles have been effectively eliminated making the product soft to the touch and less irritating during use.",
      "Superwool® Plus Blanket is made of long Superwool fibres having the same chemical formulation as the original and well proven Superwool 607® product. It is available in a wide range of thicknesses and densities. It exhibits outstanding insulating properties at elevated temperatures.",
      "Superwool® Plus Blanket has excellent thermal stability and retains its original soft fibrous structure up to its maximum continuous use temperature. Superwool® Plus is needled from both sides and possesses high strength, before and after heating. Superwool® Plus Blanket contains neither binder nor lubricant and does not emit any fumes or smell during the first firing. Superwool® Plus is flexible, easy to cut and shape and easy to install. (CAS number: 329211-92-9).",
    ],
    features: [
      "Exceptional thermal insulating performance, compared with industry standards",
      "Free of binder or lubricant",
      "Thermal stability",
      "Low heat storage",
      "Good resistance to tearing",
      "Flexible and resilient",
      "Immune to thermal shock",
      "Good sound absorption",
      "Exonerated from any carcinogenic classification under nota Q of directive 97/69EC",
    ],
    properties: [
      "Classification temperature: 1200°C / 2192°F EN 1094",
      "Colour: White",
      "Specific gravity: 64, 96, 128, 160 kg/m3 (4, 6, 8, 10) lbs/ft3",
      "Tensile strength: 128 kg/m3 75 kPa",
    ],
  },
  {
    slug: "fiber-cement-board",
    title: "Fiber Cement Board",
    image: `${U}/2026/10/Fiber-Cement-Board-main-2.jpg`,
    datasheet: `${U}/2024/09/Fiber-Cement-Board.Data_.pdf`,
    description: [
      "Fiber cement board is a stable performance and light weight building & decoration board used cement as major and natural fiber reinforced, with the process of pulping, emulsion, forming pressing, autoclaving, drying and surface treatment. The color is gray. With the sanding surface, thickness uniformity is better and grain is clearer. And because of the cement, the strength is higher, and waterproof performance is much better. So fiber cement board is the highest quality product in the domestic and foreign building materials market.",
    ],
  },
  {
    slug: "ceramic-bulk-fibre",
    title: "Ceramic Bulk Fibre",
    image: `${U}/2026/10/Bulk-Fiber-2.jpg`,
    brand: "Murugappa Morgan Thermal Ceramics Ltd.",
    variants: [
      { name: "Cerachem Bulk Fibre", temp: "1425 C" },
      { name: "Cera Bulk Fibre", temp: "1260 C" },
      { name: "Cerawool Bulk Fibre", temp: "1200 C" },
    ],
  },
  {
    slug: "grinding-media",
    title: "Ceramic Grinding Media",
    image: `${U}/2026/10/grinding-media-1.jpg`,
    datasheet: `${U}/2024/09/pdf_grinding-media.pdf`,
    features: [
      "High hardness ensures prolonged resistance to chipping and cracking",
      "Long term benefits are attractive as it is a cost effective alternative to conventional media",
      "Media replacement and make-up charge levels drop significantly with the use of CUMITUFF High Alumina Grinding media",
      "Media induced product contamination is practically nil when CUMITUFF is used, leading to better quality mill output",
    ],
    applications: [
      "Granito / Tiles Floor and wall tiles",
      "Ceramic Glazes / Fritz and colours",
      "Paints / Food Industry",
      "Mineral Processing (Zirflour, Quartz, Silica, Feldspar, Calcite)",
    ],
    specs: [
      ["Alumina Content", "%", "90"],
      ["Density", "g/cc", "3.55"],
      ["Colour", "–", "White"],
      ["Flexural Strength", "MPa", "270"],
      ["Rock well Hardness", "R45N%", "75"],
      ["Vickers Hardness (HV10)", "Kg/mm2", "1030"],
      ["Vickers Hardness (HV5)", "Kg/mm2", "1060"],
      ["Vickers Hardness (HV1)", "Kg/mm2", "1400"],
      ["Vickers Hardness (HV0.5)", "Kg/mm2", "1460"],
      ["Fracture Toughness", "MPa.m0.5", "3-4"],
      ["Thermal Expansion Coefficient (25 – 1000°C)", "1X10-6/°c", "8.0"],
    ],
  },
  {
    slug: "morgan-insulation-bricks",
    title: "Morgan Insulation Bricks",
    image: `${U}/2026/10/Insulation-Bricks.jpg`,
    brand: "Murugappa Morgan Thermal Ceramics Ltd.",
    variants: ["TJM 28", "TJM 26", "TJM 23", "JM 28", "JM 26", "JM 23"].map((n) => ({
      name: `${n} Bricks`,
      temp: "1300-1500°C",
    })),
  },
];

export const PRODUCTS: Product[] = [...sourceProducts, ...extraProducts].map((product: Product) => ({
  ...product,
  image: asset(product.image),
  ...(product.datasheet ? { datasheet: asset(product.datasheet) } : {}),
}));

export const PRODUCT_GROUPS = [
  { title: "Murugappa Morgan Thermal Ceramics", slugs: ["ceramic-fibre-blanket", "ceramic-fibre-boards", "ceramic-fibre-modules", "ceramic-fibre-textiles", "ceramic-fibre-paper", "morgan-insulation-bricks", "ceramic-bulk-fibre", "mmtcl-other-products"] },
  { title: "Shreeji Products", slugs: ["fiber-cement-board", "superwool-blanket"] },
  { title: "Carborundum Universal Ltd.", slugs: ["insulation-bricks-2", "super-refractory", "cumituff-products", "grinding-media"] },
  { title: "Ceratec Tiles India Pvt. Ltd.", slugs: ["mortars", "castables"] },
  { title: "MAFTEC", slugs: ["maftec-blanket"] },
  { title: "Other Products", slugs: ["maithan-bricks", "bhilwara-insulation-bricks", "shivam-insulation-bricks"] },
];
export const findProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
