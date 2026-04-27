/**
 * SHAYAM JEWELLERY - Custom Design Requests Seed Data
 * 10 Bespoke Jewellery Design Requests
 */

const customDesigns = [
  {
    requestId: "CD-2024-0001",
    userId: "customer_vikram",
    userName: "Vikram Singh",
    userEmail: "vikram.singh@gmail.com",
    userPhone: "+91 98765 43213",
    title: "Custom Family Crest Signet Ring",
    description: "I want to create a signet ring featuring my family's ancestral crest. The crest includes a lion and a peacock on either side of a shield. I have an old sketch from my grandfather that I can share.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/creast-sketch-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/creast-sketch-2.jpg"
    ],
    inspirationLinks: [
      "https://example.com/signet-ring-inspiration"
    ],
    preferredMaterials: ["22k Gold", "Ruby (for lion eyes)", "Emerald (for peacock)"],
    budget: 75000,
    category: "ring",
    occasion: "Heirloom piece for family",
    timeline: "3 months",
    status: "pending",
    statusHistory: [
      { status: "pending", date: new Date("2024-03-15"), note: "Initial request received" }
    ],
    assignedDesigner: null,
    assignedWorker: null,
    designerNotes: null,
    quotations: [],
    finalDesign: null,
    createdAt: new Date("2024-03-15"),
    updatedAt: new Date("2024-03-15")
  },
  {
    requestId: "CD-2024-0002",
    userId: "customer_neha",
    userName: "Neha Gupta",
    userEmail: "neha.gupta@yahoo.com",
    userPhone: "+91 98765 43214",
    title: "Convert Grandmother's Vintage Brooch to Pendant",
    description: "I have my grandmother's vintage Art Deco brooch from 1920s. It's in platinum with old-cut diamonds. I want to convert it into a modern pendant that I can wear daily. The brooch has a delicate floral pattern.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/brooch-original-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/brooch-original-2.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/brooch-back.jpg"
    ],
    inspirationLinks: [],
    preferredMaterials: ["Platinum (existing)", "Old-cut Diamonds (existing)"],
    budget: 45000,
    category: "necklace",
    occasion: "Sentimental heirloom redesign",
    timeline: "6 weeks",
    status: "under_review",
    statusHistory: [
      { status: "pending", date: new Date("2024-03-18"), note: "Request submitted" },
      { status: "under_review", date: new Date("2024-03-19"), note: "Design team reviewing vintage piece" }
    ],
    assignedDesigner: "priya.patel@shayamjewellery.com",
    assignedWorker: null,
    designerNotes: "Vintage piece requires careful handling. Need to assess stone security and structural integrity before redesign.",
    quotations: [],
    finalDesign: null,
    createdAt: new Date("2024-03-18"),
    updatedAt: new Date("2024-03-19")
  },
  {
    requestId: "CD-2024-0003",
    userId: "customer_arjun",
    userName: "Arjun Reddy",
    userEmail: "arjun.reddy@outlook.com",
    userPhone: "+91 98765 43215",
    title: "Traditional Telugu Bridal Armlet (Vanki)",
    description: "Looking to create a traditional Telugu-style Vanki (armlet/bajuband) for my sister's wedding. It should feature Lord Krishna motif with peacock feathers and be suitable for a traditional Hindu bride. Must be heavy and grand.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/vanki-inspiration-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/vanki-inspiration-2.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/krishna-motif.jpg"
    ],
    inspirationLinks: [
      "https://example.com/telugu-bridal-jewellery"
    ],
    preferredMaterials: ["22k Gold", "Uncut Diamonds", "Emeralds", "Rubies"],
    budget: 125000,
    category: "bangle",
    occasion: "Sister's wedding - bridal piece",
    timeline: "2 months",
    status: "quotation_sent",
    statusHistory: [
      { status: "pending", date: new Date("2024-03-20"), note: "Request received" },
      { status: "under_review", date: new Date("2024-03-21"), note: "Design consultation completed" },
      { status: "quotation_sent", date: new Date("2024-03-25"), note: "Detailed quotation sent to customer" }
    ],
    assignedDesigner: "priya.patel@shayamjewellery.com",
    assignedWorker: null,
    designerNotes: "Customer wants traditional Telugu Vanki with Krishna theme. Need to source good quality uncuts and emeralds. Heavy piece - estimate 80-100g.",
    quotations: [
      {
        id: "Q-2024-0001",
        title: "Premium Vanki Design",
        description: "22k gold Vanki with Krishna motif, uncut diamonds, emeralds and rubies. Includes detailed nakshi work.",
        materials: [
          { item: "22k Gold (90g)", cost: 540000 },
          { item: "Uncut Diamonds", cost: 45000 },
          { item: "Colombian Emeralds", cost: 25000 },
          { item: "Burmese Rubies", cost: 18000 },
          { item: "Making Charges", cost: 35000 }
        ],
        totalCost: 663000,
        timeline: "8-10 weeks",
        validUntil: new Date("2024-04-25"),
        status: "pending_approval",
        sentAt: new Date("2024-03-25")
      }
    ],
    finalDesign: null,
    createdAt: new Date("2024-03-20"),
    updatedAt: new Date("2024-03-25")
  },
  {
    requestId: "CD-2024-0004",
    userId: "customer_kavita",
    userName: "Kavita Sharma",
    userEmail: "kavita.sharma@gmail.com",
    userPhone: "+91 98765 43216",
    title: "Meenakari Maang Tikka with Family Initials",
    description: "I want a traditional maang tikka with Jaipur Meenakari work in peacock blue and green colors. The center should feature my family initial 'S' designed in a traditional Rajasthani style. This is for my brother's wedding.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/maang-tikka-ref-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/initials-design.jpg"
    ],
    inspirationLinks: [],
    preferredMaterials: ["22k Gold", "Meenakari Enamel", "Pearls"],
    budget: 35000,
    category: "earring",
    occasion: "Brother's wedding accessory",
    timeline: "1 month",
    status: "designing",
    statusHistory: [
      { status: "pending", date: new Date("2024-03-22"), note: "Request submitted" },
      { status: "under_review", date: new Date("2024-03-23"), note: "Approved for design phase" },
      { status: "quotation_sent", date: new Date("2024-03-25"), note: "Quote approved" },
      { status: "designing", date: new Date("2024-03-28"), note: "Design sketches in progress" }
    ],
    assignedDesigner: "priya.patel@shayamjewellery.com",
    assignedWorker: "rajesh.kumar@shayamjewellery.com",
    designerNotes: "Working on 3 design options for initial 'S' in traditional Rajasthani style. Meenakari colors: peacock blue, leaf green, with red accents. Pearl drops at the bottom.",
    quotations: [
      {
        id: "Q-2024-0002",
        title: "Custom Meenakari Maang Tikka",
        description: "22k gold maang tikka with custom 'S' initial, peacock meenakari, and pearl drops.",
        materials: [
          { item: "22k Gold (18g)", cost: 108000 },
          { item: "Meenakari Work", cost: 8000 },
          { item: "Freshwater Pearls", cost: 3000 },
          { item: "Making Charges", cost: 12000 }
        ],
        totalCost: 131000,
        timeline: "4-5 weeks",
        validUntil: new Date("2024-04-25"),
        status: "approved",
        sentAt: new Date("2024-03-25"),
        approvedAt: new Date("2024-03-26")
      }
    ],
    finalDesign: {
      id: "D-2024-0001",
      title: "Option 2 - Rajputana Style 'S'",
      description: "Rajputana-inspired 'S' initial with peacock blue meenakari background, leaf green accents, and triple pearl drops.",
      sketchImages: [
        "https://res.cloudinary.com/shayam/custom-designs/maang-tikka-design-1.jpg",
        "https://res.cloudinary.com/shayam/custom-designs/maang-tikka-design-2.jpg"
      ],
      approvedBy: "customer_kavita",
      approvedAt: new Date("2024-04-01"),
      status: "approved_for_production"
    },
    createdAt: new Date("2024-03-22"),
    updatedAt: new Date("2024-04-01")
  },
  {
    requestId: "CD-2024-0005",
    userId: "customer_rahul",
    userName: "Rahul Verma",
    userEmail: "rahul.verma@gmail.com",
    userPhone: "+91 98765 43217",
    title: "Modern Abstract Cufflinks for Corporate Wear",
    description: "Looking for modern, abstract cufflinks for daily corporate wear. Something geometric but elegant. Prefer white gold with subtle diamond accents. Should be understated luxury - not too flashy for business meetings.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/cufflink-inspiration-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/cufflink-inspiration-2.jpg"
    ],
    inspirationLinks: [
      "https://example.com/minimalist-cufflinks"
    ],
    preferredMaterials: ["18k White Gold", "Small Diamonds"],
    budget: 55000,
    category: "other",
    occasion: "Corporate daily wear",
    timeline: "1 month",
    status: "pending",
    statusHistory: [
      { status: "pending", date: new Date("2024-03-25"), note: "New request" }
    ],
    assignedDesigner: null,
    assignedWorker: null,
    designerNotes: null,
    quotations: [],
    finalDesign: null,
    createdAt: new Date("2024-03-25"),
    updatedAt: new Date("2024-03-25")
  },
  {
    requestId: "CD-2024-0006",
    userId: "customer_ananya",
    userName: "Ananya Iyer",
    userEmail: "ananya.iyer@gmail.com",
    userPhone: "+91 98765 43218",
    title: "Bharatanatyam Dance Jewellery Set",
    description: "I need a complete set of temple jewellery for classical Bharatanatyam dance performances. This should include: head piece (sun/moon), earrings, short necklace, long necklace, waist belt, and armlets. Must be traditional South Indian style with Lakshmi and peacock motifs.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/bharatanatyam-set-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/bharatanatyam-set-2.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/temple-headpiece.jpg"
    ],
    inspirationLinks: [
      "https://example.com/classical-dance-jewellery"
    ],
    preferredMaterials: ["Silver (for weight)", "Gold plating", "Red and green stones"],
    budget: 95000,
    category: "bridal-set",
    occasion: "Professional dance performances",
    timeline: "2 months",
    status: "under_review",
    statusHistory: [
      { status: "pending", date: new Date("2024-03-28"), note: "Dance set request" },
      { status: "under_review", date: new Date("2024-03-29"), note: "Designer consulting on traditional requirements" }
    ],
    assignedDesigner: "priya.patel@shayamjewellery.com",
    assignedWorker: null,
    designerNotes: "Customer is a professional dancer. Need lightweight pieces that stay secure during vigorous movements. Traditional temple design with adjustable fittings. Will use silver base with gold plating to reduce weight.",
    quotations: [],
    finalDesign: null,
    createdAt: new Date("2024-03-28"),
    updatedAt: new Date("2024-03-29")
  },
  {
    requestId: "CD-2024-0007",
    userId: "customer_sanjay",
    userName: "Sanjay Kapoor",
    userEmail: "sanjay.kapoor@hotmail.com",
    userPhone: "+91 98765 43219",
    title: "Coordinated Family Jewellery - 3 Generations",
    description: "I want to create a coordinated jewellery set for my mother, wife, and daughter for my mother's 75th birthday. Looking for a theme that connects all three pieces - perhaps a tree of life motif representing generations. Each piece should be appropriate for the wearer's age.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/tree-of-life.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/generational-theme.jpg"
    ],
    inspirationLinks: [],
    preferredMaterials: ["18k Gold", "Diamonds", "Birthstones for each"],
    budget: 200000,
    category: "bridal-set",
    occasion: "Mother's 75th birthday - 3 generation celebration",
    timeline: "3 months",
    status: "designing",
    statusHistory: [
      { status: "pending", date: new Date("2024-03-30"), note: "Family set request" },
      { status: "under_review", date: new Date("2024-04-01"), note: "Consultation completed" },
      { status: "quotation_sent", date: new Date("2024-04-05"), note: "Quote approved" },
      { status: "designing", date: new Date("2024-04-08"), note: "Creating 3 coordinated designs" }
    ],
    assignedDesigner: "priya.patel@shayamjewellery.com",
    assignedWorker: "rajesh.kumar@shayamjewellery.com",
    designerNotes: "Beautiful concept - three connected pieces with tree of life theme. Mother: heavy pendant with full tree (diamonds). Wife: modern interpretation with branches (emeralds - May birthstone). Daughter: delicate sapling design with pearl (June birthstone). All in 18k gold.",
    quotations: [
      {
        id: "Q-2024-0003",
        title: "3-Generation Tree of Life Collection",
        description: "Three coordinated pieces: Mother's Tree Pendant, Wife's Branch Necklace, Daughter's Sapling Bracelet. All 18k gold with birthstones.",
        materials: [
          { item: "18k Gold (85g total)", cost: 510000 },
          { item: "Diamonds for mother", cost: 65000 },
          { item: "Emeralds for wife", cost: 35000 },
          { item: "Pearls for daughter", cost: 15000 },
          { item: "Making Charges (3 pieces)", cost: 75000 }
        ],
        totalCost: 700000,
        timeline: "10-12 weeks",
        validUntil: new Date("2024-05-05"),
        status: "approved",
        sentAt: new Date("2024-04-05"),
        approvedAt: new Date("2024-04-06")
      }
    ],
    finalDesign: {
      id: "D-2024-0002",
      title: "Tree of Life - Three Generations",
      description: "Coordinated set: Mother (heavy tree pendant with diamonds, traditional chain), Wife (modern branch interpretation with emeralds in contemporary setting), Daughter (delicate sapling bracelet with pearl and small diamonds).",
      sketchImages: [
        "https://res.cloudinary.com/shayam/custom-designs/tree-mother-design.jpg",
        "https://res.cloudinary.com/shayam/custom-designs/tree-wife-design.jpg",
        "https://res.cloudinary.com/shayam/custom-designs/tree-daughter-design.jpg",
        "https://res.cloudinary.com/shayam/custom-designs/tree-collection.jpg"
      ],
      approvedBy: "customer_sanjay",
      approvedAt: new Date("2024-04-10"),
      status: "approved_for_production"
    },
    createdAt: new Date("2024-03-30"),
    updatedAt: new Date("2024-04-10")
  },
  {
    requestId: "CD-2024-0008",
    userId: "customer_meera",
    userName: "Meera Patel",
    userEmail: "meera.patel@gmail.com",
    userPhone: "+91 98765 43220",
    title: "Convert Old Gold Jewellery to Modern Set",
    description: "I have several old gold pieces from my mother (total ~60g) that I never wear - old-style heavy necklace, outdated earrings, and a chunky bracelet. I want to melt them and create a modern, wearable set including a delicate necklace, stud earrings, and a slim bracelet that I can wear to work.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/old-jewellery-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/old-jewellery-2.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/modern-style-inspiration.jpg"
    ],
    inspirationLinks: [],
    preferredMaterials: ["Customer's own gold (60g)", "Add 22k gold if needed"],
    budget: 25000,
    category: "bridal-set",
    occasion: "Redesign of inherited jewellery",
    timeline: "1.5 months",
    status: "quotation_sent",
    statusHistory: [
      { status: "pending", date: new Date("2024-04-02"), note: "Redesign request" },
      { status: "under_review", date: new Date("2024-04-03"), note: "Assessing old pieces" },
      { status: "quotation_sent", date: new Date("2024-04-08"), note: "Quote sent with gold exchange details" }
    ],
    assignedDesigner: "priya.patel@shayamjewellery.com",
    assignedWorker: null,
    designerNotes: "Customer has 60g of old 22k jewellery. Plan: Melt and refine to create modern set - delicate chain (15g), small studs (4g), slim bracelet (12g), small pendant (6g). Total ~37g. Remaining 23g returned as gold credit or can be used for additional pieces.",
    quotations: [
      {
        id: "Q-2024-0004",
        title: "Gold Redesign - Modern Office Set",
        description: "Transform old jewellery into modern set: delicate chain, stud earrings, slim bracelet, small pendant. Using customer's 60g gold. Return 23g as gold credit.",
        materials: [
          { item: "Customer's own gold (37g used)", cost: 0 },
          { item: "Making Charges", cost: 28000 },
          { item: "Gold Credit (23g returned)", cost: -138000 }
        ],
        totalCost: 28000,
        timeline: "5-6 weeks",
        validUntil: new Date("2024-05-08"),
        status: "pending_approval",
        sentAt: new Date("2024-04-08")
      }
    ],
    finalDesign: null,
    createdAt: new Date("2024-04-02"),
    updatedAt: new Date("2024-04-08")
  },
  {
    requestId: "CD-2024-0009",
    userId: "customer_vikram",
    userName: "Vikram Singh",
    userEmail: "vikram.singh@gmail.com",
    userPhone: "+91 98765 43213",
    title: "Astrological Gemstone Pendant",
    description: "My astrologer has recommended I wear a blue sapphire (neelam) pendant set in gold for professional success. Need a simple but elegant design that I can wear daily without it looking too 'astrological'. Should be modern and professional.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/sapphire-pendant-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/sapphire-pendant-2.jpg"
    ],
    inspirationLinks: [],
    preferredMaterials: ["18k Gold", "Blue Sapphire (5-6 carats, Ceylon)"],
    budget: 85000,
    category: "necklace",
    occasion: "Astrological/Professional",
    timeline: "1 month",
    status: "pending",
    statusHistory: [
      { status: "pending", date: new Date("2024-04-05"), note: "Astrological jewellery request" }
    ],
    assignedDesigner: null,
    assignedWorker: null,
    designerNotes: null,
    quotations: [],
    finalDesign: null,
    createdAt: new Date("2024-04-05"),
    updatedAt: new Date("2024-04-05")
  },
  {
    requestId: "CD-2024-0010",
    userId: "customer_neha",
    userName: "Neha Gupta",
    userEmail: "neha.gupta@yahoo.com",
    userPhone: "+91 98765 43214",
    title: "Push Present - New Mother Bracelet",
    description: "I want to create a special bracelet for my sister who just had her first baby. It should incorporate the baby's birthstone (peridot for August) and have a subtle 'mom' theme without being obvious. Elegant enough for her to wear always.",
    referenceImages: [
      "https://res.cloudinary.com/shayam/custom-designs/mother-bracelet-1.jpg",
      "https://res.cloudinary.com/shayam/custom-designs/peridot-design.jpg"
    ],
    inspirationLinks: [],
    preferredMaterials: ["18k Gold", "Peridot (baby's birthstone)", "Small diamonds"],
    budget: 42000,
    category: "bangle",
    occasion: "Push present - new mother gift",
    timeline: "3 weeks",
    status: "under_review",
    statusHistory: [
      { status: "pending", date: new Date("2024-04-08"), note: "Push present request" },
      { status: "under_review", date: new Date("2024-04-09"), note: "Designer exploring subtle mother themes" }
    ],
    assignedDesigner: "priya.patel@shayamjewellery.com",
    assignedWorker: null,
    designerNotes: "Sweet concept - new mother bracelet. Thinking of a delicate chain bracelet with a small peridot charm and subtle design elements representing motherhood (could be abstract - like a protective curve or growth symbol). Want to avoid obvious 'mom jewelry' look while keeping sentiment.",
    quotations: [],
    finalDesign: null,
    createdAt: new Date("2024-04-08"),
    updatedAt: new Date("2024-04-09")
  }
];

module.exports = customDesigns;
