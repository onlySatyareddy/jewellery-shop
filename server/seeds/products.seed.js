/**
 * SHAYAM JEWELLERY - Products Seed Data
 * 50 Premium Handcrafted Jewellery Items
 */

const products = [
  // ============================================
  // RINGS (10 items)
  // ============================================
  {
    name: "Royal Kundan Solitaire Ring",
    category: "Ring",
    type: "engagement",
    basePrice: 48500,
    materials: ["22k Gold", "Kundan", "Polki Diamond"],
    weight: 12,
    makingCharge: 8500,
    description: "Exquisite handcrafted Kundan solitaire ring featuring uncut Polki diamonds set in pure 22k gold. Traditional Mughal-inspired design with intricate meenakari work on the sides. Perfect for engagements and special occasions.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/kundan-solitaire-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/kundan-solitaire-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/kundan-solitaire-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/kundan-solitaire-thumb.jpg",
    model3DUrl: "/models/ring.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 8
  },
  {
    name: "Emerald Lotus Cocktail Ring",
    category: "Ring",
    type: "cocktail",
    basePrice: 32000,
    materials: ["18k Gold", "Emerald", "Diamond"],
    weight: 8.5,
    makingCharge: 5500,
    description: "Stunning lotus-inspired cocktail ring featuring a premium Zambian emerald center stone surrounded by brilliant-cut diamonds. Contemporary design with traditional craftsmanship.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/emerald-lotus-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/emerald-lotus-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/emerald-lotus-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/emerald-lotus-thumb.jpg",
    model3DUrl: "/models/ring.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 12
  },
  {
    name: "Temple Ruby Statement Ring",
    category: "Ring",
    type: "statement",
    basePrice: 28500,
    materials: ["22k Gold", "Ruby", "Temple Design"],
    weight: 15,
    makingCharge: 6000,
    description: "Traditional South Indian temple design ring with sacred motifs. Features unheated Burmese rubies set in antique-finish 22k gold. Heavy, statement piece for festivals and weddings.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/temple-ruby-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/temple-ruby-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/temple-ruby-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/temple-ruby-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 6
  },
  {
    name: "Pearl Dome Vintage Ring",
    category: "Ring",
    type: "vintage",
    basePrice: 18500,
    materials: ["18k Gold", "Pearl", "Diamond"],
    weight: 7,
    makingCharge: 3500,
    description: "Art Deco inspired dome ring featuring lustrous South Sea pearls and micro-pavé diamonds. Vintage glamour meets modern sophistication. Perfect for evening events.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/pearl-dome-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/pearl-dome-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/pearl-dome-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/pearl-dome-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 15
  },
  {
    name: "Infinity Diamond Band",
    category: "Ring",
    type: "band",
    basePrice: 22000,
    materials: ["18k White Gold", "Diamond"],
    weight: 6,
    makingCharge: 4000,
    description: "Elegant infinity symbol band representing eternal love. Set with conflict-free VS clarity diamonds in rhodium-plated white gold. Stackable design for modern wear.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/infinity-band-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/infinity-band-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/infinity-band-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/infinity-band-thumb.jpg",
    model3DUrl: "/models/ring.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 20
  },
  {
    name: "Jadau Peacock Ring",
    category: "Ring",
    type: "bridal",
    basePrice: 42000,
    materials: ["22k Gold", "Jadau", "Ruby", "Emerald"],
    weight: 18,
    makingCharge: 7500,
    description: "Majestic peacock design Jadau ring from Rajasthan. Features uncut diamonds, precious gemstones, and intricate enamel work. Heavy bridal piece for traditional ceremonies.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/jadau-peacock-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/jadau-peacock-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/jadau-peacock-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/jadau-peacock-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 4
  },
  {
    name: "Rose Gold Minimalist Band",
    category: "Ring",
    type: "daily",
    basePrice: 12500,
    materials: ["18k Rose Gold"],
    weight: 4,
    makingCharge: 2000,
    description: "Contemporary rose gold band with clean lines and modern aesthetic. Subtle elegance for everyday wear. Stackable with other rings for personalized style.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/rose-gold-band-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/rose-gold-band-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/rose-gold-band-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/rose-gold-band-thumb.jpg",
    model3DUrl: "/models/ring.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 25
  },
  {
    name: "Sapphire Halo Cluster Ring",
    category: "Ring",
    type: "cocktail",
    basePrice: 38000,
    materials: ["18k Gold", "Blue Sapphire", "Diamond"],
    weight: 9,
    makingCharge: 6000,
    description: "Dazzling Ceylon blue sapphire surrounded by a double halo of brilliant diamonds. Statement cocktail ring that catches light from every angle. Perfect for special occasions.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/sapphire-halo-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/sapphire-halo-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/sapphire-halo-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/sapphire-halo-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 10
  },
  {
    name: "Meenakari Floral Ring",
    category: "Ring",
    type: "traditional",
    basePrice: 16500,
    materials: ["22k Gold", "Meenakari", "Pearl"],
    weight: 11,
    makingCharge: 3200,
    description: "Colorful Jaipur Meenakari work featuring floral patterns in vibrant enamel. Centered with a lustrous pearl. Traditional Rajasthani craftsmanship for festive occasions.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/meenakari-floral-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/meenakari-floral-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/meenakari-floral-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/meenakari-floral-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 18
  },
  {
    name: "Diamond Trinity Promise Ring",
    category: "Ring",
    type: "promise",
    basePrice: 28000,
    materials: ["18k Gold", "Diamond"],
    weight: 5.5,
    makingCharge: 4500,
    description: "Three-stone diamond ring symbolizing past, present, and future. Classic design with modern brilliance. Ideal for promises, anniversaries, or special commitments.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/rings/trinity-promise-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/trinity-promise-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/rings/trinity-promise-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/rings/trinity-promise-thumb.jpg",
    model3DUrl: "/models/ring.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 14
  },

  // ============================================
  // EARRINGS (10 items)
  // ============================================
  {
    name: "Chand Bali Moon Earrings",
    category: "Earrings",
    type: "chandbali",
    basePrice: 55000,
    materials: ["22k Gold", "Pearl", "Kundan"],
    weight: 28,
    makingCharge: 9500,
    description: "Magnificent crescent moon shaped Chand Bali earrings with pearl drops and Kundan setting. Traditional Hyderabadi design that frames the face beautifully. Statement bridal piece.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/chand-bali-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/chand-bali-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/chand-bali-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/chand-bali-thumb.jpg",
    model3DUrl: "/models/earring.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 6
  },
  {
    name: "Diamond Drop Aria Earrings",
    category: "Earrings",
    type: "drop",
    basePrice: 32000,
    materials: ["18k White Gold", "Diamond"],
    weight: 7,
    makingCharge: 5200,
    description: "Elegant elongated diamond drops with Art Deco influence. Features baguette and round brilliant diamonds in geometric arrangement. Sophisticated evening wear accessory.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/aria-drop-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/aria-drop-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/aria-drop-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/aria-drop-thumb.jpg",
    model3DUrl: "/models/earring.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 12
  },
  {
    name: "Jhumka Temple Earrings",
    category: "Earrings",
    type: "jhumka",
    basePrice: 42000,
    materials: ["22k Gold", "Ruby", "Temple Design"],
    weight: 22,
    makingCharge: 7200,
    description: "Classic bell-shaped Jhumka earrings with intricate temple motifs. Features Lakshmi coin design and vibrant ruby accents. Traditional South Indian craftsmanship.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/jhumka-temple-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/jhumka-temple-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/jhumka-temple-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/jhumka-temple-thumb.jpg",
    model3DUrl: "/models/earring.glb",
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 8
  },
  {
    name: "Emerald Stud Classic",
    category: "Earrings",
    type: "stud",
    basePrice: 24000,
    materials: ["18k Gold", "Emerald", "Diamond"],
    weight: 4.5,
    makingCharge: 3800,
    description: "Timeless Colombian emerald studs surrounded by diamond halo. Understated luxury for daily wear. Matches effortlessly with any outfit from office to evening.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/emerald-stud-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/emerald-stud-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/emerald-stud-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/emerald-stud-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 16
  },
  {
    name: "Kashmiri Filigree Hoops",
    category: "Earrings",
    type: "hoop",
    basePrice: 18500,
    materials: ["22k Gold", "Filigree"],
    weight: 10,
    makingCharge: 3000,
    description: "Delicate handcrafted filigree work from Kashmir. Lightweight large hoops with intricate lace-like patterns. Perfect blend of tradition and contemporary style.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/filigree-hoop-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/filigree-hoop-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/filigree-hoop-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/filigree-hoop-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 20
  },
  {
    name: "Sapphire Chandelier Earrings",
    category: "Earrings",
    type: "chandelier",
    basePrice: 68000,
    materials: ["18k Gold", "Blue Sapphire", "Diamond"],
    weight: 18,
    makingCharge: 11000,
    description: "Dramatic cascading chandelier earrings featuring Burmese blue sapphires and diamond streams. Ultimate red carpet statement piece. Move gracefully with every turn.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/sapphire-chandelier-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/sapphire-chandelier-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/sapphire-chandelier-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/sapphire-chandelier-thumb.jpg",
    model3DUrl: "/models/earring.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 5
  },
  {
    name: "Pearl Tassel Danglers",
    category: "Earrings",
    type: "dangler",
    basePrice: 28000,
    materials: ["18k Gold", "Pearl"],
    weight: 12,
    makingCharge: 4500,
    description: "Romantic pearl tassel earrings with multiple strands of lustrous pearls. Bohemian luxury meets refined elegance. Beautiful movement and soft shimmer.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/pearl-tassel-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/pearl-tassel-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/pearl-tassel-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/pearl-tassel-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 14
  },
  {
    name: "Ruby Stud Royal",
    category: "Earrings",
    type: "stud",
    basePrice: 29000,
    materials: ["22k Gold", "Ruby"],
    weight: 6,
    makingCharge: 4800,
    description: "Bold Mozambique ruby studs in cushion cut. Deep red saturation with excellent clarity. Classic royal style that makes a powerful statement without overwhelming.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/ruby-stud-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/ruby-stud-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/ruby-stud-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/ruby-stud-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 10
  },
  {
    name: "Polki Jadau Danglers",
    category: "Earrings",
    type: "dangler",
    basePrice: 75000,
    materials: ["22k Gold", "Polki Diamond", "Pearl"],
    weight: 26,
    makingCharge: 12500,
    description: "Heritage Jadau earrings with uncut Polki diamonds in gold foil setting. Features Basra pearl drops and intricate enamel work. Collector's piece for special occasions.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/polki-jadau-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/polki-jadau-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/polki-jadau-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/polki-jadau-thumb.jpg",
    model3DUrl: null,
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 4
  },
  {
    name: "Minimalist Gold Huggies",
    category: "Earrings",
    type: "huggie",
    basePrice: 12000,
    materials: ["18k Gold"],
    weight: 3,
    makingCharge: 1800,
    description: "Contemporary huggie hoop earrings with clean, modern design. Comfortable for all-day wear. Stackable or perfect as minimalist standalone pieces.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/earrings/gold-huggie-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/gold-huggie-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/earrings/gold-huggie-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/earrings/gold-huggie-thumb.jpg",
    model3DUrl: null,
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 30
  },

  // ============================================
  // NECKLACES (10 items)
  // ============================================
  {
    name: "Royal Kundan Bridal Set",
    category: "Necklace",
    type: "bridal",
    basePrice: 185000,
    materials: ["22k Gold", "Kundan", "Diamond", "Emerald"],
    weight: 85,
    makingCharge: 28000,
    description: "Magnificent bridal necklace set featuring intricate Kundan work with Polki diamonds and Colombian emeralds. Includes matching earrings and maang tikka. Ultimate wedding statement piece for the modern bride who honors tradition.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/kundan-bridal-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/kundan-bridal-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/kundan-bridal-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/kundan-bridal-thumb.jpg",
    model3DUrl: "/models/necklace.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 3
  },
  {
    name: "Temple Lakshmi Haar",
    category: "Necklace",
    type: "temple",
    basePrice: 145000,
    materials: ["22k Gold", "Temple Design", "Ruby"],
    weight: 120,
    makingCharge: 22000,
    description: "Traditional South Indian long necklace with Goddess Lakshmi motifs. Heavy antique-finish gold with sacred symbols and unheated rubies. Auspicious piece for ceremonies and festivals.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/lakshmi-haar-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/lakshmi-haar-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/lakshmi-haar-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/lakshmi-haar-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 4
  },
  {
    name: "Diamond Tennis Necklace",
    category: "Necklace",
    type: "contemporary",
    basePrice: 95000,
    materials: ["18k White Gold", "Diamond"],
    weight: 18,
    makingCharge: 15000,
    description: "Classic diamond line necklace featuring 5 carats of VS clarity diamonds in platinum setting. Timeless elegance that transitions from boardroom to ballroom. Investment piece for any collection.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/tennis-diamond-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/tennis-diamond-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/tennis-diamond-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/tennis-diamond-thumb.jpg",
    model3DUrl: "/models/necklace.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 6
  },
  {
    name: "Luna Pearl Strand",
    category: "Necklace",
    type: "pearl",
    basePrice: 65000,
    materials: ["18k Gold", "South Sea Pearl"],
    weight: 25,
    makingCharge: 10000,
    description: "Strand of perfectly matched South Sea pearls with 18k gold clasp. Each pearl exhibits exceptional luster and minimal blemishing. Sophisticated addition to any jewellery collection.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/pearl-strand-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/pearl-strand-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/pearl-strand-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/pearl-strand-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 8
  },
  {
    name: "Meenakari Choker",
    category: "Necklace",
    type: "choker",
    basePrice: 52000,
    materials: ["22k Gold", "Meenakari", "Pearl"],
    weight: 45,
    makingCharge: 8500,
    description: "Vibrant Jaipur choker with detailed Meenakari enamel work in peacock colors. Features pearl drops and adjustable fitting. Perfect for festive occasions and celebrations.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/meenakari-choker-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/meenakari-choker-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/meenakari-choker-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/meenakari-choker-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 10
  },
  {
    name: "Ruby Pendant Layered Set",
    category: "Necklace",
    type: "layered",
    basePrice: 48000,
    materials: ["18k Gold", "Ruby", "Diamond"],
    weight: 22,
    makingCharge: 7500,
    description: "Modern layered necklace set with ruby pendant and delicate diamond chain. Two-piece design for versatile styling. Contemporary take on traditional gemstone jewellery.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/ruby-layered-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/ruby-layered-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/ruby-layered-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/ruby-layered-thumb.jpg",
    model3DUrl: null,
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 12
  },
  {
    name: "Polki Rani Haar",
    category: "Necklace",
    type: "rani-haar",
    basePrice: 220000,
    materials: ["22k Gold", "Polki Diamond", "Pearl"],
    weight: 95,
    makingCharge: 35000,
    description: "Regal multi-layered Rani Haar with uncut Polki diamonds in gold foil setting. Features pearl tassels and intricate enamel work. Ultimate symbol of royal heritage and luxury.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/rani-haar-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/rani-haar-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/rani-haar-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/rani-haar-thumb.jpg",
    model3DUrl: "/models/necklace.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 2
  },
  {
    name: "Minimalist Gold Chain",
    category: "Necklace",
    type: "chain",
    basePrice: 25000,
    materials: ["22k Gold"],
    weight: 12,
    makingCharge: 3500,
    description: "Classic box chain in rich yellow gold. Simple, elegant, and versatile. Perfect for daily wear or pairing with pendants. Timeless investment piece.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/gold-chain-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/gold-chain-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/gold-chain-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/gold-chain-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 25
  },
  {
    name: "Emerald Collar Statement",
    category: "Necklace",
    type: "collar",
    basePrice: 125000,
    materials: ["18k Gold", "Emerald", "Diamond"],
    weight: 35,
    makingCharge: 20000,
    description: "Bold emerald collar featuring graduating Colombian emeralds framed by diamonds. Architectural design that sits beautifully at the collarbone. Ultimate luxury statement piece.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/emerald-collar-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/emerald-collar-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/emerald-collar-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/emerald-collar-thumb.jpg",
    model3DUrl: "/models/necklace.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 4
  },
  {
    name: "Antique Coin Necklace",
    category: "Necklace",
    type: "antique",
    basePrice: 38000,
    materials: ["22k Gold", "Antique Finish"],
    weight: 28,
    makingCharge: 5500,
    description: "Heritage-inspired necklace featuring gold coins with Lakshmi motifs. Antique finish with textured details. Auspicious design symbolizing prosperity and tradition.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/necklaces/coin-necklace-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/coin-necklace-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/necklaces/coin-necklace-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/necklaces/coin-necklace-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 15
  },

  // ============================================
  // BANGLES (10 items)
  // ============================================
  {
    name: "Kundan Bridal Bangles Set",
    category: "Bracelet",
    type: "bridal-set",
    basePrice: 85000,
    materials: ["22k Gold", "Kundan", "Pearl"],
    weight: 55,
    makingCharge: 14000,
    description: "Set of 4 bridal bangles featuring intricate Kundan work with pearl embellishments. Includes two broad karas and two delicate bangles. Essential for the complete bridal look.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/kundan-bridal-set-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/kundan-bridal-set-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/kundan-bridal-set-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/kundan-bridal-set-thumb.jpg",
    model3DUrl: "/models/bangle.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 6
  },
  {
    name: "Diamond Tennis Bracelet",
    category: "Bracelet",
    type: "bracelet",
    basePrice: 72000,
    materials: ["18k White Gold", "Diamond"],
    weight: 15,
    makingCharge: 11500,
    description: "Classic diamond line bracelet with 3 carats of F-G color diamonds. Secure box clasp with safety chain. Timeless elegance that complements any outfit.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/tennis-bracelet-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/tennis-bracelet-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/tennis-bracelet-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/tennis-bracelet-thumb.jpg",
    model3DUrl: "/models/bangle.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 8
  },
  {
    name: "Temple Gold Kara",
    category: "Bracelet",
    type: "kara",
    basePrice: 95000,
    materials: ["22k Gold", "Temple Design", "Ruby"],
    weight: 75,
    makingCharge: 15000,
    description: "Heavy traditional kara with temple motifs and deity images. Antique finish with nakshi work. Statement piece for religious ceremonies and festivals.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/temple-kara-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/temple-kara-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/temple-kara-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/temple-kara-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 4
  },
  {
    name: "Ruby Studded Bangle Pair",
    category: "Bracelet",
    type: "pair",
    basePrice: 45000,
    materials: ["22k Gold", "Ruby"],
    weight: 35,
    makingCharge: 7200,
    description: "Pair of matching bangles with prong-set Burmese rubies. Classic design with contemporary appeal. Perfect for adding color to any ensemble.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/ruby-bangle-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/ruby-bangle-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/ruby-bangle-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/ruby-bangle-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 10
  },
  {
    name: "Emerald Filigree Bangle",
    category: "Bracelet",
    type: "filigree",
    basePrice: 38000,
    materials: ["22k Gold", "Emerald", "Filigree"],
    weight: 28,
    makingCharge: 6000,
    description: "Delicate filigree work bangle with Colombian emerald centerpiece. Lightweight openwork design. Elegant accessory for both casual and formal occasions.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/filigree-emerald-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/filigree-emerald-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/filigree-emerald-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/filigree-emerald-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 12
  },
  {
    name: "Polki Broad Bangle",
    category: "Bracelet",
    type: "broad",
    basePrice: 65000,
    materials: ["22k Gold", "Polki Diamond", "Pearl"],
    weight: 42,
    makingCharge: 10500,
    description: "Wide statement bangle with uncut Polki diamonds in traditional gold foil setting. Pearl accents and intricate craftsmanship. Collector's piece for special occasions.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/polki-broad-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/polki-broad-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/polki-broad-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/polki-broad-thumb.jpg",
    model3DUrl: "/models/bangle.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 7
  },
  {
    name: "Sapphire Cuff Bracelet",
    category: "Bracelet",
    type: "cuff",
    basePrice: 42000,
    materials: ["18k Gold", "Blue Sapphire", "Diamond"],
    weight: 20,
    makingCharge: 6800,
    description: "Modern cuff bracelet featuring graduated blue sapphires with diamond accents. Hinged design for easy wear. Contemporary luxury for the modern woman.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/sapphire-cuff-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/sapphire-cuff-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/sapphire-cuff-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/sapphire-cuff-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 14
  },
  {
    name: "Simple Gold Bangle Pair",
    category: "Bracelet",
    type: "daily",
    basePrice: 28000,
    materials: ["22k Gold"],
    weight: 20,
    makingCharge: 3200,
    description: "Classic round bangles in rich yellow gold. Smooth finish for comfortable daily wear. Essential wardrobe staple that pairs with everything.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/simple-gold-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/simple-gold-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/simple-gold-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/simple-gold-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 30
  },
  {
    name: "Meenakari Enamel Bangle Set",
    category: "Bracelet",
    type: "set",
    basePrice: 32000,
    materials: ["22k Gold", "Meenakari"],
    weight: 25,
    makingCharge: 5200,
    description: "Set of colorful Meenakari bangles in peacock and floral motifs. Jaipur enamel work in vibrant hues. Festive set for celebrations and cultural events.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/meenakari-set-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/meenakari-set-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/meenakari-set-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/meenakari-set-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 18
  },
  {
    name: "Rose Gold Diamond Bangle",
    category: "Bracelet",
    type: "contemporary",
    basePrice: 52000,
    materials: ["18k Rose Gold", "Diamond"],
    weight: 16,
    makingCharge: 8500,
    description: "Elegant rose gold bangle with scattered diamond setting. Modern design with warm pink gold tone. Perfect for contemporary styling and layering.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bangles/rose-gold-diamond-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/rose-gold-diamond-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bangles/rose-gold-diamond-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bangles/rose-gold-diamond-thumb.jpg",
    model3DUrl: "/models/bangle.glb",
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 11
  },

  // ============================================
  // ANKLETS (5 items)
  // ============================================
  {
    name: "Traditional Payal Anklet",
    category: "Anklet",
    type: "payal",
    basePrice: 18000,
    materials: ["Silver", "Ghungroo"],
    weight: 45,
    makingCharge: 2800,
    description: "Traditional Indian payal with melodious ghungroo bells. Intricate silver work with adjustable chain. Perfect for classical dance performances and festive occasions.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/anklets/payal-traditional-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/payal-traditional-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/payal-traditional-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/anklets/payal-traditional-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 20
  },
  {
    name: "Gold Chain Anklet",
    category: "Anklet",
    type: "chain",
    basePrice: 32000,
    materials: ["22k Gold"],
    weight: 12,
    makingCharge: 4500,
    description: "Delicate gold chain anklet with small heart charms. Subtle elegance for the ankle. Modern minimalist design that adds a touch of luxury to any look.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/anklets/gold-chain-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/gold-chain-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/gold-chain-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/anklets/gold-chain-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 15
  },
  {
    name: "Pearl Anklet Strand",
    category: "Anklet",
    type: "pearl",
    basePrice: 25000,
    materials: ["18k Gold", "Pearl"],
    weight: 8,
    makingCharge: 3800,
    description: "Double-strand anklet featuring freshwater pearls with gold beads. Elegant beach-to-evening accessory. Soft shimmer that complements sun-kissed skin.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/anklets/pearl-strand-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/pearl-strand-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/pearl-strand-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/anklets/pearl-strand-thumb.jpg",
    model3DUrl: null,
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 18
  },
  {
    name: "Kundan Bridal Anklet",
    category: "Anklet",
    type: "bridal",
    basePrice: 45000,
    materials: ["22k Gold", "Kundan", "Pearl"],
    weight: 28,
    makingCharge: 7200,
    description: "Ornate bridal anklet with Kundan work and pearl drops. Heavy traditional design for wedding ceremonies. Completes the complete bridal jewellery set beautifully.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/anklets/kundan-bridal-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/kundan-bridal-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/kundan-bridal-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/anklets/kundan-bridal-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 8
  },
  {
    name: "Diamond Tennis Anklet",
    category: "Anklet",
    type: "tennis",
    basePrice: 55000,
    materials: ["18k Gold", "Diamond"],
    weight: 10,
    makingCharge: 8800,
    description: "Delicate line anklet with small brilliant diamonds. Modern luxury for the contemporary woman. Sparkling elegance that catches light with every step.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/anklets/diamond-tennis-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/diamond-tennis-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/anklets/diamond-tennis-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/anklets/diamond-tennis-thumb.jpg",
    model3DUrl: null,
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 12
  },

  // ============================================
  // BRIDAL SETS (5 items)
  // ============================================
  {
    name: "Complete Kundan Bridal Collection",
    category: "Set",
    type: "full-set",
    basePrice: 485000,
    materials: ["22k Gold", "Kundan", "Diamond", "Emerald", "Ruby"],
    weight: 285,
    makingCharge: 75000,
    description: "Ultimate bridal jewellery collection including heavy necklace, long haar, matching earrings, maang tikka, nath, bangles, and waist belt. Museum-quality Kundan craftsmanship. For the bride who wants the very best.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bridal/kundan-complete-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/kundan-complete-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/kundan-complete-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bridal/kundan-complete-thumb.jpg",
    model3DUrl: "/models/bridal-set.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 2
  },
  {
    name: "Temple Jewellery Bridal Set",
    category: "Set",
    type: "temple-set",
    basePrice: 365000,
    materials: ["22k Gold", "Temple Design", "Ruby", "Emerald"],
    weight: 220,
    makingCharge: 55000,
    description: "Authentic South Indian temple bridal set with Lakshmi motifs, peacock designs, and nakshi work. Includes all traditional pieces for a complete look. Auspicious and timeless.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bridal/temple-set-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/temple-set-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/temple-set-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bridal/temple-set-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: true,
    isActive: true,
    stock: 3
  },
  {
    name: "Polki Diamond Bridal Ensemble",
    category: "Set",
    type: "polki-set",
    basePrice: 620000,
    materials: ["22k Gold", "Polki Diamond", "Pearl", "Emerald"],
    weight: 195,
    makingCharge: 95000,
    description: "Heritage Polki bridal set with uncut diamonds in traditional gold foil setting. Royal Rajasthani design with pearl and emerald accents. Investment-grade heirloom jewellery.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bridal/polki-bridal-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/polki-bridal-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/polki-bridal-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bridal/polki-bridal-thumb.jpg",
    model3DUrl: "/models/bridal-set.glb",
    isTrending: true,
    isFeatured: true,
    isActive: true,
    stock: 2
  },
  {
    name: "Contemporary Diamond Bridal Set",
    category: "Set",
    type: "modern-set",
    basePrice: 285000,
    materials: ["18k White Gold", "Diamond", "Sapphire"],
    weight: 85,
    makingCharge: 42000,
    description: "Modern bridal set for the contemporary bride. Clean diamond designs with sapphire accents. Perfect for reception and engagement events. Elegant minimalism.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bridal/modern-diamond-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/modern-diamond-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/modern-diamond-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bridal/modern-diamond-thumb.jpg",
    model3DUrl: null,
    isTrending: true,
    isFeatured: false,
    isActive: true,
    stock: 5
  },
  {
    name: "Meenakari Colorful Bridal Set",
    category: "Set",
    type: "meenakari-set",
    basePrice: 195000,
    materials: ["22k Gold", "Meenakari", "Pearl", "Kundan"],
    weight: 165,
    makingCharge: 30000,
    description: "Vibrant Jaipur Meenakari bridal set in peacock colors. Features enamel work with Kundan and pearls. For the bride who loves traditional colors and festive spirit.",
    images: [
      "https://res.cloudinary.com/shayam/jewellery/bridal/meenakari-bridal-1.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/meenakari-bridal-2.jpg",
      "https://res.cloudinary.com/shayam/jewellery/bridal/meenakari-bridal-3.jpg"
    ],
    thumbnail: "https://res.cloudinary.com/shayam/jewellery/bridal/meenakari-bridal-thumb.jpg",
    model3DUrl: null,
    isTrending: false,
    isFeatured: false,
    isActive: true,
    stock: 6
  }
];

module.exports = products;
