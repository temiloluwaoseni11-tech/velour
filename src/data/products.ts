import productPerfume1 from "@/assets/product-perfume-1.jpg";
import productBodyOil from "@/assets/product-body-oil.jpg";
import productPerfume2 from "@/assets/product-perfume-2.jpg";
import productCandle from "@/assets/product-candle.jpg";
import productCream from "@/assets/product-cream.jpg";
import productPerfume3 from "@/assets/product-perfume-3.jpg";
import productGiftSet from "@/assets/product-gift-set.jpg";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "Perfume" | "Body Oil" | "Gift Set" | "Candle" | "Skincare";
  stock: number;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Rosé Velvet Eau de Parfum",
    description: "A delicate blend of Bulgarian rose, velvet musk, and warm amber. This signature scent wraps you in soft femininity with a lasting trail of elegance.",
    price: 128,
    image: productPerfume1,
    category: "Perfume",
    stock: 25,
    featured: true,
  },
  {
    id: "2",
    name: "Golden Petal Body Oil",
    description: "Nourish your skin with this luxurious blend of argan, rosehip, and 24K gold flakes. Leaves a luminous, dewy glow that lasts all day.",
    price: 85,
    image: productBodyOil,
    category: "Body Oil",
    stock: 30,
    featured: true,
  },
  {
    id: "3",
    name: "Midnight Bloom Rollerball",
    description: "A travel-friendly 10ml rollerball with notes of jasmine, vanilla orchid, and sandalwood. Perfect for touch-ups throughout the day.",
    price: 45,
    image: productPerfume2,
    category: "Perfume",
    stock: 50,
  },
  {
    id: "4",
    name: "Blush Peony Candle",
    description: "Hand-poured soy candle with notes of fresh peony, pink pepper, and cashmere wood. Burns for 60+ hours of pure luxury.",
    price: 62,
    image: productCandle,
    category: "Candle",
    stock: 40,
    featured: true,
  },
  {
    id: "5",
    name: "Silk Touch Hand Crème",
    description: "Ultra-hydrating formula with shea butter, rose water, and vitamin E. Absorbs instantly for silky-smooth hands with a subtle floral scent.",
    price: 38,
    image: productCream,
    category: "Skincare",
    stock: 60,
  },
  {
    id: "6",
    name: "Noir Désir Eau de Parfum",
    description: "A bold, sensual fragrance with dark rose, oud, and black vanilla. For the woman who commands attention wherever she goes.",
    price: 155,
    image: productPerfume3,
    category: "Perfume",
    stock: 15,
    featured: true,
  },
  {
    id: "7",
    name: "Bloom Essentials Gift Set",
    description: "The perfect gift for the woman who has everything. Includes our bestselling Rosé Velvet mini, Golden Petal Body Oil sample, and Silk Touch Hand Crème.",
    price: 195,
    image: productGiftSet,
    category: "Gift Set",
    stock: 20,
    featured: true,
  },
];

export const categories = ["All", "Perfume", "Body Oil", "Gift Set", "Candle", "Skincare"] as const;
