export const articles = [
  { title: "Volume 1", text: "Heavyweight basics for after dark.", image: "/vol1.webp" },
  { title: "Volume 2", text: "Washed black with a raw print.", image: "/vol2.webp" },
];

export const products = [
  {
    name: "Hoodie",
    price: 219000,
    originalPrice: 259000,
    colors: [
      { name: "Black", hex: "#111111", image: "/blackhoodie.webp", gallery: ["/blackhoodie2.jpg", "/blackhoodie3.jpg"] },
      { name: "Grey", hex: "#8b8d91", image: "/greyhoodie.webp", gallery: ["/blackhoodie2.jpg", "/blackhoodie3.jpg"] },
    ],
    sizeChart: [["S", "-", "-"], ["M", "-", "-"], ["L", "-", "-"], ["XL", "-", "-"]],
  },
  {
    name: "Crewneck",
    price: 189000,
    originalPrice: 209000,
    colors: [
      { name: "Black", hex: "#111111", image: "/blackcrewneck.webp", gallery: ["/blackhoodie2.jpg", "/blackhoodie3.jpg"] },
      { name: "Grey", hex: "#8b8d91", image: "/greycrewneck.webp", gallery: ["/blackhoodie2.jpg", "/blackhoodie3.jpg"] },
      { name: "White", hex: "#f2f2f2", image: "/whitecrewneck.webp", gallery: ["/blackhoodie2.jpg", "/blackhoodie3.jpg"] },
    ],
    sizeChart: [["S", "-", "-"], ["M", "-", "-"], ["L", "-", "-"], ["XL", "-", "-"]],
  },
];