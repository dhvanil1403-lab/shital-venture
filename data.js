// Shital Venture - Complete Packaging Catalog & Seed Data
// Based on B2B food-service, hospitality, hygiene & retail packaging categories (12 categories, 100+ SKUs)

const SV_COMPANY = {
  name: "Shital Venture",
  tagline: "B2B Packaging Trading, Reselling & Distribution",
  phone: "+91 98000 00000",
  whatsapp: "919800000000",
  email: "sales@shitalventure.in",
  city: "Gandhinagar & Ahmedabad, Gujarat, India",
  gstin: "24XXXXX0000X1Z5",
  deliveryPromise: "Free Delivery on ₹500+ (Gandhinagar & Ahmedabad)"
};

const SV_CATEGORIES = [
  { id: "food-beverage", icon: "☕", name: "Food & Beverage Packaging", desc: "Paper cups, ripple cups, plastic glasses, ice cream paper tubs & lids.", count: 16 },
  { id: "plates-bowls", icon: "🍽️", name: "Plates, Bowls & Trays", desc: "Round & square paper plates, compartment meal trays, boat trays & burger boxes.", count: 7 },
  { id: "bagasse-areca", icon: "🌿", name: "Bagasse & Areca Leaf Tableware", desc: "Eco-friendly sugarcane bagasse plates, cornstarch containers & areca bowls.", count: 16 },
  { id: "takeaway", icon: "🥡", name: "Takeaway Containers", desc: "Round plastic & flat containers, rectangular Zen/Elite boxes, RO/RE series & sweet boxes.", count: 24 },
  { id: "cutlery-straws", icon: "🥄", name: "Cutlery & Straws", desc: "Wooden spoons/forks/knives, cornstarch cutlery, paper & compostable straws, skewers.", count: 10 },
  { id: "aluminium-foil", icon: "🥘", name: "Aluminium Foil & Containers", desc: "Food-grade foil containers from 100 ml to 9000 ml roasters, 2CP/3CP & foil wrap rolls.", count: 18 },
  { id: "cling-wraps", icon: "🧻", name: "Cling Film & Food Wraps", desc: "Cling wrap rolls, food wrap rolls, laminated silver pouches & butter paper sheets.", count: 4 },
  { id: "tissue-napkins", icon: "📄", name: "Tissue, Napkins & Paper Rolls", desc: "Soft napkins, toilet rolls, facial tissue, C-Fold/M-Fold towels & catering table rolls.", count: 5 },
  { id: "carry-garbage", icon: "🛍️", name: "Carry Bags & Garbage Bags", desc: "Standard & oxo-biodegradable garbage bags, paper kirana bags & paper carry bags.", count: 4 },
  { id: "hygiene-ppe", icon: "🧤", name: "Hygiene & PPE", desc: "Bouffant caps, non-woven chef caps, nitrile, latex, cotton & plastic hand gloves.", count: 7 },
  { id: "cleaning", icon: "🧹", name: "Cleaning & Housekeeping", desc: "Steel scrubbers, sponge wipes, microfiber cloths, dusters, brooms, mops & wipers.", count: 10 },
  { id: "agri-retail", icon: "📦", name: "Agri & Retail Packaging", desc: "PET punnet boxes, hinged containers, veg/onion nets, reusable crates & fertilizer bags.", count: 7 }
];

// tag: "fast" (Fast Mover), "margin" (High Margin), "eco" (Eco Growth), "bulk" (Bulk Repeat)
// unit: pack/box/roll/case | rate: indicative wholesale reselling rate (₹) | gst: % | marginPct: est. net resale margin %
const SV_PRODUCTS = [
  // 1. Food & Beverage Packaging
  { sku: "FB-101", cat: "food-beverage", name: "Paper Cups / Paper Glasses (150 ml)", unit: "Sleeve (50 pcs)", rate: 48, gst: 12, marginPct: 18, tag: "fast" },
  { sku: "FB-102", cat: "food-beverage", name: "Paper Cups / Paper Glasses (200 ml)", unit: "Sleeve (50 pcs)", rate: 58, gst: 12, marginPct: 18, tag: "fast" },
  { sku: "FB-103", cat: "food-beverage", name: "Paper Cups / Paper Glasses (250 ml)", unit: "Sleeve (50 pcs)", rate: 72, gst: 12, marginPct: 18, tag: "fast" },
  { sku: "FB-104", cat: "food-beverage", name: "Ripple & Double-Wall Premium Paper Cup (250 ml)", unit: "Pack (25 pcs)", rate: 85, gst: 12, marginPct: 24, tag: "margin" },
  { sku: "FB-105", cat: "food-beverage", name: "Plastic Cups / Glasses (200 ml / 300 ml)", unit: "Sleeve (50 pcs)", rate: 62, gst: 18, marginPct: 16, tag: "fast" },
  { sku: "FB-106", cat: "food-beverage", name: "Ice Cream Paper Tub 40 ml (1.5 oz)", unit: "Pack (100 pcs)", rate: 115, gst: 12, marginPct: 22, tag: "margin" },
  { sku: "FB-107", cat: "food-beverage", name: "Ice Cream Paper Tub 125 ml (4 oz)", unit: "Pack (50 pcs)", rate: 120, gst: 12, marginPct: 22, tag: "margin" },
  { sku: "FB-108", cat: "food-beverage", name: "Ice Cream Paper Tub 180 ml (6 oz)", unit: "Pack (50 pcs)", rate: 145, gst: 12, marginPct: 22, tag: "margin" },
  { sku: "FB-109", cat: "food-beverage", name: "Ice Cream Paper Tub 250 ml (8 oz)", unit: "Pack (50 pcs)", rate: 175, gst: 12, marginPct: 22, tag: "margin" },
  { sku: "FB-110", cat: "food-beverage", name: "Ice Cream Paper Tub 400 ml (12 oz)", unit: "Pack (50 pcs)", rate: 230, gst: 12, marginPct: 22, tag: "margin" },
  { sku: "FB-111", cat: "food-beverage", name: "Ice Cream Paper Tub 500 ml (16 oz)", unit: "Pack (50 pcs)", rate: 265, gst: 12, marginPct: 22, tag: "margin" },
  { sku: "FB-112", cat: "food-beverage", name: "Ice Cream Paper Tub 750 ml (24 oz)", unit: "Pack (25 pcs)", rate: 195, gst: 12, marginPct: 23, tag: "margin" },
  { sku: "FB-113", cat: "food-beverage", name: "Ice Cream Paper Tub 1000 ml (32 oz)", unit: "Pack (25 pcs)", rate: 235, gst: 12, marginPct: 23, tag: "margin" },
  { sku: "FB-114", cat: "food-beverage", name: "Ice Cream Paper Tub 1200 ml / 1500 ml", unit: "Pack (25 pcs)", rate: 295, gst: 12, marginPct: 24, tag: "margin" },
  { sku: "FB-115", cat: "food-beverage", name: "Ice Cream Paper Wati / Cups", unit: "Pack (100 pcs)", rate: 95, gst: 12, marginPct: 20, tag: "fast" },
  { sku: "FB-116", cat: "food-beverage", name: "Paper Cup Sipper Lids (80mm / 90mm)", unit: "Pack (100 pcs)", rate: 110, gst: 18, marginPct: 26, tag: "margin" },

  // 2. Plates, Bowls & Trays
  { sku: "PB-201", cat: "plates-bowls", name: "Round Paper Plates (6\" / 7\" / 9\")", unit: "Pack (100 pcs)", rate: 140, gst: 12, marginPct: 18, tag: "fast" },
  { sku: "PB-202", cat: "plates-bowls", name: "Square Paper Plates", unit: "Pack (100 pcs)", rate: 185, gst: 12, marginPct: 20, tag: "fast" },
  { sku: "PB-203", cat: "plates-bowls", name: "Compartment Meal Trays (3CP / 4CP / 5CP)", unit: "Pack (50 pcs)", rate: 260, gst: 12, marginPct: 22, tag: "bulk" },
  { sku: "PB-204", cat: "plates-bowls", name: "Boat Trays (Snacks / Chaat)", unit: "Pack (100 pcs)", rate: 125, gst: 12, marginPct: 24, tag: "margin" },
  { sku: "PB-205", cat: "plates-bowls", name: "Clamshell Boxes & Burger Boxes", unit: "Pack (50 pcs)", rate: 210, gst: 12, marginPct: 25, tag: "margin" },
  { sku: "PB-206", cat: "plates-bowls", name: "Round Paper Bowls (250 ml / 350 ml)", unit: "Pack (50 pcs)", rate: 145, gst: 12, marginPct: 20, tag: "fast" },
  { sku: "PB-207", cat: "plates-bowls", name: "Thermocol Plates, Bowls & Glasses", unit: "Bundle (100 pcs)", rate: 115, gst: 18, marginPct: 14, tag: "bulk" },

  // 3. Bagasse & Areca Leaf Tableware
  { sku: "BA-301", cat: "bagasse-areca", name: "Bagasse Round Bowl 100 ml / 180 ml", unit: "Pack (50 pcs)", rate: 105, gst: 12, marginPct: 22, tag: "eco" },
  { sku: "BA-302", cat: "bagasse-areca", name: "Bagasse Round Bowl 240 ml / 360 ml", unit: "Pack (50 pcs)", rate: 145, gst: 12, marginPct: 22, tag: "eco" },
  { sku: "BA-303", cat: "bagasse-areca", name: "Bagasse Square Dona 4x4", unit: "Pack (50 pcs)", rate: 82, gst: 12, marginPct: 22, tag: "eco" },
  { sku: "BA-304", cat: "bagasse-areca", name: "White Bagasse Round Plate 6\" / 7\"", unit: "Pack (50 pcs)", rate: 125, gst: 12, marginPct: 23, tag: "eco" },
  { sku: "BA-305", cat: "bagasse-areca", name: "White Bagasse Round Plate 9\" / 10\"", unit: "Pack (50 pcs)", rate: 205, gst: 12, marginPct: 23, tag: "eco" },
  { sku: "BA-306", cat: "bagasse-areca", name: "White Bagasse Round Plate 11\" / 12\"", unit: "Pack (50 pcs)", rate: 265, gst: 12, marginPct: 24, tag: "eco" },
  { sku: "BA-307", cat: "bagasse-areca", name: "Bagasse Square Plates & Meal Trays", unit: "Pack (50 pcs)", rate: 290, gst: 12, marginPct: 24, tag: "eco" },
  { sku: "BA-308", cat: "bagasse-areca", name: "Natural Cornstarch Round Plate 6\" / 7\"", unit: "Pack (50 pcs)", rate: 155, gst: 12, marginPct: 25, tag: "eco" },
  { sku: "BA-309", cat: "bagasse-areca", name: "Natural Cornstarch Plate 10\" / 12\" / 3CP / 4CP", unit: "Pack (50 pcs)", rate: 285, gst: 12, marginPct: 26, tag: "eco" },
  { sku: "BA-310", cat: "bagasse-areca", name: "Bagasse Clamshell & Burger Box", unit: "Pack (50 pcs)", rate: 310, gst: 12, marginPct: 26, tag: "eco" },
  { sku: "BA-311", cat: "bagasse-areca", name: "Natural Cornstarch Containers with Lid", unit: "Pack (50 pcs)", rate: 340, gst: 12, marginPct: 27, tag: "eco" },
  { sku: "BA-312", cat: "bagasse-areca", name: "Bio Paper Bowl 150 / 200 / 250 ml", unit: "Pack (50 pcs)", rate: 118, gst: 12, marginPct: 22, tag: "eco" },
  { sku: "BA-313", cat: "bagasse-areca", name: "Square Bio Paper Dona 4x4 / 5x5", unit: "Pack (50 pcs)", rate: 92, gst: 12, marginPct: 22, tag: "eco" },
  { sku: "BA-314", cat: "bagasse-areca", name: "Bagasse Vegetable Trays", unit: "Pack (50 pcs)", rate: 190, gst: 12, marginPct: 24, tag: "eco" },
  { sku: "BA-315", cat: "bagasse-areca", name: "Areca Leaf Plates & Bowls (Assorted)", unit: "Pack (25 pcs)", rate: 215, gst: 12, marginPct: 28, tag: "margin" },
  { sku: "BA-316", cat: "bagasse-areca", name: "Apple Pulp Trays", unit: "Pack (50 pcs)", rate: 240, gst: 12, marginPct: 26, tag: "eco" },

  // 4. Takeaway Containers
  { sku: "TK-401", cat: "takeaway", name: "Round Plastic Container 100 ml / 150 ml", unit: "Pack (50 pcs)", rate: 110, gst: 18, marginPct: 19, tag: "fast" },
  { sku: "TK-402", cat: "takeaway", name: "Round Plastic Container 250 ml (Std / 110mm)", unit: "Pack (50 pcs)", rate: 155, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "TK-403", cat: "takeaway", name: "Round Plastic Container 300 ml / 400 ml", unit: "Pack (50 pcs)", rate: 185, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "TK-404", cat: "takeaway", name: "Round Plastic Container 500 ml (New / XL / 110mm)", unit: "Pack (50 pcs)", rate: 225, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "TK-405", cat: "takeaway", name: "Round Plastic Container 675 ml / 750 ml", unit: "Pack (50 pcs)", rate: 270, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "TK-406", cat: "takeaway", name: "Round Plastic Container 1000 ml", unit: "Pack (50 pcs)", rate: 330, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "TK-407", cat: "takeaway", name: "Flat Round Container 600 ml / 750 ml", unit: "Pack (50 pcs)", rate: 295, gst: 18, marginPct: 20, tag: "fast" },
  { sku: "TK-408", cat: "takeaway", name: "Flat Round Container 1000 ml / 1200 ml / 1500 ml", unit: "Pack (50 pcs)", rate: 410, gst: 18, marginPct: 20, tag: "bulk" },
  { sku: "TK-409", cat: "takeaway", name: "Flat Round Container 2000 ml / 2500 ml", unit: "Pack (25 pcs)", rate: 320, gst: 18, marginPct: 21, tag: "bulk" },
  { sku: "TK-410", cat: "takeaway", name: "Flat Rice Bowl 650 ml", unit: "Pack (50 pcs)", rate: 265, gst: 18, marginPct: 20, tag: "fast" },
  { sku: "TK-411", cat: "takeaway", name: "Rectangular Container 500 ml (Elite / Zen)", unit: "Pack (50 pcs)", rate: 275, gst: 18, marginPct: 22, tag: "fast" },
  { sku: "TK-412", cat: "takeaway", name: "Rectangular Container 650 ml / 750 ml (Elite / Zen)", unit: "Pack (50 pcs)", rate: 345, gst: 18, marginPct: 22, tag: "fast" },
  { sku: "TK-413", cat: "takeaway", name: "Rectangular Container 1000 ml (Elite / Zen)", unit: "Pack (50 pcs)", rate: 425, gst: 18, marginPct: 22, tag: "fast" },
  { sku: "TK-414", cat: "takeaway", name: "Reusable RO Series (RO-16 / RO-24 / RO-32)", unit: "Pack (50 pcs)", rate: 410, gst: 18, marginPct: 23, tag: "margin" },
  { sku: "TK-415", cat: "takeaway", name: "Reusable RO Series (RO-40 / RO-48)", unit: "Pack (25 pcs)", rate: 295, gst: 18, marginPct: 23, tag: "margin" },
  { sku: "TK-416", cat: "takeaway", name: "Reusable RE Series (RE-16 / RE-24 / RE-28 / RE-32 / RE-38)", unit: "Pack (50 pcs)", rate: 440, gst: 18, marginPct: 23, tag: "margin" },
  { sku: "TK-417", cat: "takeaway", name: "Sweet Boxes (250 ml / 500 ml / 1000 ml)", unit: "Pack (25 pcs)", rate: 260, gst: 18, marginPct: 25, tag: "margin" },
  { sku: "TK-418", cat: "takeaway", name: "Bucket-Type Containers (2500 / 3200 / 4500 ml)", unit: "Pack (10 pcs)", rate: 290, gst: 18, marginPct: 24, tag: "bulk" },
  { sku: "TK-419", cat: "takeaway", name: "Clear Hinged Boxes (Bakery / Salad)", unit: "Pack (50 pcs)", rate: 315, gst: 18, marginPct: 26, tag: "margin" },
  { sku: "TK-420", cat: "takeaway", name: "Printed Food Boxes", unit: "Pack (50 pcs)", rate: 350, gst: 12, marginPct: 27, tag: "margin" },
  { sku: "TK-421", cat: "takeaway", name: "Kraft Salad Bowls with Lid", unit: "Pack (50 pcs)", rate: 465, gst: 12, marginPct: 26, tag: "eco" },
  { sku: "TK-422", cat: "takeaway", name: "Kraft & Plain Lunch Boxes / Noodle Boxes", unit: "Pack (50 pcs)", rate: 340, gst: 12, marginPct: 25, tag: "eco" },
  { sku: "TK-423", cat: "takeaway", name: "Tamper-Evident Container", unit: "Pack (50 pcs)", rate: 390, gst: 18, marginPct: 25, tag: "margin" },
  { sku: "TK-424", cat: "takeaway", name: "Reusable Takeaway Glasses (Sipper Lid)", unit: "Pack (50 pcs)", rate: 360, gst: 18, marginPct: 24, tag: "margin" },

  // 5. Cutlery & Straws
  { sku: "CS-501", cat: "cutlery-straws", name: "Wooden Spoon 14 cm / 16 cm", unit: "Pack (100 pcs)", rate: 88, gst: 12, marginPct: 28, tag: "eco" },
  { sku: "CS-502", cat: "cutlery-straws", name: "Wooden Fork 14 cm / 16 cm", unit: "Pack (100 pcs)", rate: 88, gst: 12, marginPct: 28, tag: "eco" },
  { sku: "CS-503", cat: "cutlery-straws", name: "Wooden Knife 14 cm / 16 cm", unit: "Pack (100 pcs)", rate: 95, gst: 12, marginPct: 28, tag: "eco" },
  { sku: "CS-504", cat: "cutlery-straws", name: "Cornstarch Spoons & Forks", unit: "Pack (100 pcs)", rate: 118, gst: 12, marginPct: 26, tag: "eco" },
  { sku: "CS-505", cat: "cutlery-straws", name: "Paper Straws (White / Kraft / Printed)", unit: "Pack (100 pcs)", rate: 68, gst: 12, marginPct: 30, tag: "margin" },
  { sku: "CS-506", cat: "cutlery-straws", name: "Compostable Straws (6mm / 8mm / 10mm)", unit: "Pack (100 pcs)", rate: 92, gst: 12, marginPct: 30, tag: "eco" },
  { sku: "CS-507", cat: "cutlery-straws", name: "Bamboo Skewers 4\" / 6\" / 8\" / 10\"", unit: "Pack (100 pcs)", rate: 65, gst: 12, marginPct: 28, tag: "margin" },
  { sku: "CS-508", cat: "cutlery-straws", name: "Chopsticks (Individually Wrapped)", unit: "Pack (100 pairs)", rate: 185, gst: 12, marginPct: 27, tag: "margin" },
  { sku: "CS-509", cat: "cutlery-straws", name: "Wooden Ice Cream Sticks & Parlour Spoons", unit: "Pack (100 pcs)", rate: 45, gst: 12, marginPct: 32, tag: "margin" },
  { sku: "CS-510", cat: "cutlery-straws", name: "Toothpicks (Magix / Taj / Fancy Wooden)", unit: "Box (12 jars)", rate: 210, gst: 12, marginPct: 30, tag: "fast" },

  // 6. Aluminium Foil & Containers
  { sku: "AF-601", cat: "aluminium-foil", name: "Foil Container 100 ml / 120 ml", unit: "Pack (100 pcs)", rate: 155, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "AF-602", cat: "aluminium-foil", name: "Foil Container 140 ml Muffin", unit: "Pack (100 pcs)", rate: 185, gst: 18, marginPct: 22, tag: "margin" },
  { sku: "AF-603", cat: "aluminium-foil", name: "Foil Container 210 ml / 250 ml", unit: "Pack (100 pcs)", rate: 240, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "AF-604", cat: "aluminium-foil", name: "Foil Container 300 ml Square", unit: "Pack (100 pcs)", rate: 275, gst: 18, marginPct: 19, tag: "fast" },
  { sku: "AF-605", cat: "aluminium-foil", name: "Foil Container 450 ml", unit: "Pack (100 pcs)", rate: 315, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "AF-606", cat: "aluminium-foil", name: "Foil Container 600 ml Oval", unit: "Pack (100 pcs)", rate: 385, gst: 18, marginPct: 20, tag: "fast" },
  { sku: "AF-607", cat: "aluminium-foil", name: "Foil Container 660 ml / 750 ml", unit: "Pack (100 pcs)", rate: 430, gst: 18, marginPct: 18, tag: "fast" },
  { sku: "AF-608", cat: "aluminium-foil", name: "Foil Container 2 CP / 3 CP", unit: "Pack (100 pcs)", rate: 560, gst: 18, marginPct: 20, tag: "bulk" },
  { sku: "AF-609", cat: "aluminium-foil", name: "Foil Container 9\"x9\" Shallow (1600 ml)", unit: "Pack (50 pcs)", rate: 420, gst: 18, marginPct: 20, tag: "bulk" },
  { sku: "AF-610", cat: "aluminium-foil", name: "Foil Container 9\"x9\" Deep (2200 ml)", unit: "Pack (50 pcs)", rate: 510, gst: 18, marginPct: 20, tag: "bulk" },
  { sku: "AF-611", cat: "aluminium-foil", name: "Round Foil Container 6\" (400 ml)", unit: "Pack (100 pcs)", rate: 345, gst: 18, marginPct: 19, tag: "fast" },
  { sku: "AF-612", cat: "aluminium-foil", name: "Round Foil Container 7\" (700 ml)", unit: "Pack (100 pcs)", rate: 455, gst: 18, marginPct: 19, tag: "fast" },
  { sku: "AF-613", cat: "aluminium-foil", name: "Round Foil Container 9\" (1375 ml)", unit: "Pack (50 pcs)", rate: 390, gst: 18, marginPct: 20, tag: "bulk" },
  { sku: "AF-614", cat: "aluminium-foil", name: "Railway Foil Container 200 ml / 300 ml", unit: "Pack (100 pcs)", rate: 255, gst: 18, marginPct: 19, tag: "fast" },
  { sku: "AF-615", cat: "aluminium-foil", name: "Oval Roaster (7000 ml) / Rect Roaster (6350 ml)", unit: "Pack (10 pcs)", rate: 480, gst: 18, marginPct: 25, tag: "margin" },
  { sku: "AF-616", cat: "aluminium-foil", name: "Half Deep (3200 ml) / Full Deep (9000 ml)", unit: "Pack (10 pcs)", rate: 540, gst: 18, marginPct: 24, tag: "bulk" },
  { sku: "AF-617", cat: "aluminium-foil", name: "Coloured Aluminium Foil Containers", unit: "Pack (50 pcs)", rate: 395, gst: 18, marginPct: 28, tag: "margin" },
  { sku: "AF-618", cat: "aluminium-foil", name: "Aluminium Foil Wrap Roll (72m / 1 kg)", unit: "Roll", rate: 285, gst: 18, marginPct: 17, tag: "fast" },

  // 7. Cling Film & Food Wraps
  { sku: "CW-701", cat: "cling-wraps", name: "Cling Wrap Roll (12\" / 18\" - 300m)", unit: "Roll", rate: 340, gst: 18, marginPct: 22, tag: "fast" },
  { sku: "CW-702", cat: "cling-wraps", name: "Food Wrap Roll (Paper / Greaseproof)", unit: "Roll", rate: 215, gst: 12, marginPct: 24, tag: "eco" },
  { sku: "CW-703", cat: "cling-wraps", name: "Laminated Silver Pouches (Assorted)", unit: "Kg", rate: 195, gst: 18, marginPct: 20, tag: "bulk" },
  { sku: "CW-704", cat: "cling-wraps", name: "Butter Paper Cut Sheets", unit: "Pack (100 sheets)", rate: 145, gst: 12, marginPct: 25, tag: "fast" },

  // 8. Tissue, Napkins & Paper Rolls
  { sku: "TN-801", cat: "tissue-napkins", name: "Soft Paper Napkins (27x27 / 30x30)", unit: "Pack (100 pulls)", rate: 34, gst: 12, marginPct: 22, tag: "fast" },
  { sku: "TN-802", cat: "tissue-napkins", name: "Toilet Paper Rolls (2-Ply / 3-Ply)", unit: "Pack (12 rolls)", rate: 265, gst: 12, marginPct: 20, tag: "bulk" },
  { sku: "TN-803", cat: "tissue-napkins", name: "Facial Tissue Box (100 pulls)", unit: "Box", rate: 48, gst: 12, marginPct: 26, tag: "margin" },
  { sku: "TN-804", cat: "tissue-napkins", name: "C-Fold / M-Fold Paper Hand Towels", unit: "Pack (150 pulls)", rate: 62, gst: 12, marginPct: 24, tag: "bulk" },
  { sku: "TN-805", cat: "tissue-napkins", name: "Printed Catering Table Rolls", unit: "Roll", rate: 195, gst: 12, marginPct: 25, tag: "margin" },

  // 9. Carry Bags & Garbage Bags
  { sku: "CG-901", cat: "carry-garbage", name: "Garbage Bags (Small / Med / Large / XL)", unit: "Kg", rate: 135, gst: 18, marginPct: 18, tag: "bulk" },
  { sku: "CG-902", cat: "carry-garbage", name: "Oxo-Biodegradable & Compostable Garbage Bags", unit: "Roll (30 bags)", rate: 95, gst: 18, marginPct: 26, tag: "eco" },
  { sku: "CG-903", cat: "carry-garbage", name: "Paper Kirana Bags (Brown Kraft)", unit: "Kg", rate: 92, gst: 12, marginPct: 18, tag: "eco" },
  { sku: "CG-904", cat: "carry-garbage", name: "Paper Carry Bags (Twisted Handle)", unit: "Pack (100 pcs)", rate: 580, gst: 12, marginPct: 26, tag: "margin" },

  // 10. Hygiene & PPE
  { sku: "HP-1001", cat: "hygiene-ppe", name: "Bouffant Cap 16\"", unit: "Pack (100 pcs)", rate: 115, gst: 12, marginPct: 28, tag: "margin" },
  { sku: "HP-1002", cat: "hygiene-ppe", name: "Bouffant Cap 18\"", unit: "Pack (100 pcs)", rate: 128, gst: 12, marginPct: 28, tag: "margin" },
  { sku: "HP-1003", cat: "hygiene-ppe", name: "Bouffant Cap 21\"", unit: "Pack (100 pcs)", rate: 145, gst: 12, marginPct: 28, tag: "margin" },
  { sku: "HP-1004", cat: "hygiene-ppe", name: "Non-Woven Chef Caps", unit: "Pack (100 pcs)", rate: 380, gst: 12, marginPct: 26, tag: "margin" },
  { sku: "HP-1005", cat: "hygiene-ppe", name: "Nitrile Hand Gloves (Powder-Free)", unit: "Box (100 pcs)", rate: 295, gst: 18, marginPct: 24, tag: "bulk" },
  { sku: "HP-1006", cat: "hygiene-ppe", name: "Plastic Hand Gloves (Premium PE)", unit: "Pack (100 pcs)", rate: 42, gst: 18, marginPct: 30, tag: "fast" },
  { sku: "HP-1007", cat: "hygiene-ppe", name: "Cotton & Latex Hand Gloves", unit: "Box (100 pcs)", rate: 265, gst: 18, marginPct: 24, tag: "bulk" },

  // 11. Cleaning & Housekeeping
  { sku: "CH-1101", cat: "cleaning", name: "Steel Scrubbers & Scour Pads", unit: "Dozen (12 pcs)", rate: 145, gst: 18, marginPct: 25, tag: "fast" },
  { sku: "CH-1102", cat: "cleaning", name: "Sponge Wipes & Cellulose Wipes", unit: "Pack (10 pcs)", rate: 195, gst: 18, marginPct: 27, tag: "margin" },
  { sku: "CH-1103", cat: "cleaning", name: "Microfiber Cloth 250 GSM / 350 GSM", unit: "Pack (10 pcs)", rate: 320, gst: 12, marginPct: 30, tag: "margin" },
  { sku: "CH-1104", cat: "cleaning", name: "Microfiber Cloth 400 GSM / 500 GSM", unit: "Pack (10 pcs)", rate: 460, gst: 12, marginPct: 30, tag: "margin" },
  { sku: "CH-1105", cat: "cleaning", name: "Glass, Floor & Car Dusters", unit: "Dozen", rate: 290, gst: 12, marginPct: 26, tag: "bulk" },
  { sku: "CH-1106", cat: "cleaning", name: "Plastic, Hard & Grass Brooms", unit: "Piece", rate: 115, gst: 5, marginPct: 24, tag: "bulk" },
  { sku: "CH-1107", cat: "cleaning", name: "Mops & Mop Accessories", unit: "Set", rate: 245, gst: 18, marginPct: 26, tag: "bulk" },
  { sku: "CH-1108", cat: "cleaning", name: "Foam, Rubber & Kitchen Wipers", unit: "Piece", rate: 135, gst: 18, marginPct: 26, tag: "bulk" },
  { sku: "CH-1109", cat: "cleaning", name: "Toilet Brushes & Dustpans", unit: "Set", rate: 165, gst: 18, marginPct: 26, tag: "bulk" },
  { sku: "CH-1110", cat: "cleaning", name: "Housekeeping Starter Combo Kit", unit: "Kit", rate: 890, gst: 18, marginPct: 28, tag: "margin" },

  // 12. Agri & Retail Packaging
  { sku: "AR-1201", cat: "agri-retail", name: "Fertilizer Bags (PP Woven)", unit: "Bundle (100 pcs)", rate: 1250, gst: 18, marginPct: 16, tag: "bulk" },
  { sku: "AR-1202", cat: "agri-retail", name: "PET Punnet Boxes (250g / 500g)", unit: "Pack (100 pcs)", rate: 420, gst: 18, marginPct: 25, tag: "margin" },
  { sku: "AR-1203", cat: "agri-retail", name: "Small Hinged & PET Containers", unit: "Pack (100 pcs)", rate: 295, gst: 18, marginPct: 25, tag: "margin" },
  { sku: "AR-1204", cat: "agri-retail", name: "Vegetable & Onion Packaging Nets / Bags", unit: "Kg", rate: 165, gst: 18, marginPct: 20, tag: "bulk" },
  { sku: "AR-1205", cat: "agri-retail", name: "Reusable Fruit & Vegetable Crates", unit: "Piece", rate: 310, gst: 18, marginPct: 22, tag: "bulk" },
  { sku: "AR-1206", cat: "agri-retail", name: "PET Vegetable Round Containers", unit: "Pack (50 pcs)", rate: 265, gst: 18, marginPct: 24, tag: "margin" },
  { sku: "AR-1207", cat: "agri-retail", name: "Plastic Reusable Ice Box", unit: "Piece", rate: 1450, gst: 18, marginPct: 24, tag: "margin" }
];

const SV_INDUSTRIES = [
  { icon: "🍔", name: "Restaurants, QSRs & Cloud Kitchens", desc: "High-turnover delivery & takeaway supply with zero stockout risk.", items: ["Takeaway Containers", "Clamshells", "Wooden Cutlery", "Foil Rolls"] },
  { icon: "🏨", name: "Hotels & Resorts", desc: "Guest-ready hygiene, housekeeping, banquet & room-service packaging.", items: ["Facial Tissues", "Microfiber Cloths", "Ripple Cups", "Nitrile Gloves"] },
  { icon: "🧁", name: "Bakeries & Confectioners", desc: "Display-clear punnets, cake/sweet boxes, butter paper & dessert tubs.", items: ["Ice Cream Tubs", "Sweet Boxes", "Clear Hinged Boxes", "Butter Paper"] },
  { icon: "🎉", name: "Catering & Events", desc: "Bulk eco-friendly tableware, foil roasters & catering table rolls.", items: ["Bagasse Plates", "Areca Leaf", "Foil Roasters", "Table Rolls"] },
  { icon: "🏥", name: "Hospitals & Clinics", desc: "Reliable PPE, bouffant caps, sanitation & meal-tray supply.", items: ["Bouffant Caps", "Nitrile Gloves", "Garbage Bags", "Meal Trays"] },
  { icon: "🏢", name: "Malls & Corporate Offices", desc: "Monthly recurring paper cup, napkin, M-fold & housekeeping contracts.", items: ["Paper Cups", "M-Fold Towels", "Toilet Rolls", "Cleaning Kits"] }
];

const SV_DEFAULT_CUSTOMERS = [
  { id: "CUST-001", name: "Rajesh Mehta", business: "Spice Route Kitchen", segment: "Restaurants & Cloud Kitchens", phone: "9820112233", email: "orders@spiceroute.in", city: "Mumbai", gstin: "27AAECS1234F1Z2", creditTerms: "Advance", notes: "Weekly Tuesday refill" },
  { id: "CUST-002", name: "Priya Nair", business: "Sweet Crumbs Bakery", segment: "Bakeries & Confectioners", phone: "9833445566", email: "priya@sweetcrumbs.in", city: "Thane", gstin: "27BBBPN5678G1Z9", creditTerms: "UPI / Bank Transfer", notes: "Prefers clear hinged boxes & tubs" },
  { id: "CUST-003", name: "Suresh Patil", business: "Royal Banquet & Caterers", segment: "Catering & Events", phone: "9819778899", email: "suresh@royalbanquet.in", city: "Navi Mumbai", gstin: "27CCCSP9012H1Z1", creditTerms: "COD", notes: "Bulk bagasse & foil orders" },
  { id: "CUST-004", name: "Dr. Anita Kulkarni", business: "CarePlus Hospital", segment: "Hospitals & Clinics", phone: "9822334455", email: "purchase@careplushospital.in", city: "Pune", gstin: "27DDDCP3456K1Z4", creditTerms: "Advance", notes: "Monthly PPE & tissue contract" }
];

const SV_DEFAULT_ORDERS = [
  {
    id: "SV-2026-1001",
    date: "2026-12-20",
    customerId: "CUST-001",
    customerName: "Rajesh Mehta",
    business: "Spice Route Kitchen",
    phone: "9820112233",
    city: "Mumbai",
    status: "Delivered",
    paymentStatus: "Paid",
    paymentTerms: "Advance",
    deliveryDate: "2026-12-21",
    notes: "Urgent weekend stock",
    items: [
      { sku: "TK-404", name: "Round Plastic Container 500 ml (New / XL / 110mm)", qty: 20, rate: 225, gst: 18, marginPct: 18 },
      { sku: "CS-501", name: "Wooden Spoon 14 cm / 16 cm", qty: 15, rate: 88, gst: 12, marginPct: 28 },
      { sku: "AF-618", name: "Aluminium Foil Wrap Roll (72m / 1 kg)", qty: 10, rate: 285, gst: 18, marginPct: 17 }
    ],
    subtotal: 8670,
    gstTotal: 1481.4,
    grandTotal: 10151.4,
    estProfit: 1659.6
  },
  {
    id: "SV-2026-1002",
    date: "2026-12-22",
    customerId: "CUST-002",
    customerName: "Priya Nair",
    business: "Sweet Crumbs Bakery",
    phone: "9833445566",
    city: "Thane",
    status: "Dispatched",
    paymentStatus: "Paid",
    paymentTerms: "Advance",
    deliveryDate: "2026-12-23",
    notes: "Include sample of kraft salad bowls",
    items: [
      { sku: "FB-111", name: "Ice Cream Paper Tub 500 ml (16 oz)", qty: 10, rate: 265, gst: 12, marginPct: 22 },
      { sku: "TK-419", name: "Clear Hinged Boxes (Bakery / Salad)", qty: 12, rate: 315, gst: 18, marginPct: 26 },
      { sku: "CW-704", name: "Butter Paper Cut Sheets", qty: 10, rate: 145, gst: 12, marginPct: 25 }
    ],
    subtotal: 7880,
    gstTotal: 1172.4,
    grandTotal: 9052.4,
    estProfit: 1928.3
  },
  {
    id: "SV-2026-1003",
    date: "2026-12-23",
    customerId: "CUST-003",
    customerName: "Suresh Patil",
    business: "Royal Banquet & Caterers",
    phone: "9819778899",
    city: "Navi Mumbai",
    status: "Confirmed",
    paymentStatus: "Partial",
    paymentTerms: "COD",
    deliveryDate: "2026-12-25",
    notes: "Deliver before 11 AM",
    items: [
      { sku: "BA-305", name: "White Bagasse Round Plate 9\" / 10\"", qty: 30, rate: 205, gst: 12, marginPct: 23 },
      { sku: "AF-615", name: "Oval Roaster (7000 ml) / Rect Roaster (6350 ml)", qty: 8, rate: 480, gst: 18, marginPct: 25 },
      { sku: "TN-801", name: "Soft Paper Napkins (27x27 / 30x30)", qty: 50, rate: 34, gst: 12, marginPct: 22 }
    ],
    subtotal: 11690,
    gstTotal: 1633.2,
    grandTotal: 13323.2,
    estProfit: 2748.5
  }
];

function svLoadCustomers() {
  try {
    const raw = localStorage.getItem("sv_customers");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem("sv_customers", JSON.stringify(SV_DEFAULT_CUSTOMERS));
  return [...SV_DEFAULT_CUSTOMERS];
}

function svSaveCustomers(list) {
  localStorage.setItem("sv_customers", JSON.stringify(list));
}

function svLoadOrders() {
  try {
    const raw = localStorage.getItem("sv_orders");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem("sv_orders", JSON.stringify(SV_DEFAULT_ORDERS));
  return [...SV_DEFAULT_ORDERS];
}

function svSaveOrders(list) {
  localStorage.setItem("sv_orders", JSON.stringify(list));
}

const SV_DEFAULT_ENQUIRIES = [
  {
    id: "ENQ-201",
    date: "2026-12-22 11:20",
    type: "Enquiry",
    name: "Kiran Desai",
    business: "Urban Spice Cafe",
    phone: "9820445566",
    city: "Mumbai",
    segment: "Restaurants & Cloud Kitchens",
    referredBy: "Website",
    message: "Need weekly quote for 500 ml round containers, paper cups, and wooden spoons.",
    status: "New"
  },
  {
    id: "ENQ-202",
    date: "2026-12-23 09:45",
    type: "Referral",
    name: "Neha Joshi",
    business: "FreshBake Studio",
    phone: "9819223344",
    city: "Thane",
    segment: "Bakeries & Confectioners",
    referredBy: "Rajesh Mehta (Spice Route Kitchen)",
    message: "Referred for clear hinged pastry boxes and ice cream paper tubs (250/500 ml).",
    status: "Contacted"
  }
];

function svLoadEnquiries() {
  try {
    const raw = localStorage.getItem("sv_enquiries");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem("sv_enquiries", JSON.stringify(SV_DEFAULT_ENQUIRIES));
  return [...SV_DEFAULT_ENQUIRIES];
}

function svSaveEnquiries(list) {
  localStorage.setItem("sv_enquiries", JSON.stringify(list));
}

function svLoadCart() {
  try {
    const raw = localStorage.getItem("sv_cart");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {};
}

function svSaveCart(cart) {
  localStorage.setItem("sv_cart", JSON.stringify(cart));
}

// ============================================================================
// Live Supabase Database Helpers (used across index, catalogue, order-book, admin)
// ============================================================================
async function svFetchProductsLive() {
  const sb = window.svGetSupabase ? window.svGetSupabase() : null;
  if (!sb) return svGetProducts();
  const { data, error } = await sb
    .from("products")
    .select("sku, category, name, unit, rate, gst_pct, margin_pct, tier, image_url, is_active")
    .eq("is_active", true)
    .order("sku", { ascending: true });
  if (error || !data || !data.length) {
    console.warn("Supabase products fallback:", error);
    return svGetProducts();
  }
  return data.map(r => ({
    sku: r.sku,
    cat: r.category,
    name: r.name,
    unit: r.unit,
    rate: Number(r.rate),
    gst: Number(r.gst_pct),
    marginPct: Number(r.margin_pct),
    tag: r.tier,
    imageUrl: r.image_url
  }));
}

async function svInsertEnquiryLive(item) {
  const sb = window.svGetSupabase ? window.svGetSupabase() : null;
  if (!sb) {
    const list = svLoadEnquiries();
    list.unshift(item);
    svSaveEnquiries(list);
    return { ok: true, mode: "local" };
  }
  const { error } = await sb.from("enquiries").insert({
    id: item.id,
    created_label: item.date,
    type: item.type,
    name: item.name,
    business: item.business,
    phone: item.phone,
    city: item.city,
    segment: item.segment,
    referred_by: item.referredBy,
    message: item.message,
    status: item.status || "New"
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true, mode: "supabase" };
}

async function svPlaceOrderLive(order) {
  const sb = window.svGetSupabase ? window.svGetSupabase() : null;
  if (!sb) {
    const list = svLoadOrders();
    list.unshift(order);
    svSaveOrders(list);
    return { ok: true, mode: "local" };
  }
  // Best-effort insert customer (ignore duplicate if already exists)
  await sb.from("customers").insert({
    id: order.customerId,
    name: order.customerName,
    business: order.business,
    segment: "General B2B",
    phone: order.phone,
    city: order.city,
    gstin: order.gstin || "",
    payment_mode: order.paymentTerms,
    notes: "Created via Order Book"
  });
  const { error: oErr } = await sb.from("orders").insert({
    id: order.id,
    order_date: order.date,
    customer_id: order.customerId,
    customer_name: order.customerName,
    business: order.business,
    phone: order.phone,
    city: order.city,
    status: order.status,
    payment_status: order.paymentStatus,
    payment_mode: order.paymentTerms,
    delivery_date: order.deliveryDate || null,
    notes: order.notes || "",
    subtotal: order.subtotal,
    gst_total: order.gstTotal,
    grand_total: order.grandTotal,
    est_profit: order.estProfit
  });
  if (oErr) return { ok: false, error: oErr.message };

  const itemRows = order.items.map(i => ({
    order_id: order.id,
    sku: i.sku,
    name: i.name,
    qty: i.qty,
    rate: i.rate,
    gst_pct: i.gst,
    margin_pct: i.marginPct || 0
  }));
  const { error: iErr } = await sb.from("order_items").insert(itemRows);
  if (iErr) return { ok: false, error: iErr.message };
  return { ok: true, mode: "supabase" };
}

function svLoadPriceOverrides() {
  try {
    const raw = localStorage.getItem("sv_price_overrides");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {};
}

function svSavePriceOverrides(map) {
  localStorage.setItem("sv_price_overrides", JSON.stringify(map));
}

function svGetProducts() {
  const ov = svLoadPriceOverrides();
  return SV_PRODUCTS.map(p => {
    const o = ov[p.sku];
    if (!o) return p;
    return {
      ...p,
      rate: o.rate !== undefined ? Number(o.rate) : p.rate,
      gst: o.gst !== undefined ? Number(o.gst) : p.gst,
      marginPct: o.marginPct !== undefined ? Number(o.marginPct) : p.marginPct
    };
  });
}

function svFormatINR(val) {
  const num = Number(val || 0);
  const isWhole = Math.abs(num % 1) < 0.005;
  return "₹" + num.toLocaleString("en-IN", { minimumFractionDigits: isWhole ? 0 : 2, maximumFractionDigits: 2 });
}

function svCatImg(id) {
  return `images/${id}.jpg?v=13`;
}

function svTagBadge(tag) {
  if (tag === "fast") return '<span class="badge badge-fast">Fast Mover</span>';
  if (tag === "margin") return '<span class="badge badge-margin">High Margin</span>';
  if (tag === "eco") return '<span class="badge badge-eco">Eco Growth</span>';
  return '<span class="badge badge-bulk">Bulk Repeat</span>';
}

function svStatusBadge(status) {
  const map = {
    "New": "badge-gray",
    "Confirmed": "badge-fast",
    "Packed": "badge-bulk",
    "Dispatched": "badge-teal",
    "Delivered": "badge-eco",
    "Cancelled": "badge-red"
  };
  return `<span class="badge ${map[status] || "badge-gray"}">${status}</span>`;
}

function svPayBadge(status) {
  const map = {
    "Paid": "badge-eco",
    "Partial": "badge-bulk",
    "Unpaid": "badge-red"
  };
  return `<span class="badge ${map[status] || "badge-gray"}">${status}</span>`;
}

function svToast(msg) {
  let el = document.getElementById("sv-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "sv-toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__svToastTimer);
  window.__svToastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function svDownloadCSV(filename, rows) {
  const csv = rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
