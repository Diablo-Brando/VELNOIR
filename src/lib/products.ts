export const articles = [
  { title: "Volume 1", text: "Heavyweight basics for after dark.", image: "/vol1.webp", mobile: "/vol1-m.webp" },
  { title: "Volume 2", text: "Washed black with a raw print.", image: "/vol2.webp", mobile: "/vol2-m.webp" },
];

export const products = [
  {
    name: "Hoodie",
    price: 219000,
    originalPrice: 250000,
    colors: [
      { name: "Black", hex: "#111111", image: "/blackhoodie.jpeg", gallery: ["/blackhoodie2.webp", "/blackhoodie3.jpeg"] },
      { name: "Grey", hex: "#8b8d91", image: "/greyhoodie.jpeg", gallery: ["/greyhoodie2.jpeg", "/greyhoodie3.JPEG"] },
    ],
    sizeChart: [["S", "108", "61", "57"], ["M", "114", "64", "59"], ["L", "120", "67", "61"], ["XL", "126", "70", "63"], ["XXL", "132", "73", "65"]],
  },
  {
    name: "Crewneck",
    price: 189000,
    originalPrice: 215000,
    colors: [
      { name: "Black", hex: "#111111", image: "/blackcrewneck2.webp", gallery: ["/blackcrewneck.webp", "/blackcrewneck3.webp"] },
      { name: "Grey", hex: "#8b8d91", image: "/greycrewneck.webp", gallery: ["/greycrewneck2.jpeg", "/greycrewneck3.jpeg"] },
      { name: "White", hex: "#f2f2f2", image: "/whitecrewneck3.jpeg", gallery: ["/whitecrewneck.webp", "/whitecrewneck2.jpeg"] },
    ],
    sizeChart: [["S", "104", "66", "64"], ["M", "110", "69", "65"], ["L", "116", "72", "66"], ["XL", "122", "75", "67"], ["XXL", "128", "78", "68"]],
  },
];