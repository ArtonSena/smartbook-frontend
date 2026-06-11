export const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    price: 125000,
    cover: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&h=280&fit=crop",
    category: "Self Improvement",
    description: "Perubahan kecil yang membawa hasil luar biasa."
  },
  {
    id: 2,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 110000,
    cover: "https://images.unsplash.com/photo-1553729459-9e9b6f8e5b8c?w=200&h=280&fit=crop",
    category: "Finance",
    description: "Pelajaran abadi tentang kekayaan, ketamakan, dan kebahagiaan."
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    price: 95000,
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=280&fit=crop",
    category: "Productivity",
    description: "Aturan untuk fokus sukses di dunia yang terganggu."
  },
  {
    id: 4,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    price: 150000,
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=280&fit=crop",
    category: "Psychology",
    description: "Dua sistem yang menggerakkan cara berpikir kita."
  },
];

export const categories = [
  "Self Improvement",
  "Finance",
  "Productivity",
  "Psychology",
  "Fiksi",
  "Teknologi"
];

export const latestBooks = books.slice(0, 3); // 3 buku terbaru