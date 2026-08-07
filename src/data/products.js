// Mock product catalog. In a real app this would come from a CMS/API.
// Images are placeholder gradients (via /placeholder route) so the app
// runs without external image dependencies — swap `image` for real
// Figma-exported assets in /public/products when available.

export const COLORS = {
  green: "#2E7D32",
  red: "#D32F2F",
  yellow: "#F9A825",
  orange: "#EF6C00",
  cyan: "#00ACC1",
  blue: "#1E40AF",
  purple: "#6D28D9",
  pink: "#DB2777",
  white: "#FFFFFF",
  black: "#111111",
};

export const CATEGORIES = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
export const SIZES = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large"];
export const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];

export const products = [
  {
    id: "gradient-graphic-tshirt",
    name: "Gradient Graphic T-shirt",
    price: 145,
    originalPrice: null,
    discount: 0,
    rating: 3.5,
    reviewCount: 78,
    category: "T-shirts",
    style: "Casual",
    colors: ["white", "purple", "pink"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    bg: "#F0F0F0",
    tone: "#7c8ba1",
  },
  {
    id: "polo-with-tipping-details",
    name: "Polo with Tipping Details",
    price: 180,
    originalPrice: null,
    discount: 0,
    rating: 4.5,
    reviewCount: 112,
    category: "Shirts",
    style: "Casual",
    colors: ["red", "black"],
    sizes: ["Small", "Medium", "Large"],
    bg: "#F0F0F0",
    tone: "#b5566a",
  },
  {
    id: "black-striped-tshirt",
    name: "Black Striped T-shirt",
    price: 120,
    originalPrice: 150,
    discount: 20,
    rating: 5,
    reviewCount: 60,
    category: "T-shirts",
    style: "Casual",
    colors: ["black", "white"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    bg: "#F0F0F0",
    tone: "#222222",
  },
  {
    id: "skinny-fit-jeans",
    name: "Skinny Fit Jeans",
    price: 240,
    originalPrice: 260,
    discount: 8,
    rating: 3.5,
    reviewCount: 89,
    category: "Jeans",
    style: "Casual",
    colors: ["blue"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    bg: "#F0F0F0",
    tone: "#33517a",
  },
  {
    id: "checkered-shirt",
    name: "Checkered Shirt",
    price: 180,
    originalPrice: null,
    discount: 0,
    rating: 4.5,
    reviewCount: 45,
    category: "Shirts",
    style: "Formal",
    colors: ["red", "black", "blue"],
    sizes: ["Medium", "Large", "X-Large"],
    bg: "#F0F0F0",
    tone: "#7a2f3d",
  },
  {
    id: "sleeve-striped-tshirt",
    name: "Sleeve Striped T-shirt",
    price: 130,
    originalPrice: 160,
    discount: 20,
    rating: 4.5,
    reviewCount: 54,
    category: "T-shirts",
    style: "Casual",
    colors: ["orange", "black"],
    sizes: ["Small", "Medium", "Large"],
    bg: "#F0F0F0",
    tone: "#c1531f",
  },
  {
    id: "vertical-striped-shirt",
    name: "Vertical Striped Shirt",
    price: 212,
    originalPrice: 232,
    discount: 20,
    rating: 5,
    reviewCount: 32,
    category: "Shirts",
    style: "Formal",
    colors: ["green", "black"],
    sizes: ["Medium", "Large", "X-Large"],
    bg: "#F0F0F0",
    tone: "#4c6b4d",
  },
  {
    id: "courage-graphic-tshirt",
    name: "Courage Graphic T-shirt",
    price: 145,
    originalPrice: null,
    discount: 0,
    rating: 4,
    reviewCount: 41,
    category: "T-shirts",
    style: "Casual",
    colors: ["orange", "white"],
    sizes: ["Small", "Medium", "Large"],
    bg: "#F0F0F0",
    tone: "#d9622f",
  },
  {
    id: "loose-fit-bermuda-shorts",
    name: "Loose Fit Bermuda Shorts",
    price: 80,
    originalPrice: null,
    discount: 0,
    rating: 3,
    reviewCount: 22,
    category: "Shorts",
    style: "Casual",
    colors: ["blue"],
    sizes: ["Small", "Medium", "Large"],
    bg: "#F0F0F0",
    tone: "#6f88a8",
  },
  {
    id: "faded-skinny-jeans",
    name: "Faded Skinny Jeans",
    price: 210,
    originalPrice: null,
    discount: 0,
    rating: 4.5,
    reviewCount: 39,
    category: "Jeans",
    style: "Casual",
    colors: ["black"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    bg: "#F0F0F0",
    tone: "#1c1c1c",
  },
  {
    id: "one-life-graphic-tshirt",
    name: "One Life Graphic T-shirt",
    price: 260,
    originalPrice: 300,
    discount: 40,
    rating: 4.5,
    reviewCount: 1463,
    category: "T-shirts",
    style: "Casual",
    colors: ["green", "black", "blue"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    bg: "#F0F0F0",
    tone: "#5a5537",
    description:
      "This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.",
  },
  {
    id: "polo-with-contrast-trims",
    name: "Polo with Contrast Trims",
    price: 212,
    originalPrice: 242,
    discount: 20,
    rating: 4,
    reviewCount: 63,
    category: "Shirts",
    style: "Casual",
    colors: ["cyan", "white"],
    sizes: ["Small", "Medium", "Large"],
    bg: "#F0F0F0",
    tone: "#1a7d8c",
  },
];

export const reviews = [
  {
    id: "r1",
    name: "Samantha D.",
    verified: true,
    rating: 4.5,
    date: "August 14, 2023",
    quote:
      "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.",
  },
  {
    id: "r2",
    name: "Alex M.",
    verified: true,
    rating: 5,
    date: "August 15, 2023",
    quote:
      "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.",
  },
  {
    id: "r3",
    name: "Ethan R.",
    verified: true,
    rating: 4.5,
    date: "August 16, 2023",
    quote:
      "This t-shirt is a must-have for anyone who appreciates good design. The minimalist yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.",
  },
  {
    id: "r4",
    name: "Olivia P.",
    verified: true,
    rating: 4,
    date: "August 17, 2023",
    quote:
      "As a UX/UI enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.",
  },
  {
    id: "r5",
    name: "Liam K.",
    verified: true,
    rating: 5,
    date: "August 18, 2023",
    quote:
      "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.",
  },
  {
    id: "r6",
    name: "Ava H.",
    verified: true,
    rating: 4.5,
    date: "August 19, 2023",
    quote:
      "I'm not just wearing a t-shirt, I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this t-shirt a conversation starter.",
  },
];

export const testimonials = [
  {
    id: "t1",
    name: "Sarah M.",
    verified: true,
    rating: 5,
    quote:
      "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.\"",
  },
  {
    id: "t2",
    name: "Alex K.",
    verified: true,
    rating: 5,
    quote:
      "\"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.\"",
  },
  {
    id: "t3",
    name: "James L.",
    verified: true,
    rating: 5,
    quote:
      "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-trend with the latest fashion.\"",
  },
];

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product, count = 4) {
  return products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, count) .concat(
    products.filter((p) => p.id !== product.id && p.category !== product.category)
  ).slice(0, count);
}
