import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Nike Air Max 270 React",
    price: 200,
    discountPrice: 150,
    discountPercent: 25,
    ratingValue: 4.5,
    ratingCount: 120,
    isHot: true,
    colors: ["red", "blue", "black"],
    category: "Shoes",
    imageUrl: "https://via.placeholder.com/300x200",
  },
  {
    id: 2,
    name: "Adidas Runner",
    price: 180,
    discountPrice: 140,
    discountPercent: 22,
    ratingValue: 4.2,
    ratingCount: 80,
    isHot: false,
    colors: ["white", "green"],
    category: "Shoes",
    imageUrl: "https://via.placeholder.com/300x200",
  },
];
