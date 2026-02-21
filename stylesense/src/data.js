// ── CATEGORIES & FILTERS ─────────────────────────────────────────────────────

export const CATS = ["All","Tops","Bottoms","Dresses","Outerwear","Shoes","Bags","Accessories"];

export const CAT_ORDER = ["Outerwear","Dresses","Tops","Bottoms","Shoes","Bags","Accessories"];

export const SEASONS = [
  { id:"all",    label:"All",    icon:"✦",  bg:"#1A1410", fg:"#F5F0E8", desc:"Everything"   },
  { id:"spring", label:"Spring", icon:"🌸", bg:"#F9EEF2", fg:"#9B5E72", desc:"Light & fresh" },
  { id:"summer", label:"Summer", icon:"☀️", bg:"#FEF9EC", fg:"#B8870B", desc:"Bright & cool" },
  { id:"autumn", label:"Autumn", icon:"🍂", bg:"#FBF0E8", fg:"#9B5523", desc:"Warm layers"   },
  { id:"winter", label:"Winter", icon:"❄️", bg:"#EEF3FB", fg:"#2B4E8C", desc:"Cozy & rich"  },
];

export const OCCASIONS = [
  { id:"daily",   label:"Daily Wear",   icon:"☀️",  f:20, desc:"Effortless everyday"  },
  { id:"office",  label:"Office",       icon:"💼",  f:70, desc:"Professional & sharp"  },
  { id:"evening", label:"Evening Out",  icon:"🥂",  f:75, desc:"Elevated & chic"       },
  { id:"weekend", label:"Weekend",      icon:"🌿",  f:25, desc:"Relaxed & easy"        },
  { id:"formal",  label:"Formal Event", icon:"✨",  f:90, desc:"Polished & refined"    },
  { id:"travel",  label:"Travel",       icon:"✈️", f:30, desc:"Versatile & light"     },
];

// ── WARDROBE — 65 ITEMS ───────────────────────────────────────────────────────

export const W = [
  // TOPS
  { id:1,  label:"White Linen Shirt",   c:"#F0EDE6", cName:"White",      cat:"Tops",       s:["spring","summer"],         desc:"Classic & clean",    style:"minimal",  f:30 },
  { id:2,  label:"Floral Blouse",       c:"#F2C4CE", cName:"Rose",       cat:"Tops",       s:["spring","summer"],         desc:"Soft & feminine",    style:"feminine", f:35 },
  { id:3,  label:"Black Turtleneck",    c:"#1A1410", cName:"Black",      cat:"Tops",       s:["autumn","winter"],         desc:"Sleek essential",    style:"minimal",  f:50 },
  { id:4,  label:"Silk Camisole",       c:"#E8D5B0", cName:"Champagne",  cat:"Tops",       s:["summer","spring"],         desc:"Elegant & fluid",    style:"elegant",  f:60 },
  { id:5,  label:"Cozy Knit Sweater",   c:"#C4956A", cName:"Camel",      cat:"Tops",       s:["autumn","winter"],         desc:"Warm & inviting",    style:"casual",   f:25 },
  { id:6,  label:"Striped Breton Top",  c:"#7A8EAA", cName:"Navy Mix",   cat:"Tops",       s:["spring","summer"],         desc:"Nautical charm",     style:"casual",   f:30 },
  { id:32, label:"Cashmere Cardigan",   c:"#D4C0A8", cName:"Oat",        cat:"Tops",       s:["autumn","winter"],         desc:"Cloud-soft warmth",  style:"minimal",  f:45 },
  { id:34, label:"Printed Wrap Top",    c:"#D4906A", cName:"Terracotta", cat:"Tops",       s:["spring","summer"],         desc:"Earthy & vivid",     style:"bold",     f:40 },
  { id:37, label:"Oversized Hoodie",    c:"#888880", cName:"Slate",      cat:"Tops",       s:["autumn","winter"],         desc:"Effortless cozy",    style:"casual",   f:10 },
  { id:39, label:"Embroidered Blouse",  c:"#F0EAD8", cName:"Ivory",      cat:"Tops",       s:["spring","summer"],         desc:"Artisan detail",     style:"feminine", f:55 },
  { id:41, label:"Chunky Knit Vest",    c:"#C4B090", cName:"Caramel",    cat:"Tops",       s:["autumn","winter"],         desc:"Textured & cosy",    style:"casual",   f:30 },
  { id:44, label:"Cotton Crop Top",     c:"#F5F0E8", cName:"Cream",      cat:"Tops",       s:["summer"],                  desc:"Minimal & fresh",    style:"minimal",  f:20 },
  { id:49, label:"Oxford Button Shirt", c:"#B8C8D8", cName:"Sky",        cat:"Tops",       s:["all"],                     desc:"Crisp & refined",    style:"formal",   f:65 },
  { id:51, label:"Ribbed Tank",         c:"#C8C0B0", cName:"Pebble",     cat:"Tops",       s:["summer","spring"],         desc:"Tonal & sleek",      style:"minimal",  f:18 },
  // BOTTOMS
  { id:7,  label:"Tailored Trousers",   c:"#5A5550", cName:"Charcoal",   cat:"Bottoms",    s:["all"],                     desc:"Sharp & polished",   style:"formal",   f:75 },
  { id:8,  label:"Wide-Leg Jeans",      c:"#6B7FA3", cName:"Denim",      cat:"Bottoms",    s:["all"],                     desc:"Relaxed & modern",   style:"casual",   f:30 },
  { id:9,  label:"Pleated Midi Skirt",  c:"#D4B8A0", cName:"Beige",      cat:"Bottoms",    s:["spring","summer"],         desc:"Elegant flow",       style:"elegant",  f:55 },
  { id:10, label:"Leather Mini Skirt",  c:"#2A2420", cName:"Black",      cat:"Bottoms",    s:["autumn","winter"],         desc:"Bold statement",     style:"bold",     f:50 },
  { id:11, label:"Linen Shorts",        c:"#D4C9A8", cName:"Sand",       cat:"Bottoms",    s:["summer"],                  desc:"Casual & cool",      style:"casual",   f:15 },
  { id:36, label:"Satin Slip Skirt",    c:"#C8A898", cName:"Blush",      cat:"Bottoms",    s:["all"],                     desc:"Fluid & dreamy",     style:"feminine", f:65 },
  { id:38, label:"Tailored Shorts",     c:"#5A5550", cName:"Charcoal",   cat:"Bottoms",    s:["summer","spring"],         desc:"Smart casual",       style:"minimal",  f:45 },
  { id:40, label:"Leather Trousers",    c:"#2A2018", cName:"Espresso",   cat:"Bottoms",    s:["autumn","winter"],         desc:"Sleek power look",   style:"bold",     f:70 },
  { id:45, label:"Wide Palazzo Pants",  c:"#B8A888", cName:"Tan",        cat:"Bottoms",    s:["spring","summer"],         desc:"Effortless flow",    style:"elegant",  f:50 },
  { id:48, label:"Sequin Midi Skirt",   c:"#D4AF37", cName:"Gold",       cat:"Bottoms",    s:["autumn","winter"],         desc:"Evening sparkle",    style:"bold",     f:80 },
  { id:52, label:"A-Line Midi Skirt",   c:"#E0D8C8", cName:"Linen",      cat:"Bottoms",    s:["spring","summer"],         desc:"Soft & structured",  style:"elegant",  f:50 },
  // DRESSES
  { id:12, label:"Silk Midi Dress",     c:"#C4956A", cName:"Gold",       cat:"Dresses",    s:["summer","spring"],         desc:"Effortless luxury",  style:"elegant",  f:70 },
  { id:13, label:"Wrap Floral Dress",   c:"#E8A0A0", cName:"Blush",      cat:"Dresses",    s:["spring","summer"],         desc:"Romantic drape",     style:"feminine", f:55 },
  { id:14, label:"Black Evening Dress", c:"#1A1410", cName:"Black",      cat:"Dresses",    s:["all"],                     desc:"Timeless classic",   style:"formal",   f:90 },
  { id:15, label:"Knit Sweater Dress",  c:"#A08060", cName:"Mocha",      cat:"Dresses",    s:["autumn","winter"],         desc:"Cozy chic",          style:"casual",   f:35 },
  { id:42, label:"Maxi Floral Dress",   c:"#90B888", cName:"Sage",       cat:"Dresses",    s:["spring","summer"],         desc:"Garden romance",     style:"feminine", f:45 },
  { id:47, label:"Mini T-Shirt Dress",  c:"#888898", cName:"Lavender",   cat:"Dresses",    s:["summer","spring"],         desc:"Playful & easy",     style:"casual",   f:30 },
  { id:50, label:"Slip Midi Dress",     c:"#987868", cName:"Mocha",      cat:"Dresses",    s:["all"],                     desc:"Understated luxury", style:"minimal",  f:60 },
  { id:54, label:"Column Gown",         c:"#1A1410", cName:"Black",      cat:"Dresses",    s:["all"],                     desc:"Architectural grace", style:"formal",  f:95 },
  // OUTERWEAR
  { id:16, label:"Wool Blazer",         c:"#2A2420", cName:"Espresso",   cat:"Outerwear",  s:["all"],                     desc:"Structured power",   style:"formal",   f:80 },
  { id:17, label:"Denim Jacket",        c:"#6B7FA3", cName:"Denim",      cat:"Outerwear",  s:["spring","autumn"],         desc:"Casual cool",        style:"casual",   f:25 },
  { id:18, label:"Camel Coat",          c:"#C4956A", cName:"Camel",      cat:"Outerwear",  s:["autumn","winter"],         desc:"Heritage warmth",    style:"elegant",  f:65 },
  { id:19, label:"Leather Jacket",      c:"#3A3028", cName:"Brown",      cat:"Outerwear",  s:["autumn","winter"],         desc:"Edge & attitude",    style:"bold",     f:40 },
  { id:20, label:"Trench Coat",         c:"#D4C9A8", cName:"Sand",       cat:"Outerwear",  s:["spring","autumn"],         desc:"Parisian classic",   style:"elegant",  f:70 },
  { id:33, label:"Linen Blazer",        c:"#C8BFA8", cName:"Sand",       cat:"Outerwear",  s:["spring","summer"],         desc:"Relaxed structure",  style:"elegant",  f:60 },
  { id:35, label:"Velvet Blazer",       c:"#4A3060", cName:"Plum",       cat:"Outerwear",  s:["autumn","winter"],         desc:"Luxe evening edge",  style:"bold",     f:75 },
  { id:43, label:"Pinstripe Blazer",    c:"#3A3A4A", cName:"Charcoal",   cat:"Outerwear",  s:["all"],                     desc:"City authority",     style:"formal",   f:85 },
  { id:46, label:"Boucle Jacket",       c:"#D8D0C0", cName:"Ecru",       cat:"Outerwear",  s:["spring","autumn"],         desc:"Couture texture",    style:"elegant",  f:72 },
  { id:53, label:"Shacket",             c:"#8B7060", cName:"Cognac",     cat:"Outerwear",  s:["spring","autumn"],         desc:"Shirt-jacket hybrid", style:"casual",  f:32 },
  // SHOES
  { id:21, label:"White Sneakers",      c:"#F0EDE6", cName:"White",      cat:"Shoes",      s:["all"],                     desc:"Everyday staple",    style:"casual",   f:15 },
  { id:22, label:"Block Heel Boots",    c:"#2A2420", cName:"Black",      cat:"Shoes",      s:["autumn","winter"],         desc:"Grounded style",     style:"bold",     f:55 },
  { id:23, label:"Strappy Sandals",     c:"#C4956A", cName:"Tan",        cat:"Shoes",      s:["summer","spring"],         desc:"Sun-ready",          style:"feminine", f:45 },
  { id:24, label:"Leather Loafers",     c:"#8B6E52", cName:"Cognac",     cat:"Shoes",      s:["all"],                     desc:"Smart casual",       style:"minimal",  f:60 },
  { id:55, label:"Mules",               c:"#C4956A", cName:"Tan",        cat:"Shoes",      s:["spring","summer"],         desc:"Effortless slip-on", style:"elegant",  f:50 },
  { id:56, label:"White Ankle Boots",   c:"#F0EDE6", cName:"White",      cat:"Shoes",      s:["spring","autumn"],         desc:"Clean statement",    style:"minimal",  f:45 },
  { id:57, label:"Platform Loafers",    c:"#2A2420", cName:"Black",      cat:"Shoes",      s:["all"],                     desc:"Elevated classic",   style:"bold",     f:60 },
  { id:58, label:"Kitten Heels",        c:"#D4B8A0", cName:"Nude",       cat:"Shoes",      s:["all"],                     desc:"Polished & subtle",  style:"formal",   f:70 },
  { id:59, label:"Chunky Sneakers",     c:"#888898", cName:"Silver",     cat:"Shoes",      s:["all"],                     desc:"Street-luxe edge",   style:"bold",     f:20 },
  // BAGS
  { id:25, label:"Mini Crossbody Bag",  c:"#C4956A", cName:"Tan",        cat:"Bags",       s:["all"],                     desc:"Hands-free ease",    style:"casual",   f:35 },
  { id:26, label:"Structured Tote",     c:"#2A2420", cName:"Black",      cat:"Bags",       s:["all"],                     desc:"Work-ready",         style:"formal",   f:65 },
  { id:27, label:"Woven Straw Bag",     c:"#C8B88A", cName:"Natural",    cat:"Bags",       s:["summer","spring"],         desc:"Vacation mood",      style:"casual",   f:20 },
  { id:60, label:"Leather Belt Bag",    c:"#8B6E52", cName:"Cognac",     cat:"Bags",       s:["all"],                     desc:"On-trend utility",   style:"casual",   f:40 },
  { id:61, label:"Chain Shoulder Bag",  c:"#D4AF37", cName:"Gold",       cat:"Bags",       s:["autumn","winter"],         desc:"Evening essential",  style:"elegant",  f:72 },
  { id:62, label:"Canvas Tote",         c:"#E8E0D0", cName:"Ecru",       cat:"Bags",       s:["all"],                     desc:"Every day carry",    style:"minimal",  f:20 },
  // ACCESSORIES
  { id:28, label:"Silk Scarf",          c:"#E8A0A0", cName:"Blush",      cat:"Accessories",s:["all"],                     desc:"French touch",       style:"elegant",  f:50 },
  { id:29, label:"Gold Necklace",       c:"#D4AF37", cName:"Gold",       cat:"Accessories",s:["all"],                     desc:"Effortless glow",    style:"elegant",  f:55 },
  { id:30, label:"Wool Beret",          c:"#5A5550", cName:"Charcoal",   cat:"Accessories",s:["autumn","winter"],         desc:"Parisian flair",     style:"minimal",  f:40 },
  { id:31, label:"Sunglasses",          c:"#1A1410", cName:"Black",      cat:"Accessories",s:["summer","spring"],         desc:"Cool finish",        style:"bold",     f:30 },
  { id:63, label:"Pearl Earrings",      c:"#F0EDE6", cName:"Pearl",      cat:"Accessories",s:["all"],                     desc:"Quiet elegance",     style:"elegant",  f:55 },
  { id:64, label:"Leather Belt",        c:"#2A2420", cName:"Black",      cat:"Accessories",s:["all"],                     desc:"Sharp finish",       style:"formal",   f:60 },
  { id:65, label:"Statement Ring",      c:"#D4AF37", cName:"Gold",       cat:"Accessories",s:["all"],                     desc:"Bold punctuation",   style:"bold",     f:50 },
];
