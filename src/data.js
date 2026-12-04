/*
 * GreenNest - Complete Nursery & Gardening Product Catalogue
 * 8 categories × 15 products = 120 products
 *
 * Product data is demo data stored in the frontend.
 * Connect a backend database before using this in production.
 */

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

// Category images. These are now used only as a fallback image
// (product.fallbackImage) if a product-specific photo cannot be loaded.
const categoryImages = {
  "Indoor Plants":
    "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=900",
  "Outdoor Plants":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900",
  "Flowering Plants":
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900",
  "Succulents & Cacti":
    "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=900",
  Seeds:
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=900",
  "Pots & Planters":
    "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900",
  "Gardening Tools":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900",
  "Fertilizers & Soil":
    "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=900",
};

/*
 * Product photos
 *
 * Every product has its own photo, found by keyword (Flickr tags) through
 * the free LoremFlickr service. The "?lock=<id>" part makes the same photo
 * appear every time for the same product.
 *
 * To change a photo, edit that product's keywords below. For a completely
 * custom picture, put your own image URL in the product's "image" field.
 * Keep the keywords short, lowercase, comma-separated, without spaces.
 */
const IMAGE_WIDTH = 640;
const IMAGE_HEIGHT = 480;

const productImageKeywords = {
  // Indoor Plants
  "Monstera Deliciosa": "monstera",
  "Snake Plant": "sansevieria,snakeplant",
  "Peace Lily": "spathiphyllum,peacelily",
  "Areca Palm": "arecapalm",
  "ZZ Plant": "zamioculcas,zzplant",
  "Rubber Plant": "ficuselastica,rubberplant",
  "Golden Pothos": "pothos,epipremnum",
  "Spider Plant": "chlorophytum,spiderplant",
  "Boston Fern": "bostonfern,nephrolepis",
  "Dracaena Marginata": "dracaena",
  "Chinese Evergreen": "aglaonema",
  "Philodendron Brasil": "philodendron",
  "Calathea Orbifolia": "calathea",
  "Fiddle Leaf Fig": "fiddleleaffig,ficuslyrata",
  "Jade Plant": "crassula,jadeplant",

  // Outdoor Plants
  "Areca Palm Outdoor": "arecapalm,palmtree",
  "Hibiscus Plant": "hibiscus",
  "Croton Plant": "croton,codiaeum",
  "Bougainvillea": "bougainvillea",
  "Ixora Plant": "ixora",
  "Money Plant Outdoor": "pothos,moneyplant",
  "Bamboo Plant": "bamboo",
  "Jasmine Plant": "jasminum,jasmineflower",
  "Lemon Plant": "lemontree",
  "Guava Plant": "guava,guavatree",
  "Curry Leaf Plant": "curryleaf,curryleaves",
  "Tulsi Plant": "tulsi,holybasil",
  "Aloe Vera Outdoor": "aloevera",
  "Tecoma Plant": "tecoma",
  "Bottle Brush Plant": "bottlebrush,callistemon",

  // Flowering Plants
  "Rose Plant": "rosebush,roses",
  "Peace Lily": "spathiphyllum,peacelily",
  "Marigold Plant": "marigold,tagetes",
  "Petunia Plant": "petunia",
  "Geranium Plant": "geranium,pelargonium",
  "Chrysanthemum": "chrysanthemum",
  "Dahlia Plant": "dahlia",
  "Anthurium": "anthurium",
  "Kalanchoe Flowering": "kalanchoe",
  "Periwinkle Plant": "catharanthus,vinca",
  "Ixora Dwarf": "ixora",
  "Plumeria Plant": "plumeria,frangipani",
  "Begonia Plant": "begonia",
  "Adenium Desert Rose": "adenium,desertrose",
  "Balsam Plant": "impatiens",

  // Succulents & Cacti
  "Aloe Vera": "aloevera",
  "Echeveria": "echeveria",
  "Jade Succulent": "crassula,jadeplant",
  "Haworthia Zebra": "haworthia",
  "String of Pearls": "stringofpearls,senecio",
  "Opuntia Cactus": "opuntia,pricklypear",
  "Moon Cactus": "mooncactus,gymnocalycium",
  "Mammillaria Cactus": "mammillaria",
  "Sedum Morganianum": "sedum,burrostail",
  "Gasteria": "gasteria",
  "Agave Plant": "agave",
  "Lithops Living Stones": "lithops,livingstones",
  "String of Hearts": "ceropegia,stringofhearts",
  "Graptopetalum": "graptopetalum,ghostplant",
  "Barrel Cactus": "barrelcactus,echinocactus",

  // Seeds
  "Tomato Seeds": "tomato",
  "Chilli Seeds": "chilli,chillipepper",
  "Coriander Seeds": "coriander,cilantro",
  "Spinach Seeds": "spinach",
  "Fenugreek Seeds": "fenugreek,methi",
  "Carrot Seeds": "carrot",
  "Radish Seeds": "radish",
  "Marigold Seeds": "marigold,tagetes",
  "Sunflower Seeds": "sunflower",
  "Zinnia Seeds": "zinnia",
  "Basil Seeds": "basil",
  "Lettuce Seeds": "lettuce",
  "Cucumber Seeds": "cucumber",
  "Pumpkin Seeds": "pumpkin",
  "Cosmos Seeds": "cosmosflower,cosmosbipinnatus",

  // Pots & Planters
  "Terracotta Pot - Small": "terracottapot,flowerpot",
  "Terracotta Pot - Large": "terracottapot,flowerpot",
  "Ceramic Planter - White": "ceramicplanter,ceramicpot",
  "Ceramic Planter - Blue": "ceramicplanter,bluepot",
  "Hanging Planter": "hangingplanter,hangingbasket",
  "Self-Watering Pot": "selfwateringplanter,flowerpot",
  "Plastic Nursery Pots Set": "nurserypots,plantpots",
  "Fiber Planter": "fiberplanter,planter",
  "Wooden Planter Box": "planterbox,woodenplanter",
  "Metal Plant Stand": "plantstand",
  "Wall-Mounted Planter": "wallplanter,livingwall",
  "Concrete Planter": "concreteplanter",
  "Fabric Grow Bag - 12 inch": "growbag",
  "Fabric Grow Bag - 18 inch": "growbag",
  "Decorative Table Planter": "tableplanter,succulentplanter",

  // Gardening Tools
  "Garden Hand Trowel": "trowel,gardentrowel",
  "Pruning Shears": "pruningshears,secateurs",
  "Garden Hand Fork": "handfork,gardenfork",
  "Watering Can - 1 Litre": "wateringcan",
  "Watering Can - 5 Litre": "wateringcan",
  "Garden Hose Pipe": "gardenhose",
  "Spray Bottle": "spraybottle,plantmister",
  "Garden Rake": "gardenrake,rake",
  "Garden Gloves": "gardengloves,gardeninggloves",
  "Weeder Tool": "weeder,weeding",
  "Garden Shovel": "shovel,gardenshovel",
  "Garden Tool Kit": "gardentools",
  "Plant Support Stakes": "plantstakes,gardenstakes",
  "Twist Plant Ties": "gardentwine,planttie",
  "Leaf Cleaning Brush": "plantcare,houseplants",

  // Fertilizers & Soil
  "Organic Vermicompost": "vermicompost,wormcompost",
  "Potting Mix": "pottingsoil,pottingmix",
  "Cocopeat Block": "cocopeat,coir",
  "Perlite": "perlite",
  "Neem Cake Powder": "neem",
  "Bone Meal Fertilizer": "fertilizer",
  "Organic Manure": "manure,compost",
  "NPK Plant Fertilizer": "fertilizer,fertiliser",
  "Seaweed Extract": "seaweed,kelp",
  "Liquid Plant Food": "plantfood",
  "Cactus Potting Mix": "cactussoil,cactus",
  "Orchid Potting Mix": "orchidbark,orchid",
  "Garden Soil": "gardensoil,soil",
  "Leaf Compost": "leafcompost,compost",
  "Seed Starting Mix": "seedlings",
};

// Used only for a product that has no entry in productImageKeywords.
const categoryImageKeywords = {
  "Indoor Plants": "houseplant",
  "Outdoor Plants": "gardenplant",
  "Flowering Plants": "flowers",
  "Succulents & Cacti": "succulent",
  Seeds: "seeds",
  "Pots & Planters": "flowerpot",
  "Gardening Tools": "gardentools",
  "Fertilizers & Soil": "gardensoil",
};

const buildProductImage = (name, category, id) => {
  const keywords =
    productImageKeywords[name] || categoryImageKeywords[category];

  return `https://loremflickr.com/${IMAGE_WIDTH}/${IMAGE_HEIGHT}/${keywords}?lock=${id}`;
};

/*
 * Product format:
 * name, price, originalPrice, stock, rating, reviewCount,
 * emoji, brand, description, sunlight, watering,
 * difficulty, size, featured
 */

const productDefinitions = {
  "Indoor Plants": [
    ["Monstera Deliciosa", 599, 799, 25, 4.8, 124, "🌿", "GreenNest", "A tropical foliage plant with beautiful split leaves.", "Indirect sunlight", "Once a week", "Easy", "Medium", true],
    ["Snake Plant", 349, 449, 40, 4.7, 98, "🪴", "Urban Leaf", "A hardy indoor plant suitable for beginners.", "Low to bright indirect light", "Every 2–3 weeks", "Easy", "Small", true],
    ["Peace Lily", 449, 599, 28, 4.6, 86, "🌱", "GreenNest", "An elegant indoor plant with glossy leaves and white flowers.", "Low to medium indirect light", "Once a week", "Easy", "Medium", true],
    ["Areca Palm", 799, 999, 18, 4.5, 63, "🌴", "Nature Home", "A decorative palm that adds a tropical feel to interiors.", "Bright indirect light", "Twice a week", "Medium", "Large", false],
    ["ZZ Plant", 499, 649, 32, 4.8, 112, "🌿", "Urban Leaf", "A low-maintenance plant with attractive waxy leaves.", "Low to bright indirect light", "Every 2–3 weeks", "Easy", "Medium", true],
    ["Rubber Plant", 699, 899, 20, 4.6, 72, "🪴", "GreenNest", "A striking foliage plant with broad, glossy leaves.", "Bright indirect light", "Once a week", "Medium", "Medium", false],
    ["Golden Pothos", 199, 299, 55, 4.9, 205, "🍃", "Leaf Life", "A trailing plant ideal for shelves and hanging baskets.", "Low to bright indirect light", "Once a week", "Easy", "Small", true],
    ["Spider Plant", 249, 349, 38, 4.6, 91, "🌱", "Leaf Life", "An easy-growing plant with arching striped leaves.", "Bright indirect light", "Once a week", "Easy", "Small", false],
    ["Boston Fern", 399, 499, 22, 4.4, 58, "🌿", "Nature Home", "A lush fern that looks beautiful in hanging planters.", "Indirect light", "Keep soil lightly moist", "Medium", "Medium", false],
    ["Dracaena Marginata", 549, 699, 19, 4.5, 67, "🌴", "GreenNest", "A tall decorative plant with narrow, arching leaves.", "Indirect sunlight", "Once a week", "Easy", "Large", false],
    ["Chinese Evergreen", 449, 599, 24, 4.6, 77, "🍃", "Urban Leaf", "A colorful foliage plant for indoor spaces.", "Low to medium indirect light", "Once a week", "Easy", "Medium", false],
    ["Philodendron Brasil", 399, 499, 30, 4.7, 84, "🌿", "Leaf Life", "A trailing philodendron with attractive green and yellow leaves.", "Bright indirect light", "Once a week", "Easy", "Small", false],
    ["Calathea Orbifolia", 799, 999, 14, 4.4, 43, "🪴", "Nature Home", "A decorative plant with large patterned leaves.", "Medium indirect light", "Keep soil lightly moist", "Hard", "Medium", false],
    ["Fiddle Leaf Fig", 1299, 1599, 12, 4.5, 51, "🌳", "GreenNest", "A statement indoor tree with large violin-shaped leaves.", "Bright indirect light", "Once a week", "Hard", "Large", false],
    ["Jade Plant", 299, 399, 35, 4.8, 109, "🌱", "Urban Leaf", "A compact succulent-like houseplant with fleshy leaves.", "Bright light", "When soil dries", "Easy", "Small", false],
  ],

  "Outdoor Plants": [
    ["Areca Palm Outdoor", 699, 899, 20, 4.5, 54, "🌴", "GreenNest", "A tropical palm suitable for outdoor garden spaces.", "Partial sunlight", "Twice a week", "Easy", "Large", true],
    ["Hibiscus Plant", 249, 349, 40, 4.7, 103, "🌺", "Garden World", "A flowering shrub that brightens outdoor gardens.", "Full sunlight", "Daily in summer", "Easy", "Medium", true],
    ["Croton Plant", 299, 399, 32, 4.5, 76, "🍂", "Garden World", "A colorful foliage plant for balconies and gardens.", "Bright sunlight", "Twice a week", "Medium", "Medium", false],
    ["Bougainvillea", 349, 449, 28, 4.8, 119, "🌸", "GreenNest", "A vibrant climbing shrub with colorful bracts.", "Full sunlight", "When soil dries", "Easy", "Medium", true],
    ["Ixora Plant", 249, 329, 35, 4.4, 48, "🌺", "Nature Home", "A compact shrub with clusters of bright flowers.", "Full to partial sunlight", "Regular watering", "Medium", "Medium", false],
    ["Money Plant Outdoor", 199, 299, 45, 4.6, 89, "🍃", "Leaf Life", "A versatile climber for outdoor walls and trellises.", "Partial sunlight", "Twice a week", "Easy", "Small", false],
    ["Bamboo Plant", 499, 649, 24, 4.5, 61, "🎋", "GreenNest", "A decorative bamboo plant for outdoor landscaping.", "Partial sunlight", "Keep soil moist", "Medium", "Large", false],
    ["Jasmine Plant", 299, 399, 36, 4.8, 132, "🌼", "Garden World", "A fragrant flowering plant for home gardens.", "Full sunlight", "Regular watering", "Medium", "Medium", true],
    ["Lemon Plant", 599, 799, 16, 4.6, 73, "🍋", "Nature Home", "A young citrus plant suitable for sunny gardens.", "Full sunlight", "Regular watering", "Medium", "Large", false],
    ["Guava Plant", 499, 649, 18, 4.5, 66, "🌳", "GreenNest", "A fruit-bearing plant for home gardens.", "Full sunlight", "Regular watering", "Medium", "Large", false],
    ["Curry Leaf Plant", 199, 279, 42, 4.8, 147, "🌿", "Garden World", "A useful aromatic plant for kitchen gardens.", "Full sunlight", "Regular watering", "Easy", "Medium", true],
    ["Tulsi Plant", 99, 149, 60, 4.9, 231, "🌱", "GreenNest", "A traditional aromatic herb for balconies and gardens.", "Full sunlight", "Daily in summer", "Easy", "Small", true],
    ["Aloe Vera Outdoor", 179, 249, 48, 4.7, 115, "🌵", "Urban Leaf", "A hardy plant suitable for sunny outdoor spaces.", "Full sunlight", "When soil dries", "Easy", "Small", false],
    ["Tecoma Plant", 399, 499, 21, 4.4, 39, "🌼", "Nature Home", "A flowering shrub for landscape borders and gardens.", "Full sunlight", "Twice a week", "Easy", "Medium", false],
    ["Bottle Brush Plant", 549, 699, 15, 4.5, 42, "🌳", "Garden World", "An ornamental shrub with distinctive brush-like flowers.", "Full sunlight", "Regular watering", "Medium", "Large", false],
  ],

  "Flowering Plants": [
    ["Rose Plant", 299, 399, 35, 4.8, 142, "🌹", "Garden World", "A classic flowering plant available in attractive colors.", "Full sunlight", "Daily in warm weather", "Medium", "Medium", true],
    ["Peace Lily", 449, 599, 28, 4.6, 86, "🌼", "GreenNest", "An elegant flowering houseplant with white blooms.", "Indirect sunlight", "Once a week", "Easy", "Medium", true],
    ["Marigold Plant", 99, 149, 60, 4.7, 122, "🌼", "Garden World", "A cheerful flowering plant for pots and garden beds.", "Full sunlight", "Regular watering", "Easy", "Small", false],
    ["Petunia Plant", 149, 199, 42, 4.6, 84, "🌸", "Nature Home", "A colorful flowering plant for balconies and containers.", "Full sunlight", "Regular watering", "Easy", "Small", true],
    ["Geranium Plant", 249, 329, 26, 4.5, 59, "🌺", "GreenNest", "A popular flowering plant with long-lasting blooms.", "Full to partial sunlight", "When topsoil dries", "Medium", "Medium", false],
    ["Chrysanthemum", 199, 279, 32, 4.7, 91, "🌼", "Garden World", "A flowering plant with dense decorative blooms.", "Full sunlight", "Regular watering", "Medium", "Medium", false],
    ["Dahlia Plant", 249, 349, 24, 4.6, 73, "🌺", "Nature Home", "A showy flowering plant with colorful layered petals.", "Full sunlight", "Regular watering", "Medium", "Medium", false],
    ["Anthurium", 699, 899, 15, 4.6, 47, "🌺", "GreenNest", "A tropical flowering plant with glossy leaves and bright spathes.", "Bright indirect light", "Once a week", "Medium", "Medium", true],
    ["Kalanchoe Flowering", 199, 279, 30, 4.5, 63, "🌸", "Urban Leaf", "A compact flowering succulent for bright spaces.", "Bright light", "When soil dries", "Easy", "Small", false],
    ["Periwinkle Plant", 99, 149, 55, 4.7, 105, "🌸", "Garden World", "A hardy flowering plant for garden borders.", "Full sunlight", "Regular watering", "Easy", "Small", false],
    ["Ixora Dwarf", 249, 329, 29, 4.4, 44, "🌺", "Nature Home", "A compact flowering shrub for pots and garden edges.", "Full sunlight", "Regular watering", "Medium", "Medium", false],
    ["Plumeria Plant", 399, 499, 18, 4.7, 82, "🌼", "GreenNest", "A tropical plant known for fragrant flowers.", "Full sunlight", "When soil dries", "Medium", "Medium", false],
    ["Begonia Plant", 249, 349, 25, 4.5, 58, "🌸", "Urban Leaf", "A decorative flowering plant for bright shaded areas.", "Indirect sunlight", "Keep soil lightly moist", "Medium", "Small", false],
    ["Adenium Desert Rose", 499, 649, 16, 4.8, 96, "🌺", "Nature Home", "A striking flowering plant with a sculptural trunk.", "Full sunlight", "When soil dries", "Medium", "Medium", true],
    ["Balsam Plant", 99, 149, 50, 4.4, 38, "🌷", "Garden World", "An easy-growing annual flowering plant.", "Partial sunlight", "Regular watering", "Easy", "Small", false],
  ],

  "Succulents & Cacti": [
    ["Aloe Vera", 179, 249, 48, 4.7, 115, "🌵", "Urban Leaf", "A hardy succulent with thick water-storing leaves.", "Bright sunlight", "When soil dries", "Easy", "Small", true],
    ["Echeveria", 199, 279, 40, 4.8, 107, "🌵", "GreenNest", "A rosette-shaped succulent for decorative arrangements.", "Bright sunlight", "When soil dries", "Easy", "Small", true],
    ["Jade Succulent", 249, 329, 35, 4.8, 109, "🪴", "Urban Leaf", "A compact succulent with fleshy oval leaves.", "Bright sunlight", "When soil dries", "Easy", "Small", false],
    ["Haworthia Zebra", 249, 349, 32, 4.7, 88, "🌵", "Nature Home", "A small succulent with distinctive white striped leaves.", "Bright indirect light", "When soil dries", "Easy", "Small", false],
    ["String of Pearls", 399, 499, 20, 4.5, 62, "🌿", "GreenNest", "A trailing succulent with bead-like leaves.", "Bright indirect light", "When soil dries", "Medium", "Small", false],
    ["Opuntia Cactus", 299, 399, 24, 4.5, 57, "🌵", "Desert Life", "A distinctive cactus suitable for sunny windowsills.", "Full sunlight", "When soil dries", "Easy", "Small", false],
    ["Moon Cactus", 249, 329, 28, 4.6, 74, "🌵", "Desert Life", "A colorful grafted cactus for decorative pots.", "Bright indirect light", "When soil dries", "Easy", "Small", true],
    ["Mammillaria Cactus", 199, 279, 30, 4.4, 43, "🌵", "Desert Life", "A compact cactus with a rounded growth habit.", "Full sunlight", "When soil dries", "Easy", "Small", false],
    ["Sedum Morganianum", 349, 449, 18, 4.6, 51, "🌿", "GreenNest", "A trailing succulent with plump decorative leaves.", "Bright indirect light", "When soil dries", "Medium", "Small", false],
    ["Gasteria", 249, 329, 25, 4.5, 46, "🌱", "Nature Home", "A slow-growing succulent with thick patterned leaves.", "Indirect sunlight", "When soil dries", "Easy", "Small", false],
    ["Agave Plant", 499, 649, 15, 4.7, 68, "🌵", "Desert Life", "A sculptural succulent for outdoor containers.", "Full sunlight", "When soil dries", "Easy", "Medium", false],
    ["Lithops Living Stones", 349, 449, 16, 4.4, 39, "🪨", "Desert Life", "A fascinating small succulent resembling colorful stones.", "Bright sunlight", "Very occasional watering", "Hard", "Small", false],
    ["String of Hearts", 399, 499, 19, 4.7, 71, "💚", "GreenNest", "A trailing plant with delicate heart-shaped leaves.", "Bright indirect light", "When soil dries", "Medium", "Small", false],
    ["Graptopetalum", 249, 329, 27, 4.5, 48, "🌵", "Urban Leaf", "A rosette-forming succulent with pastel foliage.", "Bright sunlight", "When soil dries", "Easy", "Small", false],
    ["Barrel Cactus", 399, 499, 17, 4.6, 53, "🌵", "Desert Life", "A round ornamental cactus for sunny spaces.", "Full sunlight", "When soil dries", "Easy", "Medium", false],
  ],

  Seeds: [
    ["Tomato Seeds", 49, 69, 100, 4.7, 132, "🍅", "Seed World", "Seeds for growing tomatoes in pots and garden beds.", "Full sunlight", "Keep soil moist", "Easy", "20 seeds", true],
    ["Chilli Seeds", 39, 59, 110, 4.6, 105, "🌶️", "Seed World", "Seeds for growing chillies in a home kitchen garden.", "Full sunlight", "Regular watering", "Easy", "30 seeds", true],
    ["Coriander Seeds", 29, 49, 120, 4.8, 174, "🌿", "Farm Fresh", "Seeds for fresh coriander leaves at home.", "Partial sunlight", "Keep soil moist", "Easy", "50 seeds", false],
    ["Spinach Seeds", 35, 55, 95, 4.7, 98, "🥬", "Farm Fresh", "Fast-growing seeds for leafy greens.", "Partial sunlight", "Regular watering", "Easy", "30 seeds", false],
    ["Fenugreek Seeds", 29, 45, 105, 4.6, 89, "🌱", "Farm Fresh", "Seeds for growing fresh methi leaves.", "Partial sunlight", "Regular watering", "Easy", "40 seeds", false],
    ["Carrot Seeds", 39, 59, 90, 4.5, 72, "🥕", "Seed World", "Seeds for growing carrots in suitable garden soil.", "Full sunlight", "Keep soil moist", "Medium", "30 seeds", false],
    ["Radish Seeds", 35, 55, 92, 4.6, 78, "🌱", "Seed World", "Quick-growing radish seeds for home gardens.", "Full sunlight", "Regular watering", "Easy", "30 seeds", false],
    ["Marigold Seeds", 49, 69, 100, 4.7, 114, "🌼", "Flower Farm", "Seeds for bright marigold flowers.", "Full sunlight", "Regular watering", "Easy", "25 seeds", true],
    ["Sunflower Seeds", 59, 79, 85, 4.8, 126, "🌻", "Flower Farm", "Seeds for growing cheerful sunflowers.", "Full sunlight", "Regular watering", "Easy", "15 seeds", true],
    ["Zinnia Seeds", 49, 69, 88, 4.6, 82, "🌸", "Flower Farm", "Colorful annual flower seeds for garden beds.", "Full sunlight", "Regular watering", "Easy", "30 seeds", false],
    ["Basil Seeds", 39, 59, 95, 4.7, 91, "🌿", "Farm Fresh", "Seeds for growing aromatic basil.", "Full sunlight", "Keep soil moist", "Easy", "25 seeds", false],
    ["Lettuce Seeds", 45, 65, 80, 4.5, 64, "🥬", "Seed World", "Seeds for fresh salad greens in containers.", "Partial sunlight", "Regular watering", "Medium", "30 seeds", false],
    ["Cucumber Seeds", 49, 69, 90, 4.6, 77, "🥒", "Seed World", "Seeds for growing cucumbers in sunny gardens.", "Full sunlight", "Regular watering", "Easy", "15 seeds", false],
    ["Pumpkin Seeds", 49, 69, 75, 4.5, 59, "🎃", "Farm Fresh", "Seeds for growing pumpkins in open garden spaces.", "Full sunlight", "Regular watering", "Medium", "10 seeds", false],
    ["Cosmos Seeds", 49, 69, 85, 4.7, 93, "🌸", "Flower Farm", "Easy-growing flower seeds for colorful garden borders.", "Full sunlight", "Moderate watering", "Easy", "30 seeds", false],
  ],

  "Pots & Planters": [
    ["Terracotta Pot - Small", 79, 99, 80, 4.7, 125, "🏺", "Clay Craft", "Breathable clay pot for small plants and herbs.", "Indoor & Outdoor", "Not applicable", "Easy", "4 inch", true],
    ["Terracotta Pot - Large", 249, 299, 45, 4.7, 87, "🏺", "Clay Craft", "Large clay pot for mature plants.", "Indoor & Outdoor", "Not applicable", "Easy", "10 inch", false],
    ["Ceramic Planter - White", 399, 499, 35, 4.6, 73, "🪴", "Home Garden", "Minimal white ceramic planter for indoor decor.", "Indoor", "Not applicable", "Easy", "6 inch", true],
    ["Ceramic Planter - Blue", 449, 549, 28, 4.5, 61, "🪴", "Home Garden", "Decorative ceramic planter for home and office.", "Indoor", "Not applicable", "Easy", "6 inch", false],
    ["Hanging Planter", 299, 399, 40, 4.7, 92, "🪴", "Home Garden", "Hanging planter for trailing plants and balconies.", "Indoor & Outdoor", "Not applicable", "Easy", "8 inch", true],
    ["Self-Watering Pot", 499, 649, 25, 4.6, 78, "💧", "Grow Smart", "Planter with a water reservoir for convenient plant care.", "Indoor", "Not applicable", "Easy", "Medium", false],
    ["Plastic Nursery Pots Set", 149, 199, 100, 4.5, 114, "🪴", "Grow Smart", "Reusable lightweight nursery pots for seedlings.", "Indoor & Outdoor", "Not applicable", "Easy", "Set of 10", false],
    ["Fiber Planter", 349, 449, 32, 4.4, 53, "🪴", "Home Garden", "Lightweight planter for balconies and patios.", "Indoor & Outdoor", "Not applicable", "Easy", "Medium", false],
    ["Wooden Planter Box", 799, 999, 15, 4.6, 46, "🪵", "Garden World", "Wooden planter box for herbs and decorative plants.", "Outdoor", "Not applicable", "Medium", "Large", false],
    ["Metal Plant Stand", 699, 899, 20, 4.5, 57, "🪑", "Home Garden", "Decorative stand to display indoor plants.", "Indoor", "Not applicable", "Easy", "Medium", true],
    ["Wall-Mounted Planter", 399, 499, 24, 4.4, 42, "🪴", "Grow Smart", "Space-saving planter for vertical gardens.", "Indoor & Outdoor", "Not applicable", "Medium", "Medium", false],
    ["Concrete Planter", 499, 649, 18, 4.6, 49, "🏺", "Clay Craft", "Modern concrete planter for decorative plants.", "Indoor & Outdoor", "Not applicable", "Easy", "Medium", false],
    ["Fabric Grow Bag - 12 inch", 99, 149, 100, 4.7, 143, "🛍️", "Grow Smart", "Breathable grow bag for vegetables and flowers.", "Outdoor", "Not applicable", "Easy", "12 inch", true],
    ["Fabric Grow Bag - 18 inch", 149, 199, 85, 4.7, 116, "🛍️", "Grow Smart", "Large fabric grow bag for vegetables and fruit plants.", "Outdoor", "Not applicable", "Easy", "18 inch", false],
    ["Decorative Table Planter", 249, 349, 38, 4.5, 68, "🪴", "Home Garden", "Compact decorative planter for desks and shelves.", "Indoor", "Not applicable", "Easy", "Small", false],
  ],

  "Gardening Tools": [
    ["Garden Hand Trowel", 149, 199, 50, 4.6, 88, "🛠️", "GardenPro", "Hand tool for digging, planting and transferring soil.", "Outdoor", "Not applicable", "Easy", "Standard", true],
    ["Pruning Shears", 299, 399, 35, 4.7, 105, "✂️", "GardenPro", "Shears for trimming stems and small branches.", "Outdoor", "Not applicable", "Easy", "Standard", true],
    ["Garden Hand Fork", 129, 179, 45, 4.5, 62, "🛠️", "GardenPro", "Useful for loosening soil and removing weeds.", "Outdoor", "Not applicable", "Easy", "Standard", false],
    ["Watering Can - 1 Litre", 149, 199, 60, 4.6, 94, "🚿", "Grow Smart", "Small watering can for indoor plants.", "Indoor", "Not applicable", "Easy", "1 litre", true],
    ["Watering Can - 5 Litre", 399, 499, 30, 4.6, 71, "🚿", "Grow Smart", "Large watering can for garden beds and pots.", "Outdoor", "Not applicable", "Easy", "5 litre", false],
    ["Garden Hose Pipe", 699, 899, 20, 4.4, 47, "💧", "GardenPro", "Flexible hose for watering outdoor gardens.", "Outdoor", "Not applicable", "Easy", "15 metres", false],
    ["Spray Bottle", 99, 149, 80, 4.5, 109, "💦", "Grow Smart", "Hand sprayer for misting plants and applying diluted solutions.", "Indoor & Outdoor", "Not applicable", "Easy", "500 ml", true],
    ["Garden Rake", 349, 449, 22, 4.5, 52, "🛠️", "GardenPro", "Tool for collecting leaves and leveling soil.", "Outdoor", "Not applicable", "Medium", "Standard", false],
    ["Garden Gloves", 149, 199, 75, 4.6, 96, "🧤", "GardenPro", "Protective gloves for regular gardening activities.", "Outdoor", "Not applicable", "Easy", "Medium", false],
    ["Weeder Tool", 179, 249, 40, 4.5, 65, "🛠️", "GardenPro", "Hand tool for removing weeds and roots.", "Outdoor", "Not applicable", "Easy", "Standard", false],
    ["Garden Shovel", 499, 649, 18, 4.6, 57, "⛏️", "GardenPro", "Shovel for digging and moving soil.", "Outdoor", "Not applicable", "Medium", "Standard", false],
    ["Garden Tool Kit", 799, 999, 25, 4.8, 121, "🧰", "GardenPro", "Multi-piece kit for everyday home gardening.", "Outdoor", "Not applicable", "Easy", "5 pieces", true],
    ["Plant Support Stakes", 99, 149, 90, 4.4, 49, "🪵", "Grow Smart", "Stakes to support young plants and climbing stems.", "Indoor & Outdoor", "Not applicable", "Easy", "Set of 10", false],
    ["Twist Plant Ties", 79, 119, 100, 4.5, 73, "🪢", "Grow Smart", "Reusable ties for supporting plants and vines.", "Indoor & Outdoor", "Not applicable", "Easy", "Set of 20", false],
    ["Leaf Cleaning Brush", 129, 179, 45, 4.4, 42, "🧹", "Home Garden", "Soft brush for cleaning dust from plant leaves.", "Indoor", "Not applicable", "Easy", "Small", false],
  ],

  "Fertilizers & Soil": [
    ["Organic Vermicompost", 149, 199, 70, 4.8, 156, "🌱", "Earth Care", "Organic compost made from processed earthworm castings.", "Indoor & Outdoor", "Not applicable", "Easy", "1 kg", true],
    ["Potting Mix", 129, 179, 80, 4.7, 139, "🪴", "Earth Care", "General-purpose growing mix for container plants.", "Indoor & Outdoor", "Not applicable", "Easy", "2 kg", true],
    ["Cocopeat Block", 99, 149, 90, 4.6, 112, "🥥", "Earth Care", "Compressed cocopeat for improving moisture retention.", "Indoor & Outdoor", "Not applicable", "Easy", "650 g", false],
    ["Perlite", 149, 199, 55, 4.6, 79, "⚪", "Grow Smart", "Lightweight growing medium that improves aeration.", "Indoor & Outdoor", "Not applicable", "Easy", "1 litre", false],
    ["Neem Cake Powder", 119, 169, 60, 4.7, 97, "🌿", "Earth Care", "Organic soil amendment made from neem seed cake.", "Outdoor", "Not applicable", "Medium", "1 kg", true],
    ["Bone Meal Fertilizer", 179, 229, 40, 4.5, 58, "🌱", "Plant Nutrition", "Phosphorus-rich soil amendment for suitable plants.", "Outdoor", "Not applicable", "Medium", "1 kg", false],
    ["Organic Manure", 99, 149, 85, 4.7, 121, "🌱", "Earth Care", "Organic manure for improving garden soil.", "Outdoor", "Not applicable", "Easy", "2 kg", false],
    ["NPK Plant Fertilizer", 199, 249, 45, 4.5, 68, "🧪", "Plant Nutrition", "Balanced NPK fertilizer. Follow the product label for application.", "Outdoor", "Not applicable", "Medium", "500 g", false],
    ["Seaweed Extract", 249, 329, 35, 4.6, 73, "🌊", "Plant Nutrition", "Seaweed-based plant supplement for use as directed.", "Indoor & Outdoor", "Not applicable", "Medium", "250 ml", false],
    ["Liquid Plant Food", 179, 229, 50, 4.5, 82, "💧", "Plant Nutrition", "Liquid plant nutrient for suitable houseplants.", "Indoor", "Not applicable", "Easy", "250 ml", true],
    ["Cactus Potting Mix", 149, 199, 50, 4.7, 91, "🌵", "Desert Life", "Fast-draining mix designed for cacti and succulents.", "Indoor & Outdoor", "Not applicable", "Easy", "1 kg", false],
    ["Orchid Potting Mix", 199, 259, 35, 4.6, 64, "🌸", "Plant Nutrition", "Chunky growing medium for suitable orchid varieties.", "Indoor", "Not applicable", "Medium", "1 kg", false],
    ["Garden Soil", 99, 149, 100, 4.5, 107, "🌍", "Earth Care", "General garden soil for outdoor planting and soil preparation.", "Outdoor", "Not applicable", "Easy", "5 kg", true],
    ["Leaf Compost", 129, 179, 65, 4.7, 86, "🍂", "Earth Care", "Composted leaves for improving garden soil structure.", "Outdoor", "Not applicable", "Easy", "2 kg", false],
    ["Seed Starting Mix", 149, 199, 45, 4.6, 72, "🌱", "Grow Smart", "Fine-textured growing medium for seed germination.", "Indoor & Outdoor", "Not applicable", "Easy", "1 kg", false],
  ],
};

// Assign a type for the existing Indoor / Outdoor filter.
const categoryTypes = {
  "Indoor Plants": "indoor",
  "Outdoor Plants": "outdoor",
  "Flowering Plants": "outdoor",
  "Succulents & Cacti": "both",
  Seeds: "both",
  "Pots & Planters": "both",
  "Gardening Tools": "both",
  "Fertilizers & Soil": "both",
};

// Convert the compact definitions into complete product objects.
export const starterProducts = categories.flatMap((category) => {
  return productDefinitions[category].map((item, index) => {
    const [
      name,
      price,
      originalPrice,
      stock,
      rating,
      reviewCount,
      emoji,
      brand,
      description,
      sunlight,
      watering,
      difficulty,
      size,
      featured,
    ] = item;

    const id = categories.indexOf(category) * 15 + index + 1;

    return {
      id,
      sku: `GN-${String(id).padStart(4, "0")}`,
      name,
      category,
      type: categoryTypes[category],
      price,
      originalPrice,
      stock,
      rating,
      reviewCount,
      emoji,
      brand,
      vendorId: 1,
      description,
      care: `${sunlight}. Watering: ${watering}.`,
      sunlight,
      watering,
      difficulty,
      size,
      availability: stock > 0 ? "In Stock" : "Out of Stock",
      featured,
      image: buildProductImage(name, category, id),
      fallbackImage: categoryImages[category],
    };
  });
});

// ---------------------------------------------------------------------
// GARDENING SERVICES
// ---------------------------------------------------------------------

export const starterServices = [
  {
    id: 1,
    name: "Plant Installation",
    category: "Planting",
    description: "Professional planting and arrangement of plants at your home.",
    price: 499,
    duration: "1–2 hours",
    providerId: 6,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Garden Maintenance",
    category: "Maintenance",
    description: "Routine garden cleaning, pruning, and plant maintenance.",
    price: 799,
    duration: "2 hours",
    providerId: 7,
    rating: 4.7,
  },
  {
    id: 3,
    name: "Lawn Care",
    category: "Lawn Care",
    description: "Lawn trimming, cleaning, and basic lawn maintenance.",
    price: 999,
    duration: "2–3 hours",
    providerId: 9,
    rating: 4.6,
  },
  {
    id: 4,
    name: "Balcony Garden Setup",
    category: "Garden Setup",
    description: "Create a compact balcony garden with suitable plants and planters.",
    price: 1499,
    duration: "3–4 hours",
    providerId: 6,
    rating: 4.9,
  },
  {
    id: 5,
    name: "Plant Repotting",
    category: "Plant Care",
    description: "Repot plants using suitable containers and growing medium.",
    price: 299,
    duration: "30–60 minutes",
    providerId: 7,
    rating: 4.7,
  },
  {
    id: 6,
    name: "Terrace Garden Setup",
    category: "Garden Setup",
    description: "Plan and set up a terrace garden for your available space.",
    price: 2499,
    duration: "Half day",
    providerId: 9,
    rating: 4.8,
  },
  {
    id: 7,
    name: "Pruning and Trimming",
    category: "Maintenance",
    description: "Pruning of suitable plants and removal of dry branches.",
    price: 399,
    duration: "1 hour",
    providerId: 6,
    rating: 4.6,
  },
  {
    id: 8,
    name: "Kitchen Garden Setup",
    category: "Garden Setup",
    description: "Setup assistance for growing herbs and vegetables at home.",
    price: 1199,
    duration: "2–3 hours",
    providerId: 7,
    rating: 4.8,
  },
  {
    id: 9,
    name: "Plant Health Consultation",
    category: "Consultation",
    description: "Basic assessment of plant health and care recommendations.",
    price: 249,
    duration: "30 minutes",
    providerId: 9,
    rating: 4.7,
  },
  {
    id: 10,
    name: "Seasonal Garden Cleanup",
    category: "Maintenance",
    description: "Seasonal cleaning, removal of dry leaves, and garden preparation.",
    price: 899,
    duration: "2–3 hours",
    providerId: 6,
    rating: 4.6,
  },
];

// ---------------------------------------------------------------------
// PROVIDERS
// ---------------------------------------------------------------------

export const starterProviders = [
  {
    id: 1,
    name: "GreenNest Nursery",
    type: "Nursery",
    email: "greennest@example.com",
    phone: "9000000001",
    location: "Hyderabad",
    verified: true,
    status: "Verified",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Urban Leaf Nursery",
    type: "Nursery",
    email: "urbanleaf@example.com",
    phone: "9000000002",
    location: "Hyderabad",
    verified: true,
    status: "Verified",
    rating: 4.7,
  },
  {
    id: 3,
    name: "Garden World",
    type: "Nursery",
    email: "gardenworld@example.com",
    phone: "9000000003",
    location: "Secunderabad",
    verified: true,
    status: "Verified",
    rating: 4.6,
  },
  {
    id: 4,
    name: "Nature Home Plants",
    type: "Nursery",
    email: "naturehome@example.com",
    phone: "9000000004",
    location: "Miyapur",
    verified: true,
    status: "Verified",
    rating: 4.5,
  },
  {
    id: 5,
    name: "Desert Life Succulents",
    type: "Nursery",
    email: "desertlife@example.com",
    phone: "9000000005",
    location: "Kukatpally",
    verified: true,
    status: "Verified",
    rating: 4.7,
  },
  {
    id: 6,
    name: "GardenPro Services",
    type: "Gardener",
    email: "gardenpro@example.com",
    phone: "9000000006",
    location: "Hyderabad",
    verified: true,
    status: "Verified",
    rating: 4.9,
  },
  {
    id: 7,
    name: "Rahul Kumar",
    type: "Gardener",
    email: "rahul.gardener@example.com",
    phone: "9000000007",
    location: "Madhapur",
    verified: true,
    status: "Verified",
    rating: 4.7,
  },
  {
    id: 8,
    name: "Earth Care Organics",
    type: "Nursery",
    email: "earthcare@example.com",
    phone: "9000000008",
    location: "Gachibowli",
    verified: true,
    status: "Verified",
    rating: 4.6,
  },
  {
    id: 9,
    name: "Green Thumb Services",
    type: "Gardener",
    email: "greenthumb@example.com",
    phone: "9000000009",
    location: "Kondapur",
    verified: true,
    status: "Verified",
    rating: 4.8,
  },
  {
    id: 10,
    name: "Plant Care Experts",
    type: "Gardener",
    email: "plantcare@example.com",
    phone: "9000000010",
    location: "Begumpet",
    verified: false,
    status: "Pending",
    rating: 0,
  },
];

// ---------------------------------------------------------------------
// SAMPLE USERS
// ---------------------------------------------------------------------

export const starterUsers = [
  {
    id: 1,
    name: "Ananya Sharma",
    email: "ananya@example.com",
    phone: "9876500001",
    role: "Customer",
    status: "Active",
  },
  {
    id: 2,
    name: "Arjun Reddy",
    email: "arjun@example.com",
    phone: "9876500002",
    role: "Customer",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Kumar",
    email: "priya@example.com",
    phone: "9876500003",
    role: "Customer",
    status: "Active",
  },
  {
    id: 4,
    name: "Rahul Verma",
    email: "rahul@example.com",
    phone: "9876500004",
    role: "Customer",
    status: "Active",
  },
  {
    id: 5,
    name: "Sneha Rao",
    email: "sneha@example.com",
    phone: "9876500005",
    role: "Customer",
    status: "Active",
  },
];

// ---------------------------------------------------------------------
// SAMPLE ORDERS
// ---------------------------------------------------------------------

export const starterOrders = [
  {
    id: 1,
    orderNumber: "GN-ORD-1001",
    customerId: 1,
    customerName: "Ananya Sharma",
    items: [{ productId: 1, name: "Monstera Deliciosa", quantity: 1, price: 599 }],
    total: 599,
    status: "Delivered",
    paymentStatus: "Paid",
    orderDate: "2026-10-12",
  },
  {
    id: 2,
    orderNumber: "GN-ORD-1002",
    customerId: 2,
    customerName: "Arjun Reddy",
    items: [{ productId: 31, name: "Rose Plant", quantity: 2, price: 299 }],
    total: 598,
    status: "Processing",
    paymentStatus: "Paid",
    orderDate: "2026-10-18",
  },
  {
    id: 3,
    orderNumber: "GN-ORD-1003",
    customerId: 3,
    customerName: "Priya Kumar",
    items: [{ productId: 76, name: "Terracotta Pot - Small", quantity: 2, price: 79 }],
    total: 158,
    status: "Shipped",
    paymentStatus: "Paid",
    orderDate: "2026-10-22",
  },
  {
    id: 4,
    orderNumber: "GN-ORD-1004",
    customerId: 4,
    customerName: "Rahul Verma",
    items: [{ productId: 91, name: "Garden Hand Trowel", quantity: 1, price: 149 }],
    total: 149,
    status: "Delivered",
    paymentStatus: "Paid",
    orderDate: "2026-10-25",
  },
  {
    id: 5,
    orderNumber: "GN-ORD-1005",
    customerId: 5,
    customerName: "Sneha Rao",
    items: [{ productId: 106, name: "Organic Vermicompost", quantity: 2, price: 149 }],
    total: 298,
    status: "Pending",
    paymentStatus: "Pending",
    orderDate: "2026-10-29",
  },
];

// ---------------------------------------------------------------------
// SAMPLE SERVICE BOOKINGS
// ---------------------------------------------------------------------

export const starterBookings = [
  {
    id: 1,
    bookingNumber: "GN-BKG-1001",
    customerId: 1,
    customerName: "Ananya Sharma",
    serviceId: 1,
    serviceName: "Plant Installation",
    providerId: 6,
    bookingDate: "2026-12-04",
    bookingTime: "10:00 AM",
    amount: 499,
    status: "Confirmed",
  },
  {
    id: 2,
    bookingNumber: "GN-BKG-1002",
    customerId: 2,
    customerName: "Arjun Reddy",
    serviceId: 2,
    serviceName: "Garden Maintenance",
    providerId: 7,
    bookingDate: "2026-12-05",
    bookingTime: "11:00 AM",
    amount: 799,
    status: "Pending",
  },
  {
    id: 3,
    bookingNumber: "GN-BKG-1003",
    customerId: 3,
    customerName: "Priya Kumar",
    serviceId: 5,
    serviceName: "Plant Repotting",
    providerId: 7,
    bookingDate: "2026-12-06",
    bookingTime: "02:00 PM",
    amount: 299,
    status: "Confirmed",
  },
  {
    id: 4,
    bookingNumber: "GN-BKG-1004",
    customerId: 4,
    customerName: "Rahul Verma",
    serviceId: 3,
    serviceName: "Lawn Care",
    providerId: 9,
    bookingDate: "2026-12-07",
    bookingTime: "09:00 AM",
    amount: 999,
    status: "Completed",
  },
];

// ---------------------------------------------------------------------
// SAMPLE PRODUCT REVIEWS
// ---------------------------------------------------------------------

export const starterReviews = [
  {
    id: 1,
    productId: 1,
    customerId: 1,
    customerName: "Ananya Sharma",
    rating: 5,
    comment: "Healthy plant and carefully packed.",
    date: "2026-10-15",
  },
  {
    id: 2,
    productId: 2,
    customerId: 2,
    customerName: "Arjun Reddy",
    rating: 5,
    comment: "Good quality plant. Easy to maintain.",
    date: "2026-10-18",
  },
  {
    id: 3,
    productId: 31,
    customerId: 3,
    customerName: "Priya Kumar",
    rating: 4,
    comment: "Beautiful flowers and healthy leaves.",
    date: "2026-10-20",
  },
  {
    id: 4,
    productId: 91,
    customerId: 4,
    customerName: "Rahul Verma",
    rating: 4,
    comment: "Useful gardening tool.",
    date: "2026-10-25",
  },
];

// ---------------------------------------------------------------------
// SAMPLE NOTIFICATIONS
// ---------------------------------------------------------------------

export const starterNotifications = [
  {
    id: 1,
    title: "Welcome to GreenNest",
    message: "Explore plants and gardening products for your home.",
    type: "general",
    read: false,
    date: "2026-12-01",
  },
  {
    id: 2,
    title: "New products added",
    message: "Explore our expanded collection of plants and gardening essentials.",
    type: "product",
    read: false,
    date: "2026-12-01",
  },
  {
    id: 3,
    title: "Gardening services available",
    message: "You can now explore and book gardening services.",
    type: "service",
    read: true,
    date: "2026-12-01",
  },
];

// ---------------------------------------------------------------------
// LOCAL STORAGE HELPERS
// ---------------------------------------------------------------------


// Increment this version whenever you replace the starter product catalogue.
export const CATALOGUE_VERSION = "greennest-catalogue-v3";

export function readSaved(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    // Refresh the old product catalogue when a new catalogue version is introduced.
    if (key === "gn_products") {
      const savedVersion = localStorage.getItem(
        "gn_products_version"
      );

      const savedProducts = localStorage.getItem("gn_products");

      let parsedProducts = null;

      try {
        parsedProducts = savedProducts
          ? JSON.parse(savedProducts)
          : null;
      } catch {
        parsedProducts = null;
      }

      const needsRefresh =
        savedVersion !== CATALOGUE_VERSION ||
        !Array.isArray(parsedProducts) ||
        parsedProducts.length < fallback.length;

      if (needsRefresh) {
        localStorage.setItem(
          "gn_products",
          JSON.stringify(fallback)
        );

        localStorage.setItem(
          "gn_products_version",
          CATALOGUE_VERSION
        );

        return fallback;
      }

      return parsedProducts;
    }

    const saved = localStorage.getItem(key);

    if (saved === null) {
      return fallback;
    }

    return JSON.parse(saved);
  } catch (error) {
    console.error(
      `Unable to read localStorage key "${key}":`,
      error
    );

    return fallback;
  }
}


export function createId(items = []) {
  if (!Array.isArray(items) || items.length === 0) {
    return 1;
  }

  const highestId = items.reduce((highest, item) => {
    const currentId = Number(item.id) || 0;
    return Math.max(highest, currentId);
  }, 0);

  return highestId + 1;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function calculateInventoryValue(products = []) {
  return products.reduce((total, product) => {
    return total + (Number(product.price) || 0) * (Number(product.stock) || 0);
  }, 0);
}

export function getLowStockProducts(products = [], threshold = 10) {
  return products.filter((product) => {
    return Number(product.stock) <= threshold;
  });
}

export function getUnreadNotifications(notifications = []) {
  return notifications.filter((notification) => !notification.read);
}

export function calculateRevenue(orders = []) {
  return orders
    .filter((order) => {
      return (
        order.paymentStatus === "Paid" ||
        order.status === "Delivered" ||
        order.status === "Completed"
      );
    })
    .reduce((total, order) => total + (Number(order.total) || 0), 0);
}