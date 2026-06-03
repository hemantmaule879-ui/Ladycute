// Ladycute Storefront Catalog Data

export const categories = {
  kurtis: {
    title: "Kurtis & Ethnic Wear",
    subcategories: [
      { id: "cotton_kurtis", name: "Cotton Kurtis" },
      { id: "printed_kurtis", name: "Printed Kurtis" },
      { id: "designer_kurtis", name: "Designer Kurtis" },
      { id: "festive_kurtis", name: "Festive Kurtis" }
    ]
  },
  jewellery: {
    title: "Imitation Jewellery",
    subcategories: [
      { id: "earrings", name: "Earrings" },
      { id: "necklaces", name: "Necklaces" },
      { id: "bangles", name: "Bangles" },
      { id: "rings", name: "Rings" },
      { id: "jewellery_sets", name: "Jewellery Sets" }
    ]
  },
  accessories: {
    title: "Fashion Accessories",
    subcategories: [
      { id: "clutches", name: "Designer Clutches" },
      { id: "belts", name: "Ethnic Belts" }
    ]
  }
};

export const products = [
  {
    id: "lc-001",
    name: "Aadhya Blush Pink Cotton Anarkali Kurti",
    category: "kurtis",
    subcategory: "cotton_kurtis",
    price: 2499,
    discountPrice: 1499,
    rating: 4.8,
    fabric: "100% Premium Cotton",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Blush Pink", hex: "#F8D7DA" },
      { name: "Beige", hex: "#F5E6D3" }
    ],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Embrace elegance and comfort with our Aadhya Cotton Anarkali Kurti. Meticulously crafted from premium long-staple cotton, it features delicate floral print accents, a graceful flared silhouette, and fine hand-embroidered details around the neckline. Ideal for casual outings, work, or daytime festivities.",
    details: [
      "Length: 48 inches (Ankle Length)",
      "Sleeve: 3/4 sleeves with embroidered borders",
      "Neckline: Sweetheart neck with keyhole detail",
      "Care: Gentle hand wash in cold water separately",
      "Fit: Regular flare fit"
    ],
    reviews: [
      { name: "Priya Sharma", rating: 5, date: "2026-05-12", comment: "The fabric is incredibly soft and breathable. The fit is true to size and the blush pink color looks exactly like the picture! Highly recommend." },
      { name: "Ananya Patel", rating: 4, date: "2026-05-28", comment: "Beautiful kurti, perfect for summer. Got lots of compliments at my office." }
    ],
    trending: true,
    bestSeller: true,
    newArrival: false,
    stock: 15
  },
  {
    id: "lc-002",
    name: "Zoya Indigo Floral Printed Straight Kurti",
    category: "kurtis",
    subcategory: "printed_kurtis",
    price: 1599,
    discountPrice: 999,
    rating: 4.6,
    fabric: "Liva Rayon",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Indigo Blue", hex: "#1D2D50" }
    ],
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Step out in contemporary style with the Zoya Indigo Floral Straight Kurti. Featuring premium Liva Rayon fabric that drapes beautifully, this straight-cut kurti features an all-over traditional block-print pattern. The neckline is highlighted with delicate sequins.",
    details: [
      "Length: 44 inches (Calf Length)",
      "Sleeve: Three-quarter regular sleeves",
      "Neckline: Mandarin collar with V-slit",
      "Care: Machine wash cold on gentle cycle",
      "Fit: Straight fit"
    ],
    reviews: [
      { name: "Ritu Sen", rating: 4, date: "2026-05-20", comment: "Very comfortable material, flows nicely. Perfect casual wear." },
      { name: "Meera Nair", rating: 5, date: "2026-05-29", comment: "Beautiful indigo color. It does not bleed after washing. Very happy!" }
    ],
    trending: false,
    bestSeller: true,
    newArrival: true,
    stock: 8
  },
  {
    id: "lc-003",
    name: "Esha Royal Silk Festive Kurti Set",
    category: "kurtis",
    subcategory: "festive_kurtis",
    price: 4999,
    discountPrice: 2999,
    rating: 4.9,
    fabric: "Chanderi Silk Blend",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Ruby Red", hex: "#9B111E" },
      { name: "Emerald Green", hex: "#046307" }
    ],
    images: [
      "https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Make a statement this wedding and festive season with the Esha Chanderi Silk Kurti Set. Crafted from rich Chanderi silk, this set includes a straight fit kurti embellished with heavy Zardozi handwork, matching ankle-length trousers, and a sheer organza dupatta with gold zari borders.",
    details: [
      "Kurti Length: 46 inches; Pant Length: 38 inches",
      "Sleeve: Full sleeves with Zardozi borders",
      "Neckline: Round neck with heavy yoke work",
      "Dupatta: 2.25 meters organza with gold lace",
      "Care: Dry clean only"
    ],
    reviews: [
      { name: "Sneha Reddy", rating: 5, date: "2026-04-18", comment: "Stunning outfit! Wore it for my cousin's sangeet and received endless compliments. The quality of the silk is amazing." },
      { name: "Kirti Jain", rating: 5, date: "2026-05-02", comment: "Exceeded my expectations. The zardozi work is very intricate and clean. Beautiful ruby red color." }
    ],
    trending: true,
    bestSeller: false,
    newArrival: true,
    stock: 12
  },
  {
    id: "lc-004",
    name: "Rose Gold Kundan Drop Earrings",
    category: "jewellery",
    subcategory: "earrings",
    price: 1899,
    discountPrice: 899,
    rating: 4.7,
    fabric: "Rose Gold Plated Alloy",
    sizes: ["Free Size"],
    colors: [
      { name: "Rose Gold", hex: "#B76E79" }
    ],
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Elevate your look with our signature Rose Gold Kundan Drop Earrings. These exquisite earrings combine the traditional Indian Kundan stone settings with a modern, elegant rose gold polish. They features shimmering faux pearls at the base and a lightweight, skin-friendly alloy core.",
    details: [
      "Weight: 18 grams (Lightweight)",
      "Length: 2.8 inches",
      "Backing: Push-back clasp with safety back",
      "Stone Type: High-grade Cubic Zirconia and Faux Kundan",
      "Polish: Premium Rose Gold, anti-tarnish coating"
    ],
    reviews: [
      { name: "Aditi Rao", rating: 5, date: "2026-05-15", comment: "These are so beautiful and lightweight! I wore them for 8 hours straight without any pain. The rose gold shine is very elegant." },
      { name: "Divya Gupta", rating: 4, date: "2026-05-24", comment: "Absolutely gorgeous earrings. Looks premium and fits well with both ethnic and western wear." }
    ],
    trending: true,
    bestSeller: true,
    newArrival: false,
    stock: 25
  },
  {
    id: "lc-005",
    name: "Meera Victorian Kundan Choker Set",
    category: "jewellery",
    subcategory: "jewellery_sets",
    price: 5999,
    discountPrice: 3499,
    rating: 4.9,
    fabric: "Brass Alloy & Semi-precious Stones",
    sizes: ["Adjustable"],
    colors: [
      { name: "Soft Gold / Emerald", hex: "#D4AF37" }
    ],
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Captivate the room with the Meera Victorian Kundan Choker Set. This bridal-grade masterpiece features a hand-strung choker decorated with premium uncut Kundan glass stones, high-shine emerald beads, and gold plating. Comes with a matching pair of heavy Jhumka earrings and a Maang Tikka.",
    details: [
      "Set Includes: 1 Choker, 2 Earrings, 1 Maang Tikka",
      "Choker Closure: Adjustable thread cord (Dori)",
      "Earrings Length: 3 inches",
      "Material: 22k Gold-plated brass with anti-allergic base",
      "Occasion: Bridal, Wedding, Festive"
    ],
    reviews: [
      { name: "Pooja Hegde", rating: 5, date: "2026-05-09", comment: "Stunning! It looks like real gold and emerald. The adjustable string makes it fit perfectly on my neck. Absolutely worth the price." },
      { name: "Shreya Ghoshal", rating: 5, date: "2026-05-18", comment: "Extremely rich looking choker. I bought it for my friend's wedding reception, and everybody asked me where I got it!" }
    ],
    trending: true,
    bestSeller: true,
    newArrival: true,
    stock: 5
  },
  {
    id: "lc-006",
    name: "Royal Mughal Gold Plated Kada Bangles",
    category: "jewellery",
    subcategory: "bangles",
    price: 2199,
    discountPrice: 1299,
    rating: 4.5,
    fabric: "Gold Plated Brass",
    sizes: ["2.4", "2.6", "2.8"],
    colors: [
      { name: "Gold", hex: "#D4AF37" }
    ],
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Adorn your wrists with the timeless style of Royal Mughal Kada Bangles. Made from brass and heavily plated in 24k yellow gold, these bangles feature beautiful open-work filigree designs encrusted with fine ruby-red stones and synthetic diamonds. Features an openable screw lock for easy wear.",
    details: [
      "Quantity: Set of 2 Kada Bangles",
      "Closure: Side screw lock mechanism",
      "Width: 1.2 cm",
      "Stones: Red Ruby CZ, Clear Polki glass",
      "Base: Nickel-free, lead-free alloy"
    ],
    reviews: [
      { name: "Varsha Dixit", rating: 4, date: "2026-04-30", comment: "The design is very intricate. The lock mechanism is solid and easy to open. Fits very nicely." },
      { name: "Sunita Verma", rating: 5, date: "2026-05-22", comment: "The gold polish is bright but looks elegant, not fake. Perfect accessories for festivals." }
    ],
    trending: false,
    bestSeller: false,
    newArrival: true,
    stock: 10
  },
  {
    id: "lc-007",
    name: "Flora Crystal Rose Gold Adjustable Ring",
    category: "jewellery",
    subcategory: "rings",
    price: 1199,
    discountPrice: 699,
    rating: 4.8,
    fabric: "Rose Gold Plated Alloy",
    sizes: ["Adjustable"],
    colors: [
      { name: "Rose Gold", hex: "#B76E79" },
      { name: "Silver", hex: "#E3E3E3" }
    ],
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&auto=format&fit=crop&q=80"
    ],
    description: "A delicate floral statement for your fingers. The Flora Crystal Ring features a central blooming flower motif set with shimmering cubic zirconia crystals on a premium rose-gold plated adjustable band. Its open design ensures it comfortably fits any finger.",
    details: [
      "Design: Double-layered floral setting",
      "Size: Adjustable (fits US sizes 5 to 9)",
      "Stone: Triple-A grade Cubic Zirconia",
      "Finishing: High polish mirror finish",
      "Weight: 4 grams"
    ],
    reviews: [
      { name: "Kajal Aggarwal", rating: 5, date: "2026-05-19", comment: "Dainty and beautiful. Since it is adjustable, I can wear it on different fingers. Shiny crystals!" }
    ],
    trending: false,
    bestSeller: true,
    newArrival: false,
    stock: 20
  },
  {
    id: "lc-008",
    name: "Shreya Chanderi Floral Silk Kurti",
    category: "kurtis",
    subcategory: "designer_kurtis",
    price: 3499,
    discountPrice: 1999,
    rating: 4.7,
    fabric: "Pure Chanderi Silk",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Beige / Cream", hex: "#F5E6D3" }
    ],
    images: [
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Designed for the modern connoisseur of ethnic wear, the Shreya Chanderi Silk Kurti exudes premium luxury. Made of pure Chanderi silk with a light cotton lining, it displays delicate pastel floral digital printing and hand-done Gotta Patti borders along the neck and sleeves.",
    details: [
      "Length: 45 inches (Knee Length)",
      "Sleeve: Bell sleeves with Gota detailing",
      "Lining: Soft mulmul cotton attached",
      "Care: Dry clean recommended"
    ],
    reviews: [
      { name: "Neha Sharma", rating: 5, date: "2026-05-01", comment: "Excellent texture! The fabric feels rich and cool. Love the soft pastel flower design." }
    ],
    trending: true,
    bestSeller: false,
    newArrival: true,
    stock: 14
  },
  {
    id: "lc-009",
    name: "Princess Cut Gold Plated Pendant Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    price: 1499,
    discountPrice: 799,
    rating: 4.6,
    fabric: "24k Gold Plated Brass",
    sizes: ["Free Size"],
    colors: [
      { name: "Gold", hex: "#D4AF37" }
    ],
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80"
    ],
    description: "The Princess Cut Pendant Necklace offers a delicate gold chain holding a single stunning square-cut sapphire blue zirconia stone surrounded by a halo of micro-crystals. An exquisite daily luxury piece.",
    details: [
      "Chain Length: 18 inches + 2 inches extender",
      "Pendant Size: 1.5 cm x 1.5 cm",
      "Clasp Type: Lobster claw clasp",
      "Plating: 24k gold plating with anti-tarnish coating"
    ],
    reviews: [
      { name: "Aishwarya Rai", rating: 4, date: "2026-05-14", comment: "Simple, chic, and classy. Matches everything." }
    ],
    trending: false,
    bestSeller: false,
    newArrival: false,
    stock: 18
  },
  {
    id: "lc-010",
    name: "Tanvi Floral Zari Banarasi Silk Kurti",
    category: "kurtis",
    subcategory: "designer_kurtis",
    price: 3999,
    discountPrice: 2499,
    rating: 4.9,
    fabric: "Banarasi Art Silk",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Emerald Green", hex: "#046307" }
    ],
    images: [
      "https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80"
    ],
    description: "The Tanvi Banarasi Silk Kurti is a luxurious addition to your wardrobe. Styled in deep emerald green, it features dense golden Zari brocade motifs woven across the bodice, a premium keyhole neck, and beautiful golden borders. Perfectly matched with gold pants or skirts.",
    details: [
      "Length: 46 inches",
      "Sleeve: 3/4 sleeves with heavy zari border",
      "Fit: Flared A-line silhouette",
      "Care: Dry clean only"
    ],
    reviews: [
      { name: "Shalini K.", rating: 5, date: "2026-05-24", comment: "Fabric feels incredibly high quality. Very rich gold weaving, perfect for festivals!" }
    ],
    trending: true,
    bestSeller: true,
    newArrival: false,
    stock: 6
  },
  {
    id: "lc-011",
    name: "Gulabi Gota Work Silk Clutch",
    category: "accessories",
    subcategory: "clutches",
    price: 1999,
    discountPrice: 1199,
    rating: 4.8,
    fabric: "Raw Silk & Metal Frame",
    sizes: ["Free Size"],
    colors: [
      { name: "Blush Pink", hex: "#F8D7DA" },
      { name: "Gold", hex: "#D4AF37" }
    ],
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Complete your ethnic ensemble with the Gulabi Raw Silk Clutch. Hand-embroidered with classic Gota Patti threadwork, it has a polished metal frame, premium gold push clasp, and a detachable gold chain link shoulder strap.",
    details: [
      "Dimensions: 8 x 5 x 2 inches",
      "Fits: iPhone Pro Max, keys, lipstick, cards",
      "Closure: Lock clasp",
      "Strap: 44 inches detachable metal chain"
    ],
    reviews: [
      { name: "Kareena K.", rating: 5, date: "2026-04-29", comment: "Lovely clutch! Matches my festive kurtis beautifully. It easily holds my phone." }
    ],
    trending: false,
    bestSeller: false,
    newArrival: true,
    stock: 12
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Roshni Malhotra",
    rating: 5,
    role: "Verified Customer",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    text: "Ladycute has completely transformed my ethnic wardrobe. The cotton kurtis are extremely comfortable for the summer, and the imitation jewellery doesn't tarnish. Customer support was helpful when I needed to exchange sizes!"
  },
  {
    id: 2,
    name: "Deepika Padukone",
    rating: 5,
    role: "Fashion Influencer",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    text: "I was highly skeptical about the jewelry sets online, but the Meera Choker set exceeded my expectations! The weight is perfect and it sparkles just like real gold. Shipping was super fast too. Will buy again!"
  },
  {
    id: 3,
    name: "Komal Pandey",
    rating: 5,
    role: "Regular Buyer",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    text: "The Banarasi Silk Kurti is beautiful and the stitching is pristine. I love that their website is so quick to browse, especially on mobile. Applying coupons is easy, and payment was secure."
  }
];

export const instagramFeed = [
  { id: 1, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop&q=80" },
  { id: 2, image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&h=400&fit=crop&q=80" },
  { id: 3, image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=400&h=400&fit=crop&q=80" },
  { id: 4, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&q=80" },
  { id: 5, image: "https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?w=400&h=400&fit=crop&q=80" },
  { id: 6, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&q=80" }
];
