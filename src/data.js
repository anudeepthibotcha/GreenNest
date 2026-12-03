
// ============================================================
// GREENNEST - ONLINE NURSERY & GARDENING SERVICES PLATFORM
// Complete centralized application data
// ============================================================

// ------------------------------------------------------------
// 1. PRODUCT CATEGORIES
// ------------------------------------------------------------

export const categories = [
  "Indoor Plants",
  "Outdoor Plants",
  "Flowering Plants",
  "Succulents & Cacti",
  "Seeds",
  "Pots & Planters",
  "Gardening Tools",
  "Fertilizers & Soil",
];

// ------------------------------------------------------------
// 2. PRODUCT FACTORY
// ------------------------------------------------------------

const productImages = {
  plants: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700",
  flowers: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700",
  succulents: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700",
  seeds: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700",
  pots: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700",
  tools: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700",
  soil: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700",
};

function makeProduct(
  id,
  name,
  category,
  price,
  vendorId,
  emoji,
  description,
  imageType,
  type = "Outdoor",
  size = "Medium"
) {
  const image = productImages[imageType] || productImages.plants;

  return {
    id,
    sku: `GN-PL-${String(id).padStart(3, "0")}`,
    name,
    category,
    type,
    price,
    originalPrice: Math.round(price * 1.2),
    stock: 15 + (id % 35),
    rating: Number((4.4 + (id % 6) * 0.1).toFixed(1)),
    reviewCount: 20 + id * 3,
    emoji,
    brand: getVendorName(vendorId),
    vendorId,
    description,
    care: getCareInstructions(category),
    sunlight: getSunlight(category),
    watering: getWatering(category),
    difficulty: id % 4 === 0 ? "Medium" : "Easy",
    size,
    availability: "In Stock",
    featured: id % 5 === 0,
    image,
  };
}

function getVendorName(vendorId) {
  const vendors = {
    1: "Green Valley Nursery",
    2: "Nature First Nursery",
    3: "Bloom Garden Center",
    4: "Farm Fresh Seeds",
    5: "Urban Pots",
    6: "GardenPro",
    7: "Rahul Kumar",
    8: "Succulent World",
    9: "Green Thumb Services",
    10: "Earth Care Organics",
  };

  return vendors[vendorId] || "GreenNest Marketplace";
}

function getCareInstructions(category) {
  const instructions = {
    "Indoor Plants": "Keep in suitable indirect light and water according to soil moisture.",
    "Outdoor Plants": "Provide suitable sunlight and water according to the weather.",
    "Flowering Plants": "Provide adequate sunlight, regular watering, and remove dry flowers.",
    "Succulents & Cacti": "Use well-draining soil and allow the soil to dry between watering.",
    Seeds: "Follow the seed packet instructions for sowing, sunlight, and watering.",
    "Pots & Planters": "Clean regularly and ensure suitable drainage for planted containers.",
    "Gardening Tools": "Clean and dry after use. Store in a safe, dry location.",
    "Fertilizers & Soil": "Follow the manufacturer's application and storage instructions.",
  };

  return instructions[category] || "Follow the product instructions.";
}

function getSunlight(category) {
  if (category === "Indoor Plants") return "Indirect sunlight";
  if (category === "Outdoor Plants") return "Full or partial sunlight";
  if (category === "Flowering Plants") return "Full sunlight";
  if (category === "Succulents & Cacti") return "Bright sunlight";
  if (category === "Seeds") return "According to seed variety";
  return "Not applicable";
}

function getWatering(category) {
  if (category === "Indoor Plants") return "Once or twice a week";
  if (category === "Outdoor Plants") return "2-3 times a week";
  if (category === "Flowering Plants") return "Regular watering";
  if (category === "Succulents & Cacti") return "Every 2-3 weeks";
  if (category === "Seeds") return "Keep soil moist during germination";
  return "Not applicable";
}

// ------------------------------------------------------------
// 3. PRODUCT DATA - 80 PRODUCTS
// 10 PRODUCTS IN EACH CATEGORY
// ------------------------------------------------------------

const productRecords = [
  // INDOOR PLANTS - 10 PRODUCTS
  [1, "Monstera Deliciosa", "Indoor Plants", 799, 1, "🌿", "A tropical indoor plant with beautiful split leaves.", "plants", "Indoor", "Medium"],
  [2, "Snake Plant", "Indoor Plants", 499, 2, "🪴", "A low-maintenance indoor plant for homes and offices.", "plants", "Indoor", "Small"],
  [3, "Rubber Plant", "Indoor Plants", 699, 1, "🌱", "An attractive foliage plant with thick glossy leaves.", "plants", "Indoor", "Medium"],
  [4, "Money Plant", "Indoor Plants", 249, 2, "🍃", "A popular trailing plant for shelves and hanging baskets.", "plants", "Indoor", "Small"],
  [5, "ZZ Plant", "Indoor Plants", 649, 1, "🪴", "A hardy decorative plant with waxy green leaves.", "plants", "Indoor", "Medium"],
  [6, "Boston Fern", "Indoor Plants", 399, 3, "🌿", "A lush fern suitable for indoor hanging baskets.", "plants", "Indoor", "Medium"],
  [7, "Bamboo Palm", "Indoor Plants", 749, 2, "🎋", "A graceful palm for bright indoor spaces.", "plants", "Indoor", "Large"],
  [8, "Dracaena Plant", "Indoor Plants", 599, 1, "🌱", "A decorative foliage plant for home interiors.", "plants", "Indoor", "Medium"],
  [9, "Philodendron Brasil", "Indoor Plants", 549, 2, "🍃", "A trailing plant with green and yellow variegated leaves.", "plants", "Indoor", "Small"],
  [10, "Spider Plant", "Indoor Plants", 299, 3, "🌿", "A beginner-friendly plant with arching green leaves.", "plants", "Indoor", "Medium"],

  // OUTDOOR PLANTS - 10 PRODUCTS
  [11, "Areca Palm", "Outdoor Plants", 899, 1, "🌴", "A lush tropical palm for balconies and gardens.", "plants", "Outdoor", "Large"],
  [12, "Croton Plant", "Outdoor Plants", 349, 1, "🍃", "A colourful foliage plant with red, yellow, and green leaves.", "plants", "Outdoor", "Medium"],
  [13, "Bougainvillea Plant", "Outdoor Plants", 449, 3, "🌺", "A colourful outdoor plant suitable for garden spaces.", "flowers", "Outdoor", "Medium"],
  [14, "Lemon Plant", "Outdoor Plants", 599, 1, "🍋", "A young lemon plant for gardens and large containers.", "plants", "Outdoor", "Medium"],
  [15, "Guava Plant", "Outdoor Plants", 499, 3, "🌳", "A young guava plant for home gardens.", "plants", "Outdoor", "Medium"],
  [16, "Mango Plant", "Outdoor Plants", 799, 1, "🥭", "A young mango plant suitable for outdoor growing.", "plants", "Outdoor", "Large"],
  [17, "Curry Leaf Plant", "Outdoor Plants", 249, 3, "🌿", "A useful aromatic plant for home kitchens and gardens.", "plants", "Outdoor", "Medium"],
  [18, "Tulsi Plant", "Outdoor Plants", 149, 1, "🌱", "A traditional aromatic plant for home gardens.", "plants", "Outdoor", "Small"],
  [19, "Jade Outdoor Plant", "Outdoor Plants", 299, 8, "🌵", "A hardy plant suitable for sunny outdoor spaces.", "succulents", "Outdoor", "Small"],
  [20, "Hibiscus Outdoor Plant", "Outdoor Plants", 399, 3, "🌺", "A tropical plant with large colourful blooms.", "flowers", "Outdoor", "Medium"],

  // FLOWERING PLANTS - 10 PRODUCTS
  [21, "Peace Lily", "Flowering Plants", 599, 2, "🌸", "An elegant plant with beautiful white blooms.", "flowers", "Indoor", "Medium"],
  [22, "Rose Plant", "Flowering Plants", 349, 3, "🌹", "A flowering rose plant for balconies and gardens.", "flowers", "Outdoor", "Small"],
  [23, "Marigold Plant", "Flowering Plants", 149, 3, "🌼", "A bright flowering plant for outdoor gardens.", "flowers", "Outdoor", "Small"],
  [24, "Hibiscus Plant", "Flowering Plants", 399, 1, "🌺", "A tropical flowering plant with colourful blooms.", "flowers", "Outdoor", "Medium"],
  [25, "Jasmine Plant", "Flowering Plants", 299, 3, "🌼", "A fragrant flowering plant for balconies and gardens.", "flowers", "Outdoor", "Medium"],
  [26, "Chrysanthemum Plant", "Flowering Plants", 249, 3, "🌸", "A colourful plant that brightens outdoor spaces.", "flowers", "Outdoor", "Small"],
  [27, "Lavender Plant", "Flowering Plants", 499, 3, "💜", "An aromatic plant with attractive purple flowers.", "flowers", "Outdoor", "Medium"],
  [28, "Geranium Plant", "Flowering Plants", 299, 1, "🌺", "A decorative flowering plant for balconies.", "flowers", "Outdoor", "Small"],
  [29, "Petunia Plant", "Flowering Plants", 199, 3, "🌷", "A colourful flowering plant for pots and garden beds.", "flowers", "Outdoor", "Small"],
  [30, "Ixora Plant", "Flowering Plants", 349, 1, "🌺", "A compact flowering shrub with clustered blooms.", "flowers", "Outdoor", "Medium"],

  // SUCCULENTS & CACTI - 10 PRODUCTS
  [31, "Jade Plant", "Succulents & Cacti", 299, 8, "🌵", "A compact succulent with thick green leaves.", "succulents", "Indoor", "Small"],
  [32, "Aloe Vera", "Succulents & Cacti", 199, 8, "🌵", "A popular succulent with thick fleshy leaves.", "succulents", "Indoor", "Small"],
  [33, "Cactus Collection", "Succulents & Cacti", 499, 8, "🌵", "A collection of small decorative cacti.", "succulents", "Indoor", "Set of 3"],
  [34, "Echeveria Succulent", "Succulents & Cacti", 179, 8, "🌵", "A compact rosette-shaped succulent.", "succulents", "Indoor", "Small"],
  [35, "Haworthia Zebra", "Succulents & Cacti", 229, 8, "🌵", "A small succulent with distinctive white stripes.", "succulents", "Indoor", "Small"],
  [36, "String of Pearls", "Succulents & Cacti", 349, 8, "🌿", "A trailing succulent with bead-like leaves.", "succulents", "Indoor", "Small"],
  [37, "Moon Cactus", "Succulents & Cacti", 249, 8, "🌵", "A colourful grafted cactus for decorative displays.", "succulents", "Indoor", "Small"],
  [38, "Zebra Cactus", "Succulents & Cacti", 199, 8, "🌵", "A compact succulent with patterned leaves.", "succulents", "Indoor", "Small"],
  [39, "Burro's Tail", "Succulents & Cacti", 399, 8, "🌱", "A trailing succulent suitable for hanging planters.", "succulents", "Indoor", "Small"],
  [40, "Golden Barrel Cactus", "Succulents & Cacti", 449, 8, "🌵", "A rounded decorative cactus for bright spaces.", "succulents", "Outdoor", "Medium"],

  // SEEDS - 10 PRODUCTS
  [41, "Organic Vegetable Seeds", "Seeds", 199, 4, "🌱", "A collection of seeds for growing vegetables at home.", "seeds", "Outdoor", "Seed Pack"],
  [42, "Sunflower Seeds", "Seeds", 99, 4, "🌻", "Seeds for growing bright sunflower plants.", "seeds", "Outdoor", "Seed Pack"],
  [43, "Tomato Seeds", "Seeds", 79, 4, "🍅", "Seeds for growing fresh tomatoes in home gardens.", "seeds", "Outdoor", "Seed Pack"],
  [44, "Cucumber Seeds", "Seeds", 69, 4, "🥒", "Seeds suitable for home kitchen gardens.", "seeds", "Outdoor", "Seed Pack"],
  [45, "Chilli Seeds", "Seeds", 59, 4, "🌶️", "Seeds for growing chilli plants in containers.", "seeds", "Outdoor", "Seed Pack"],
  [46, "Spinach Seeds", "Seeds", 49, 4, "🥬", "Seeds for growing fresh spinach at home.", "seeds", "Outdoor", "Seed Pack"],
  [47, "Coriander Seeds", "Seeds", 39, 4, "🌿", "Seeds for growing fresh coriander leaves.", "seeds", "Outdoor", "Seed Pack"],
  [48, "Carrot Seeds", "Seeds", 69, 4, "🥕", "Seeds for growing carrots in garden beds.", "seeds", "Outdoor", "Seed Pack"],
  [49, "Radish Seeds", "Seeds", 49, 4, "🌱", "Fast-growing seeds for home vegetable gardens.", "seeds", "Outdoor", "Seed Pack"],
  [50, "Basil Seeds", "Seeds", 89, 4, "🌿", "Seeds for growing aromatic basil plants.", "seeds", "Outdoor", "Seed Pack"],

  // POTS & PLANTERS - 10 PRODUCTS
  [51, "Ceramic Planter", "Pots & Planters", 449, 5, "🏺", "A stylish ceramic planter for indoor plants.", "pots", "Indoor", "Medium"],
  [52, "Hanging Planter", "Pots & Planters", 349, 5, "🪴", "A decorative hanging planter for balconies.", "pots", "Indoor", "Medium"],
  [53, "Terracotta Pot Set", "Pots & Planters", 599, 5, "🏺", "A set of traditional terracotta pots.", "pots", "Outdoor", "Set of 3"],
  [54, "Wooden Plant Stand", "Pots & Planters", 799, 5, "🪵", "A decorative wooden stand for displaying plants.", "pots", "Indoor", "Medium"],
  [55, "Self-Watering Pot", "Pots & Planters", 399, 5, "🪴", "A planter designed to maintain soil moisture.", "pots", "Indoor", "Medium"],
  [56, "Plastic Garden Pot Set", "Pots & Planters", 299, 5, "🪴", "Lightweight pots for everyday gardening.", "pots", "Outdoor", "Set of 5"],
  [57, "Decorative Wall Planter", "Pots & Planters", 499, 5, "🏺", "A wall-mounted planter for decorative green spaces.", "pots", "Indoor", "Medium"],
  [58, "Large Garden Tub", "Pots & Planters", 699, 5, "🪴", "A large container for growing outdoor plants.", "pots", "Outdoor", "Large"],
  [59, "Metal Plant Stand", "Pots & Planters", 899, 5, "🪴", "A sturdy stand for displaying multiple plants.", "pots", "Indoor", "Large"],
  [60, "Mini Desk Planter", "Pots & Planters", 149, 5, "🏺", "A compact planter for desks and shelves.", "pots", "Indoor", "Small"],

  // GARDENING TOOLS - 10 PRODUCTS
  [61, "Gardening Tool Kit", "Gardening Tools", 699, 6, "🧰", "A practical kit containing essential gardening tools.", "tools", "Outdoor", "Complete Kit"],
  [62, "Pruning Shears", "Gardening Tools", 299, 6, "✂️", "A pruning tool for trimming branches and plants.", "tools", "Outdoor", "Standard"],
  [63, "Watering Can", "Gardening Tools", 249, 6, "🚿", "A lightweight watering can for home gardens.", "tools", "Outdoor", "5 Litres"],
  [64, "Garden Gloves", "Gardening Tools", 179, 6, "🧤", "Reusable gloves for planting and garden maintenance.", "tools", "Outdoor", "Medium"],
  [65, "Garden Hand Trowel", "Gardening Tools", 149, 6, "🛠️", "A compact tool for planting and soil preparation.", "tools", "Outdoor", "Standard"],
  [66, "Garden Rake", "Gardening Tools", 249, 6, "🧹", "A useful rake for collecting leaves and garden debris.", "tools", "Outdoor", "Standard"],
  [67, "Garden Spray Bottle", "Gardening Tools", 129, 6, "💧", "A spray bottle for misting plants and seedlings.", "tools", "Indoor", "500 ml"],
  [68, "Garden Hose Pipe", "Gardening Tools", 899, 6, "🚿", "A flexible hose pipe for watering garden areas.", "tools", "Outdoor", "15 Metres"],
  [69, "Soil Moisture Meter", "Gardening Tools", 399, 6, "📏", "A tool for checking soil moisture levels.", "tools", "Indoor", "Standard"],
  [70, "Garden Wheelbarrow", "Gardening Tools", 1499, 6, "🛒", "A garden cart for moving soil and garden materials.", "tools", "Outdoor", "Large"],

  // FERTILIZERS & SOIL - 10 PRODUCTS
  [71, "Organic Vermicompost", "Fertilizers & Soil", 199, 10, "🌱", "Organic compost for improving soil structure.", "soil", "Outdoor", "5 kg"],
  [72, "Potting Soil Mix", "Fertilizers & Soil", 249, 10, "🪴", "A general-purpose potting mix for common plants.", "soil", "Outdoor", "5 kg"],
  [73, "Cocopeat Block", "Fertilizers & Soil", 149, 10, "🌱", "A lightweight growing medium for seed starting.", "soil", "Outdoor", "1 kg Block"],
  [74, "Neem Cake Fertilizer", "Fertilizers & Soil", 179, 10, "🌿", "A plant-based soil amendment for gardening.", "soil", "Outdoor", "1 kg"],
  [75, "Perlite Growing Medium", "Fertilizers & Soil", 179, 10, "🪴", "A lightweight medium that improves soil aeration.", "soil", "Outdoor", "1 kg"],
  [76, "Organic Bone Meal", "Fertilizers & Soil", 249, 10, "🌱", "A soil amendment commonly used as a phosphorus source.", "soil", "Outdoor", "1 kg"],
  [77, "Organic Neem Oil", "Fertilizers & Soil", 199, 10, "🌿", "A neem-based garden care product.", "soil", "Outdoor", "250 ml"],
  [78, "Seaweed Plant Tonic", "Fertilizers & Soil", 299, 10, "🌱", "A seaweed-based plant tonic for garden use.", "soil", "Outdoor", "500 ml"],
  [79, "Organic Manure", "Fertilizers & Soil", 149, 10, "🌱", "Organic manure for improving garden soil.", "soil", "Outdoor", "2 kg"],
  [80, "Cactus Potting Mix", "Fertilizers & Soil", 199, 10, "🌵", "A well-draining soil mix for cacti and succulents.", "soil", "Outdoor", "2 kg"],
];

export const starterProducts = productRecords.map((record) =>
  makeProduct(...record)
);

// ------------------------------------------------------------
// 4. GARDENING SERVICES
// ------------------------------------------------------------

export const starterServices = [
  {
    id: 1,
    name: "Home Gardening",
    category: "Gardening",
    description: "Professional assistance with setting up and maintaining home gardens.",
    price: 799,
    duration: "2 hours",
    emoji: "🏡",
    providerId: 7,
    rating: 4.8,
    available: true,
  },
  {
    id: 2,
    name: "Lawn Maintenance",
    category: "Maintenance",
    description: "Keep your lawn neat, healthy, and beautiful with regular maintenance.",
    price: 999,
    duration: "3 hours",
    emoji: "🌳",
    providerId: 6,
    rating: 4.7,
    available: true,
  },
  {
    id: 3,
    name: "Plant Care & Pruning",
    category: "Plant Care",
    description: "Professional pruning, repotting, trimming, and routine plant care.",
    price: 599,
    duration: "1.5 hours",
    emoji: "✂️",
    providerId: 7,
    rating: 4.9,
    available: true,
  },
  {
    id: 4,
    name: "Garden Setup",
    category: "Gardening",
    description: "Plan and create a beautiful garden space based on your requirements.",
    price: 1499,
    duration: "4 hours",
    emoji: "🌼",
    providerId: 9,
    rating: 4.8,
    available: true,
  },
  {
    id: 5,
    name: "Balcony Garden Setup",
    category: "Gardening",
    description: "Transform your balcony into a beautiful green space.",
    price: 1199,
    duration: "3 hours",
    emoji: "🌿",
    providerId: 7,
    rating: 4.7,
    available: true,
  },
  {
    id: 6,
    name: "Terrace Gardening",
    category: "Gardening",
    description: "Professional setup and maintenance of terrace gardens.",
    price: 1799,
    duration: "4 hours",
    emoji: "🏠",
    providerId: 6,
    rating: 4.8,
    available: true,
  },
  {
    id: 7,
    name: "Plant Repotting",
    category: "Plant Care",
    description: "Repot indoor and outdoor plants with suitable soil and containers.",
    price: 399,
    duration: "1 hour",
    emoji: "🪴",
    providerId: 7,
    rating: 4.6,
    available: true,
  },
  {
    id: 8,
    name: "Garden Cleaning",
    category: "Maintenance",
    description: "Removal of dry leaves and basic outdoor garden cleaning.",
    price: 699,
    duration: "2 hours",
    emoji: "🧹",
    providerId: 9,
    rating: 4.5,
    available: true,
  },
  {
    id: 9,
    name: "Vegetable Garden Setup",
    category: "Gardening",
    description: "Set up a home vegetable garden with suitable containers and soil.",
    price: 1299,
    duration: "3 hours",
    emoji: "🥕",
    providerId: 7,
    rating: 4.8,
    available: true,
  },
  {
    id: 10,
    name: "Monthly Garden Maintenance",
    category: "Maintenance",
    description: "Monthly maintenance covering pruning, watering checks, and plant care.",
    price: 2499,
    duration: "Monthly package",
    emoji: "🌻",
    providerId: 6,
    rating: 4.9,
    available: true,
  },
];

// ------------------------------------------------------------
// 5. NURSERY AND GARDENER PROVIDERS
// ------------------------------------------------------------

export const starterProviders = [
  { id: 1, name: "Green Valley Nursery", email: "greenvalley@example.com", phone: "9876543210", type: "Nursery", city: "Hyderabad", address: "Miyapur, Hyderabad", experience: "8 years", status: "Approved", joinedDate: "2026-01-15", productCount: 10 },
  { id: 2, name: "Nature First Nursery", email: "naturefirst@example.com", phone: "9876543211", type: "Nursery", city: "Hyderabad", address: "Kukatpally, Hyderabad", experience: "5 years", status: "Approved", joinedDate: "2026-02-10", productCount: 10 },
  { id: 3, name: "Bloom Garden Center", email: "bloomgarden@example.com", phone: "9876543212", type: "Nursery", city: "Hyderabad", address: "Madhapur, Hyderabad", experience: "6 years", status: "Pending", joinedDate: "2026-03-12", productCount: 10 },
  { id: 4, name: "Farm Fresh Seeds", email: "farmfresh@example.com", phone: "9876543213", type: "Nursery", city: "Hyderabad", address: "Kompally, Hyderabad", experience: "4 years", status: "Approved", joinedDate: "2026-04-05", productCount: 10 },
  { id: 5, name: "Urban Pots", email: "urbanpots@example.com", phone: "9876543214", type: "Nursery", city: "Secunderabad", address: "Begumpet, Hyderabad", experience: "3 years", status: "Pending", joinedDate: "2026-05-18", productCount: 10 },
  { id: 6, name: "GardenPro Services", email: "gardenpro@example.com", phone: "9876543215", type: "Gardener", city: "Hyderabad", address: "Gachibowli, Hyderabad", experience: "7 years", status: "Approved", joinedDate: "2026-06-01", productCount: 0 },
  { id: 7, name: "Rahul Kumar", email: "rahul.gardener@example.com", phone: "9876543216", type: "Gardener", city: "Hyderabad", address: "Kondapur, Hyderabad", experience: "5 years", status: "Approved", joinedDate: "2026-06-15", productCount: 0 },
  { id: 8, name: "Succulent World", email: "succulent@example.com", phone: "9876543217", type: "Nursery", city: "Hyderabad", address: "Manikonda, Hyderabad", experience: "4 years", status: "Approved", joinedDate: "2026-07-20", productCount: 10 },
  { id: 9, name: "Green Thumb Services", email: "greenthumb@example.com", phone: "9876543218", type: "Gardener", city: "Hyderabad", address: "Jubilee Hills, Hyderabad", experience: "9 years", status: "Pending", joinedDate: "2026-08-12", productCount: 0 },
  { id: 10, name: "Earth Care Organics", email: "earthcare@example.com", phone: "9876543219", type: "Nursery", city: "Hyderabad", address: "LB Nagar, Hyderabad", experience: "6 years", status: "Rejected", joinedDate: "2026-09-01", productCount: 10 },
];

// ------------------------------------------------------------
// 6. SAMPLE CUSTOMERS
// ------------------------------------------------------------

export const starterUsers = [
  { id: 1, name: "Ananya Reddy", email: "ananya@example.com", phone: "9000000001", role: "Customer", city: "Hyderabad", status: "Active", joinedDate: "2026-01-10" },
  { id: 2, name: "Arjun Sharma", email: "arjun@example.com", phone: "9000000002", role: "Customer", city: "Hyderabad", status: "Active", joinedDate: "2026-02-15" },
  { id: 3, name: "Priya Mehta", email: "priya@example.com", phone: "9000000003", role: "Customer", city: "Secunderabad", status: "Active", joinedDate: "2026-03-20" },
  { id: 4, name: "Karthik Rao", email: "karthik@example.com", phone: "9000000004", role: "Customer", city: "Hyderabad", status: "Active", joinedDate: "2026-04-05" },
  { id: 5, name: "Sneha Patel", email: "sneha@example.com", phone: "9000000005", role: "Customer", city: "Hyderabad", status: "Active", joinedDate: "2026-05-11" },
  { id: 6, name: "Rahul Verma", email: "rahul@example.com", phone: "9000000006", role: "Customer", city: "Hyderabad", status: "Active", joinedDate: "2026-06-17" },
  { id: 7, name: "Divya Rao", email: "divya@example.com", phone: "9000000007", role: "Customer", city: "Secunderabad", status: "Active", joinedDate: "2026-07-09" },
  { id: 8, name: "Vikram Singh", email: "vikram@example.com", phone: "9000000008", role: "Customer", city: "Hyderabad", status: "Active", joinedDate: "2026-08-21" },
];

// ------------------------------------------------------------
// 7. SAMPLE CUSTOMER ORDERS
// ------------------------------------------------------------

export const starterOrders = [
  {
    id: 1001, orderNumber: "GN-ORD-1001", customerId: 1,
    customerName: "Ananya Reddy",
    items: [
      { productId: 1, name: "Monstera Deliciosa", quantity: 1, price: 799 },
      { productId: 51, name: "Ceramic Planter", quantity: 1, price: 449 },
    ],
    subtotal: 1248, deliveryCharge: 50, total: 1298,
    paymentMethod: "Cash on Delivery", paymentStatus: "Pending",
    status: "Delivered", address: "Miyapur, Hyderabad", orderDate: "2026-10-12",
  },
  {
    id: 1002, orderNumber: "GN-ORD-1002", customerId: 2,
    customerName: "Arjun Sharma",
    items: [{ productId: 2, name: "Snake Plant", quantity: 2, price: 499 }],
    subtotal: 998, deliveryCharge: 50, total: 1048,
    paymentMethod: "UPI", paymentStatus: "Paid",
    status: "Delivered", address: "Kukatpally, Hyderabad", orderDate: "2026-10-15",
  },
  {
    id: 1003, orderNumber: "GN-ORD-1003", customerId: 3,
    customerName: "Priya Mehta",
    items: [{ productId: 22, name: "Rose Plant", quantity: 3, price: 349 }],
    subtotal: 1047, deliveryCharge: 50, total: 1097,
    paymentMethod: "UPI", paymentStatus: "Paid",
    status: "Processing", address: "Begumpet, Hyderabad", orderDate: "2026-10-18",
  },
  {
    id: 1004, orderNumber: "GN-ORD-1004", customerId: 4,
    customerName: "Karthik Rao",
    items: [
      { productId: 41, name: "Organic Vegetable Seeds", quantity: 2, price: 199 },
      { productId: 71, name: "Organic Vermicompost", quantity: 1, price: 199 },
    ],
    subtotal: 597, deliveryCharge: 40, total: 637,
    paymentMethod: "Cash on Delivery", paymentStatus: "Pending",
    status: "Confirmed", address: "Gachibowli, Hyderabad", orderDate: "2026-10-20",
  },
  {
    id: 1005, orderNumber: "GN-ORD-1005", customerId: 5,
    customerName: "Sneha Patel",
    items: [{ productId: 21, name: "Peace Lily", quantity: 1, price: 599 }],
    subtotal: 599, deliveryCharge: 50, total: 649,
    paymentMethod: "UPI", paymentStatus: "Paid",
    status: "Shipped", address: "Madhapur, Hyderabad", orderDate: "2026-10-22",
  },
  {
    id: 1006, orderNumber: "GN-ORD-1006", customerId: 6,
    customerName: "Rahul Verma",
    items: [{ productId: 61, name: "Gardening Tool Kit", quantity: 1, price: 699 }],
    subtotal: 699, deliveryCharge: 50, total: 749,
    paymentMethod: "UPI", paymentStatus: "Paid",
    status: "Delivered", address: "Manikonda, Hyderabad", orderDate: "2026-10-25",
  },
  {
    id: 1007, orderNumber: "GN-ORD-1007", customerId: 7,
    customerName: "Divya Rao",
    items: [
      { productId: 4, name: "Money Plant", quantity: 2, price: 249 },
      { productId: 53, name: "Terracotta Pot Set", quantity: 1, price: 599 },
    ],
    subtotal: 1097, deliveryCharge: 50, total: 1147,
    paymentMethod: "UPI", paymentStatus: "Paid",
    status: "Processing", address: "Secunderabad", orderDate: "2026-10-27",
  },
  {
    id: 1008, orderNumber: "GN-ORD-1008", customerId: 8,
    customerName: "Vikram Singh",
    items: [{ productId: 32, name: "Aloe Vera", quantity: 3, price: 199 }],
    subtotal: 597, deliveryCharge: 40, total: 637,
    paymentMethod: "Cash on Delivery", paymentStatus: "Pending",
    status: "Cancelled", address: "Kondapur, Hyderabad", orderDate: "2026-10-29",
  },
];

// ------------------------------------------------------------
// 8. SAMPLE GARDENING SERVICE BOOKINGS
// ------------------------------------------------------------

export const starterBookings = [
  {
    id: 2001, bookingNumber: "GN-BKG-2001", customerId: 1,
    customerName: "Ananya Reddy", serviceId: 1, serviceName: "Home Gardening",
    providerId: 7, providerName: "Rahul Kumar", date: "2026-12-02",
    time: "09:00 AM", address: "Miyapur, Hyderabad", price: 799,
    status: "Accepted", paymentStatus: "Pending", notes: "Help with arranging indoor plants.",
  },
  {
    id: 2002, bookingNumber: "GN-BKG-2002", customerId: 2,
    customerName: "Arjun Sharma", serviceId: 2, serviceName: "Lawn Maintenance",
    providerId: 6, providerName: "GardenPro Services", date: "2026-12-03",
    time: "10:00 AM", address: "Gachibowli, Hyderabad", price: 999,
    status: "Pending", paymentStatus: "Pending", notes: "Regular lawn cleaning and maintenance.",
  },
  {
    id: 2003, bookingNumber: "GN-BKG-2003", customerId: 3,
    customerName: "Priya Mehta", serviceId: 3, serviceName: "Plant Care & Pruning",
    providerId: 7, providerName: "Rahul Kumar", date: "2026-12-04",
    time: "11:00 AM", address: "Begumpet, Hyderabad", price: 599,
    status: "Completed", paymentStatus: "Paid", notes: "Pruning of balcony plants.",
  },
  {
    id: 2004, bookingNumber: "GN-BKG-2004", customerId: 4,
    customerName: "Karthik Rao", serviceId: 4, serviceName: "Garden Setup",
    providerId: 9, providerName: "Green Thumb Services", date: "2026-12-05",
    time: "09:30 AM", address: "Kondapur, Hyderabad", price: 1499,
    status: "Pending", paymentStatus: "Pending", notes: "New terrace garden setup.",
  },
  {
    id: 2005, bookingNumber: "GN-BKG-2005", customerId: 5,
    customerName: "Sneha Patel", serviceId: 5, serviceName: "Balcony Garden Setup",
    providerId: 7, providerName: "Rahul Kumar", date: "2026-12-06",
    time: "02:00 PM", address: "Madhapur, Hyderabad", price: 1199,
    status: "Accepted", paymentStatus: "Pending", notes: "Create a small balcony garden.",
  },
  {
    id: 2006, bookingNumber: "GN-BKG-2006", customerId: 6,
    customerName: "Rahul Verma", serviceId: 7, serviceName: "Plant Repotting",
    providerId: 6, providerName: "GardenPro Services", date: "2026-12-07",
    time: "04:00 PM", address: "Manikonda, Hyderabad", price: 399,
    status: "Rejected", paymentStatus: "Pending", notes: "Repot five indoor plants.",
  },
  {
    id: 2007, bookingNumber: "GN-BKG-2007", customerId: 7,
    customerName: "Divya Rao", serviceId: 8, serviceName: "Garden Cleaning",
    providerId: 9, providerName: "Green Thumb Services", date: "2026-12-08",
    time: "08:00 AM", address: "Secunderabad", price: 699,
    status: "Pending", paymentStatus: "Pending", notes: "Clean the outdoor garden.",
  },
  {
    id: 2008, bookingNumber: "GN-BKG-2008", customerId: 8,
    customerName: "Vikram Singh", serviceId: 9, serviceName: "Vegetable Garden Setup",
    providerId: 7, providerName: "Rahul Kumar", date: "2026-12-09",
    time: "10:00 AM", address: "Kondapur, Hyderabad", price: 1299,
    status: "Accepted", paymentStatus: "Pending", notes: "Set up a small vegetable garden.",
  },
];

// ------------------------------------------------------------
// 9. PRODUCT REVIEWS
// ------------------------------------------------------------

export const starterReviews = [
  { id: 1, productId: 1, customerId: 1, customerName: "Ananya Reddy", rating: 5, comment: "Beautiful plant. Received in excellent condition.", date: "2026-10-15" },
  { id: 2, productId: 2, customerId: 2, customerName: "Arjun Sharma", rating: 5, comment: "Very easy to maintain. Good packaging.", date: "2026-10-18" },
  { id: 3, productId: 21, customerId: 3, customerName: "Priya Mehta", rating: 5, comment: "Healthy plant with beautiful leaves.", date: "2026-10-20" },
  { id: 4, productId: 22, customerId: 4, customerName: "Karthik Rao", rating: 4, comment: "Good quality rose plant.", date: "2026-10-21" },
  { id: 5, productId: 41, customerId: 5, customerName: "Sneha Patel", rating: 5, comment: "Seeds arrived on time and were properly packed.", date: "2026-10-22" },
  { id: 6, productId: 51, customerId: 6, customerName: "Rahul Verma", rating: 4, comment: "Nice planter with a good finish.", date: "2026-10-23" },
  { id: 7, productId: 61, customerId: 7, customerName: "Divya Rao", rating: 5, comment: "Useful tools for home gardening.", date: "2026-10-24" },
  { id: 8, productId: 4, customerId: 8, customerName: "Vikram Singh", rating: 5, comment: "Healthy money plant. Would recommend.", date: "2026-10-25" },
  { id: 9, productId: 31, customerId: 1, customerName: "Ananya Reddy", rating: 4, comment: "Compact and attractive succulent.", date: "2026-10-26" },
  { id: 10, productId: 32, customerId: 2, customerName: "Arjun Sharma", rating: 5, comment: "Good quality aloe vera plant.", date: "2026-10-27" },
  { id: 11, productId: 53, customerId: 3, customerName: "Priya Mehta", rating: 5, comment: "Beautiful traditional terracotta pots.", date: "2026-10-28" },
  { id: 12, productId: 71, customerId: 4, customerName: "Karthik Rao", rating: 5, comment: "Good compost for my home garden.", date: "2026-10-29" },
];

// ------------------------------------------------------------
// 10. NOTIFICATIONS
// ------------------------------------------------------------

export const starterNotifications = [
  { id: 1, userId: 1, title: "Order Delivered", message: "Your order GN-ORD-1001 has been delivered.", type: "Order", read: false, date: "2026-10-12" },
  { id: 2, userId: 1, title: "Booking Accepted", message: "Your Home Gardening booking has been accepted.", type: "Booking", read: false, date: "2026-11-25" },
  { id: 3, userId: 2, title: "Order Delivered", message: "Your Snake Plant order has been delivered.", type: "Order", read: true, date: "2026-10-15" },
  { id: 4, userId: 3, title: "Booking Completed", message: "Your Plant Care & Pruning service is completed.", type: "Booking", read: false, date: "2026-11-26" },
  { id: 5, userId: 4, title: "New Booking Request", message: "Your Garden Setup request is awaiting confirmation.", type: "Booking", read: false, date: "2026-11-27" },
  { id: 6, userId: 5, title: "Order Shipped", message: "Your Peace Lily order is on its way.", type: "Order", read: false, date: "2026-11-28" },
  { id: 7, userId: 6, title: "Booking Update", message: "Your Plant Repotting request was rejected.", type: "Booking", read: true, date: "2026-11-28" },
  { id: 8, userId: 7, title: "Welcome to GreenNest", message: "Explore plants and gardening services.", type: "General", read: true, date: "2026-11-29" },
  { id: 9, userId: 8, title: "Order Cancelled", message: "Your order GN-ORD-1008 has been cancelled.", type: "Order", read: false, date: "2026-11-29" },
  { id: 10, userId: 1, title: "Special Gardening Offer", message: "Explore our garden maintenance services.", type: "Promotion", read: false, date: "2026-11-30" },
];

// ------------------------------------------------------------
// 11. STORAGE UTILITIES
// ------------------------------------------------------------

export function readSaved(key, fallback) {
  try {
    if (typeof window === "undefined") {
      return fallback;
    }

    const saved = window.localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key}:`, error);
    return fallback;
  }
}

export function writeSaved(key, value) {
  try {
    if (typeof window === "undefined") {
      return false;
    }

    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Unable to save ${key}:`, error);
    return false;
  }
}

export function createId(items = []) {
  if (!Array.isArray(items) || items.length === 0) {
    return 1;
  }

  return Math.max(...items.map((item) => Number(item.id) || 0)) + 1;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function calculateInventoryValue(products = []) {
  return products.reduce(
    (total, product) =>
      total + (Number(product.price) || 0) * (Number(product.stock) || 0),
    0
  );
}

export function getLowStockProducts(products = [], threshold = 5) {
  return products.filter(
    (product) =>
      Number(product.stock) > 0 &&
      Number(product.stock) <= threshold
  );
}

export function getUnreadNotifications(notifications = [], userId) {
  return notifications.filter(
    (notification) =>
      notification.userId === userId && !notification.read
  );
}

export function calculateRevenue(orders = []) {
  return orders
    .filter((order) => order.paymentStatus === "Paid")
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);
}

// ------------------------------------------------------------
// 12. PRODUCT CATEGORY COUNT HELPERS
// ------------------------------------------------------------

export function getProductCategoryCounts(products = starterProducts) {
  return categories.map((category) => ({
    category,
    count: products.filter(
      (product) => product.category === category
    ).length,
  }));
}

export function validateProductCategories(products = starterProducts) {
  const counts = getProductCategoryCounts(products);

  return {
    valid: counts.every((item) => item.count >= 10),
    totalProducts: products.length,
    categories: counts,
  };
}
