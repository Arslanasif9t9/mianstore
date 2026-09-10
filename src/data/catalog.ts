/**
 * Demo catalogue data for MIANSTORE.
 * Kept separate from UI so a real products API/database can replace it later
 * without touching any component.
 */
import catKids from "@/assets/cat-kids.jpg";
import catUniform from "@/assets/cat-uniform.jpg";
import catBeauty from "@/assets/cat-beauty.jpg";
import catInner from "@/assets/cat-inner.jpg";
import catFragrance from "@/assets/cat-fragrance.jpg";
import catGeneral from "@/assets/cat-general.jpg";
import pKidsBoy from "@/assets/p-kids-boy.jpg";
import pKidsGirl from "@/assets/p-kids-girl.jpg";
import pUniformShirt from "@/assets/p-uniform-shirt.jpg";
import pUniformTrouser from "@/assets/p-uniform-trouser.jpg";
import pLipstick from "@/assets/p-lipstick.jpg";
import pCream from "@/assets/p-cream.jpg";
import pPerfume from "@/assets/p-perfume.jpg";
import pBodyspray from "@/assets/p-bodyspray.jpg";
import pShampoo from "@/assets/p-shampoo.jpg";
import pSoap from "@/assets/p-soap.jpg";
import pInner from "@/assets/p-inner.jpg";
import pRoomspray from "@/assets/p-roomspray.jpg";

export type CategorySlug =
  | "kids-clothing"
  | "school-uniforms"
  | "makeup-beauty"
  | "under-garments"
  | "fragrances"
  | "general-store";

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: CategorySlug;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  tags?: Array<"new" | "featured" | "kids-boys" | "kids-girls">;
  ageGroup?: "0-2" | "3-5" | "6-9" | "10-13" | "14-16";
}

export const categories: Category[] = [
  {
    slug: "kids-clothing",
    name: "Kids Clothing",
    blurb: "Boys & girls, 0–16 years",
    image: catKids,
  },
  {
    slug: "school-uniforms",
    name: "School Uniforms",
    blurb: "Shirts, trousers & skirts",
    image: catUniform,
  },
  {
    slug: "makeup-beauty",
    name: "Makeup & Beauty",
    blurb: "Makeup, skincare & creams",
    image: catBeauty,
  },
  {
    slug: "under-garments",
    name: "Under Garments",
    blurb: "Everyday comfort for all",
    image: catInner,
  },
  {
    slug: "fragrances",
    name: "Fragrances",
    blurb: "Perfumes, body & room sprays",
    image: catFragrance,
  },
  {
    slug: "general-store",
    name: "General Store",
    blurb: "Shampoo, soap & daily care",
    image: catGeneral,
  },
];

export const products: Product[] = [
  {
    id: "k-01",
    name: "Soft Cotton Everyday Tee",
    category: "Kids Clothing",
    categorySlug: "kids-clothing",
    price: 1290,
    oldPrice: 1690,
    rating: 4.8,
    reviews: 126,
    image: pKidsBoy,
    tags: ["featured", "kids-boys"],
    ageGroup: "3-5",
  },
  {
    id: "k-02",
    name: "Floral Summer Frock",
    category: "Kids Clothing",
    categorySlug: "kids-clothing",
    price: 2150,
    oldPrice: 2650,
    rating: 4.9,
    reviews: 214,
    image: pKidsGirl,
    tags: ["featured", "new", "kids-girls"],
    ageGroup: "0-2",
  },
  {
    id: "k-03",
    name: "Little Explorer Play Set",
    category: "Kids Clothing",
    categorySlug: "kids-clothing",
    price: 1890,
    rating: 4.6,
    reviews: 88,
    image: pKidsBoy,
    tags: ["kids-boys"],
    ageGroup: "6-9",
  },
  {
    id: "k-04",
    name: "Printed Cotton Kurti",
    category: "Kids Clothing",
    categorySlug: "kids-clothing",
    price: 2490,
    rating: 4.7,
    reviews: 61,
    image: pKidsGirl,
    tags: ["kids-girls", "new"],
    ageGroup: "10-13",
  },
  {
    id: "k-05",
    name: "Teen Everyday Shirt",
    category: "Kids Clothing",
    categorySlug: "kids-clothing",
    price: 2290,
    rating: 4.5,
    reviews: 43,
    image: pKidsBoy,
    tags: ["kids-boys"],
    ageGroup: "14-16",
  },
  {
    id: "k-06",
    name: "Classic Party Dress",
    category: "Kids Clothing",
    categorySlug: "kids-clothing",
    price: 3190,
    oldPrice: 3990,
    rating: 4.8,
    reviews: 97,
    image: pKidsGirl,
    tags: ["kids-girls"],
    ageGroup: "6-9",
  },
  {
    id: "u-01",
    name: "Crisp White Uniform Shirt",
    category: "School Uniforms",
    categorySlug: "school-uniforms",
    price: 1450,
    rating: 4.7,
    reviews: 302,
    image: pUniformShirt,
    tags: ["featured"],
  },
  {
    id: "u-02",
    name: "Grey Pleated Trousers",
    category: "School Uniforms",
    categorySlug: "school-uniforms",
    price: 1890,
    oldPrice: 2290,
    rating: 4.6,
    reviews: 148,
    image: pUniformTrouser,
    tags: ["new"],
  },
  {
    id: "b-01",
    name: "Velvet Matte Lipstick",
    category: "Makeup & Beauty",
    categorySlug: "makeup-beauty",
    price: 990,
    oldPrice: 1350,
    rating: 4.7,
    reviews: 411,
    image: pLipstick,
    tags: ["featured"],
  },
  {
    id: "b-02",
    name: "Daily Glow Beauty Cream",
    category: "Makeup & Beauty",
    categorySlug: "makeup-beauty",
    price: 1250,
    rating: 4.5,
    reviews: 233,
    image: pCream,
    tags: ["new"],
  },
  {
    id: "f-01",
    name: "Amber Oud Eau de Parfum",
    category: "Fragrances",
    categorySlug: "fragrances",
    price: 4590,
    oldPrice: 5490,
    rating: 4.9,
    reviews: 176,
    image: pPerfume,
    tags: ["featured", "new"],
  },
  {
    id: "f-02",
    name: "Fresh Breeze Body Spray",
    category: "Fragrances",
    categorySlug: "fragrances",
    price: 850,
    rating: 4.4,
    reviews: 265,
    image: pBodyspray,
  },
  {
    id: "f-03",
    name: "Home Comfort Room Spray",
    category: "Fragrances",
    categorySlug: "fragrances",
    price: 1150,
    rating: 4.6,
    reviews: 74,
    image: pRoomspray,
    tags: ["new"],
  },
  {
    id: "g-01",
    name: "Herbal Care Shampoo 400ml",
    category: "General Store",
    categorySlug: "general-store",
    price: 780,
    oldPrice: 950,
    rating: 4.5,
    reviews: 512,
    image: pShampoo,
    tags: ["featured"],
  },
  {
    id: "g-02",
    name: "Gentle Moisture Soap (3 Pack)",
    category: "General Store",
    categorySlug: "general-store",
    price: 460,
    rating: 4.3,
    reviews: 389,
    image: pSoap,
  },
  {
    id: "i-01",
    name: "Pure Cotton Vest (3 Pack)",
    category: "Under Garments",
    categorySlug: "under-garments",
    price: 1390,
    oldPrice: 1690,
    rating: 4.6,
    reviews: 158,
    image: pInner,
    tags: ["featured", "new"],
  },
];

export const byTag = (tag: NonNullable<Product["tags"]>[number]) =>
  products.filter((p) => p.tags?.includes(tag));

export const byCategory = (slug: CategorySlug) =>
  products.filter((p) => p.categorySlug === slug);

export const kidsAgeGroups = [
  { id: "all", label: "All Ages" },
  { id: "0-2", label: "0–2 Years" },
  { id: "3-5", label: "3–5 Years" },
  { id: "6-9", label: "6–9 Years" },
  { id: "10-13", label: "10–13 Years" },
  { id: "14-16", label: "14–16 Years" },
  { id: "boys", label: "Boys" },
  { id: "girls", label: "Girls" },
] as const;

export const uniformGroups = [
  { name: "Boys Uniforms", note: "Shirts, trousers & ties" },
  { name: "Girls Uniforms", note: "Shirts, skirts & pinafores" },
  { name: "Shirts", note: "Wrinkle-resistant cotton" },
  { name: "Trousers", note: "Durable everyday fit" },
  { name: "Skirts", note: "Neat pleated finish" },
  { name: "Uniform Essentials", note: "Socks, belts & ties" },
];

export const reviews = [
  {
    name: "Ayesha K.",
    city: "Lahore",
    rating: 5,
    text: "Ordered school uniforms for both my kids. Stitching quality was better than I expected and delivery was quick.",
  },
  {
    name: "Bilal R.",
    city: "Rawalpindi",
    rating: 5,
    text: "Great range of perfumes and body sprays at fair prices. The packaging felt premium.",
  },
  {
    name: "Sana M.",
    city: "Karachi",
    rating: 4,
    text: "Love that clothing, beauty and daily grocery items are all in one place. Saves me so much time.",
  },
  {
    name: "Hassan A.",
    city: "Multan",
    rating: 5,
    text: "The kids clothing sizes were accurate and the fabric is soft. Will order again for Eid.",
  },
];

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Shop", href: "#categories" },
  { label: "Kids Clothing", href: "#kids" },
  { label: "School Uniforms", href: "#uniforms" },
  { label: "Makeup & Beauty", href: "#beauty" },
  { label: "Under Garments", href: "#categories" },
  { label: "Fragrances", href: "#fragrances" },
  { label: "General Store", href: "#daily-care" },
];

export const formatPKR = (value: number) =>
  `Rs ${value.toLocaleString("en-PK")}`;
