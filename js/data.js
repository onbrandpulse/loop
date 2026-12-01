/* =========================================================
   LOOP · app data
   Everything shown in the app comes from here. To change
   text, stories, pieces, reviews or photos, edit this file.

   PHOTOS: put image files in assets/photos/ and write their
   path in the "photo" fields (e.g. "assets/photos/LP-001-after.jpg").
   While a photo is empty (""), the app shows an illustration instead.
   ========================================================= */

/* ---------- Photos from Unsplash (free to use) ----------
   unsplash("photo-...") builds a resized image link.
   Credits are listed in PHOTO_CREDITS below and shown in the app. */
const unsplash = (id, w = 800) => `https://images.unsplash.com/${id}?w=${w}&q=70&auto=format&fit=crop`;

/* ---------- Impact per garment type ----------
   Estimated water and CO2 needed to PRODUCE an equivalent
   new garment (what is avoided by reusing).
   ⚠️ Approximate values: confirm with the group's sources
   before the final presentation. */
const IMPACT = {
  tshirt:  { name: "T-shirt",  water: 2700, co2: 6,  photo: unsplash("photo-1581655353564-df123a1eb820"), source: "WWF (2,700 L per cotton T-shirt)" },
  jeans:   { name: "Jeans",    water: 7500, co2: 33, photo: unsplash("photo-1542272604-787c3835535d"), source: "UNEP (7,500 L); Levi's 501 LCA (33 kg CO₂)" },
  shirt:   { name: "Shirt",    water: 2500, co2: 6,  photo: unsplash("photo-1611312449412-6cefac5dc3e4"), source: "Estimate based on WWF (cotton)" },
  sweater: { name: "Sweater",  water: 3000, co2: 15, photo: unsplash("photo-1641642231157-0849081598a2"), source: "Estimate (wool / blend)" },
  jacket:  { name: "Jacket",   water: 6000, co2: 25, photo: unsplash("photo-1611312449408-fcece27cdbb7"), source: "Estimate based on jeans (denim)" },
  dress:   { name: "Dress",    water: 3500, co2: 12, photo: unsplash("photo-1544586947-3e09d1a036f1"), source: "Estimate (cotton / polyester)" },
  trousers:{ name: "Trousers", water: 3000, co2: 15, photo: unsplash("photo-1789110853687-71692f0e86be"), source: "Estimate (cotton / blend)" },
};

const SOURCES = [
  "Ellen MacArthur Foundation (2017). A New Textiles Economy.",
  "WWF (2013). The impact of a cotton T-shirt.",
  "UNEP (2019). Sustainable fashion and water.",
  "Levi Strauss & Co. (2015). The Life Cycle of a Jean.",
  "EEA (2025). Textiles and the environment in Europe.",
];

/* ---------- Fabrics ---------- */
const FABRICS = {
  denim:  { name: "Denim" },
  cotton: { name: "Cotton" },
  flannel:{ name: "Flannel" },
  wool:   { name: "Wool / knit" },
  linen:  { name: "Linen" },
  silk:   { name: "Satin / silk" },
};

/* ---------- Photos of finished product types ----------
   Used in "Transform" to show what each idea looks like. */
const PRODUCT_PHOTOS = {
  tote:      unsplash("photo-1617636521236-db69104aa220"),
  sleeve:    unsplash("photo-1461631387793-e0518e286a61"),
  pouch:     unsplash("photo-1765384313799-38849bb19d7a"),
  skirt:     unsplash("photo-1743356914615-66062f1850e6"),
  shorts:    unsplash("photo-1585145197082-dba095ba01ab"),
  top:       unsplash("photo-1588186941286-724357304676"),
  scrunchie: unsplash("photo-1788079961873-e1663ddf5ec0"),
  cushion:   unsplash("photo-1575277340599-43db25b63b6f"),
  apron:     unsplash("photo-1786114389229-9f74a1985e01"),
  jacket:    unsplash("photo-1741941171881-40832346c7fe"),
  beanie:    unsplash("photo-1544967919-44c1ef2f9e7a"),
  backpack:  unsplash("photo-1602845860431-35374f24f48d"),
};

/* ---------- Journey stages of a garment ---------- */
const STAGES = [
  { id: "donated",  name: "Donated",            text: "Dropped off at a LOOP point" },
  { id: "checked",  name: "Checked & cleaned",  text: "Deep clean and quality check" },
  { id: "designed", name: "Designed",           text: "Our team decides its new form" },
  { id: "sewn",     name: "Made",               text: "Cut and sewn by hand" },
  { id: "ready",    name: "New life",           text: "Ready, with its Memory Passport" },
];

/* ---------- LOOP pieces (gallery + Memory Passport) ----------
   Each piece has a code (e.g. LP-001). The piece's QR code
   opens its Memory Passport directly. */
const PIECES = [
  {
    id: "LP-001",
    name: "Blue Memory Tote",
    category: "bags",
    product: "tote",
    fabric: "denim",
    original: { type: "jeans", description: "Levi's 501 jeans from 1998" },
    photos: { before: "assets/photos/LP-001-before.jpg", after: "assets/photos/LP-001-after.jpg" },
    owners: [
      { name: "Marta", place: "Porto", years: "1998 – 2014",
        story: "I bought them with my first paycheck. I wore them to every concert that summer and to my first job interview, even though my mum said you don't go to the office in jeans." },
      { name: "Tomás", place: "Lisbon", years: "2014 – 2026",
        story: "They were my mum's. I kept them when I left for university and wore them until the knee gave up. I didn't want to throw them away: they hold too many stories." },
    ],
    dates: ["12 Sep 2026", "15 Sep 2026", "20 Sep 2026", "2 Oct 2026", "6 Oct 2026"],
  },
  {
    id: "LP-002",
    name: "Grandma Rosa Laptop Sleeve",
    category: "accessories",
    product: "sleeve",
    fabric: "wool",
    original: { type: "sweater", description: "Hand-knitted wool sweater" },
    photos: { before: "", after: "assets/photos/LP-002-after.jpg" },
    owners: [
      { name: "Rosa", place: "Braga", years: "1985 – 2026",
        story: "I knitted it one winter for my husband, with wool I bought at the fair. He's gone now, but I like to think it will keep something important warm for someone young." },
    ],
    dates: ["3 Sep 2026", "5 Sep 2026", "11 Sep 2026", "24 Sep 2026", "28 Sep 2026"],
  },
  {
    id: "LP-003",
    name: "Three Winters Jacket",
    category: "clothing",
    product: "jacket",
    fabric: "flannel",
    original: { type: "shirt", description: "Three flannel shirts from different owners" },
    photos: { before: "assets/photos/LP-003-before.jpg", after: "assets/photos/LP-003-after.jpg" },
    owners: [
      { name: "Inês", place: "Coimbra", years: "2016 – 2025",
        story: "It was my study-afternoons shirt. It smelled of coffee and library." },
      { name: "João", place: "Lisbon", years: "2019 – 2026",
        story: "My brother gave it to me before he moved to London. It was huge on me, but I never wanted to let it go." },
      { name: "Clara", place: "Aveiro", years: "2020 – 2026",
        story: "I wore it at my first summer camp as a counsellor. It has a marshmallow stain that never came out." },
    ],
    dates: ["1 Aug 2026", "4 Aug 2026", "10 Aug 2026", "1 Sep 2026", "9 Sep 2026"],
  },
  {
    id: "LP-004",
    name: "Summer Linen Pouch",
    category: "accessories",
    product: "pouch",
    fabric: "linen",
    original: { type: "shirt", description: "Holiday linen shirt" },
    photos: { before: "assets/photos/LP-004-before.jpg", after: "assets/photos/LP-004-after.jpg" },
    owners: [
      { name: "Samuel", place: "Faro", years: "2021 – 2026",
        story: "I bought it for my best friend's wedding on the beach. I danced so much the shoulder seam ripped. Totally worth it." },
    ],
    dates: ["20 Oct 2026", "22 Oct 2026", "25 Oct 2026", "30 Oct 2026", "2 Nov 2026"],
  },
  {
    id: "LP-005",
    name: "Route 66 Skirt",
    category: "clothing",
    product: "skirt",
    fabric: "denim",
    original: { type: "jeans", description: "Straight jeans with patches" },
    photos: { before: "", after: "" },
    owners: [
      { name: "Larissa", place: "Lisbon", years: "2018 – 2026",
        story: "Every patch is a trip: the wave is from Ericeira, the cactus from a flea market in Madrid. They didn't fit anymore, but the patches deserved to keep travelling." },
    ],
    dates: ["5 Oct 2026", "7 Oct 2026", "12 Oct 2026", "21 Oct 2026", "25 Oct 2026"],
  },
  {
    id: "LP-006",
    name: "Last Party Top",
    category: "clothing",
    product: "top",
    fabric: "silk",
    original: { type: "dress", description: "Graduation dress" },
    photos: { before: "", after: "" },
    owners: [
      { name: "Yara", place: "Lisbon", years: "2023 – 2026",
        story: "I wore it only once: my high school graduation. It was a shame to leave it hanging in the wardrobe forever." },
    ],
    dates: ["10 Nov 2026", "12 Nov 2026", "16 Nov 2026", "", ""],
    inProgress: true,
  },
];

/* ---------- Transformation ideas ("Transform" feature) ----------
   Simulated: these ideas are shown based on the garment type.
   difficulty: 1 easy · 2 medium · 3 advanced */
const IDEAS = {
  tshirt: [
    { product: "tote",      name: "No-sew tote bag", text: "Cut off the sleeves and collar and knot the bottom. Done in minutes.", difficulty: 1, time: "20 min", featured: true },
    { product: "scrunchie", name: "Scrunchies",      text: "One T-shirt makes 4 or 5 scrunchies.", difficulty: 1, time: "30 min" },
    { product: "top",       name: "Crop top",        text: "A new length and crossed straps.", difficulty: 2, time: "1 h" },
    { product: "cushion",   name: "Cushion cover",   text: "Perfect if the T-shirt has a print you love.", difficulty: 2, time: "1 h" },
  ],
  jeans: [
    { product: "tote",   name: "Denim tote bag",  text: "The most requested piece in our surveys (46%). Tough enough for every day.", difficulty: 2, time: "2 h", featured: true },
    { product: "sleeve", name: "Laptop sleeve",   text: "Denim protects really well. With a padded lining.", difficulty: 2, time: "2 h" },
    { product: "skirt",  name: "Skirt",           text: "We open the inseam and add a triangle panel.", difficulty: 2, time: "2 h 30 min" },
    { product: "shorts", name: "Shorts",          text: "The simplest: cut, fold and finish.", difficulty: 1, time: "40 min" },
    { product: "pouch",  name: "Pouch",           text: "Uses the back pockets as a detail.", difficulty: 1, time: "1 h" },
    { product: "apron",  name: "Apron",           text: "For the kitchen, workshop or ceramics.", difficulty: 2, time: "2 h" },
  ],
  shirt: [
    { product: "top",       name: "Tie-front top",      text: "The sleeves become tie straps.", difficulty: 2, time: "1 h 30 min", featured: true },
    { product: "pouch",     name: "Pouch",              text: "The original buttons become the closure.", difficulty: 1, time: "45 min" },
    { product: "scrunchie", name: "Scrunchies",         text: "Perfect for checked or striped fabrics.", difficulty: 1, time: "30 min" },
    { product: "jacket",    name: "Patchwork jacket",   text: "Combined with other donated shirts.", difficulty: 3, time: "6 h" },
  ],
  sweater: [
    { product: "sleeve",  name: "Padded laptop sleeve", text: "Wool is natural padding.", difficulty: 2, time: "1 h 30 min", featured: true },
    { product: "beanie",  name: "Beanie",               text: "The sweater's cuff becomes the beanie's brim.", difficulty: 1, time: "45 min" },
    { product: "cushion", name: "Cushion cover",        text: "Warm and full of texture.", difficulty: 1, time: "1 h" },
    { product: "top",     name: "Vest",                 text: "Sleeveless, to wear over shirts.", difficulty: 2, time: "1 h 30 min" },
  ],
  jacket: [
    { product: "jacket",   name: "Refreshed jacket", text: "Patches, embroidery and new buttons.", difficulty: 2, time: "3 h", featured: true },
    { product: "backpack", name: "Backpack",         text: "The back of the jacket becomes the front.", difficulty: 3, time: "5 h" },
    { product: "sleeve",   name: "Laptop sleeve",    text: "With the original pocket on the front.", difficulty: 2, time: "2 h" },
  ],
  dress: [
    { product: "top",       name: "Top",              text: "The upper part with a new length.", difficulty: 2, time: "1 h 30 min", featured: true },
    { product: "skirt",     name: "Skirt",            text: "The lower part with an elastic waist.", difficulty: 2, time: "1 h 30 min" },
    { product: "pouch",     name: "Drawstring bag",   text: "For jewellery, make-up or gifts.", difficulty: 1, time: "40 min" },
    { product: "scrunchie", name: "Scrunchies",       text: "Shiny fabrics look beautiful.", difficulty: 1, time: "30 min" },
  ],
  trousers: [
    { product: "shorts", name: "Shorts", text: "A new length with a hem.", difficulty: 1, time: "40 min", featured: true },
    { product: "tote",   name: "Bag",    text: "The legs give two large panels.", difficulty: 2, time: "2 h" },
    { product: "pouch",  name: "Pouch",  text: "Quick and useful.", difficulty: 1, time: "45 min" },
  ],
};

/* ---------- Example reviews ----------
   ⚠️ These are examples. Replace them with real reviews
   (classmates, survey participants, pilot test). */
const REVIEWS = [
  { name: "Filipa", stars: 5, date: "Nov 2026", piece: "LP-001",
    text: "I scanned the QR and read Marta and Tomás's story. Now it's not just a bag, it's my favourite bag." },
  { name: "Eray", stars: 5, date: "Nov 2026", piece: "LP-003",
    text: "The quality surprised me. It doesn't look second-hand at all: it's perfect and smells brand new." },
  { name: "Maryna", stars: 4, date: "Oct 2026", piece: "LP-002",
    text: "I love the sleeve. I'd give it 5 stars if there were more colours to choose from." },
  { name: "Sofia", stars: 5, date: "Oct 2026", piece: null,
    text: "I donated jeans I didn't dare throw away and followed the whole process in the app. Very transparent." },
  { name: "Diego", stars: 4, date: "Sep 2026", piece: "LP-004",
    text: "The pouch is small but really well made. The beach wedding story made me smile." },
];

/* ---------- LOOP drop-off points ---------- */
const POINTS = [
  { name: "LOOP Point · Campus", text: "Main entrance of the university" },
];

/* ---------- Photo credits (Unsplash) ---------- */
const PHOTO_CREDITS = [
  "uyk", "mnzoutfits", "smokthebikini", "allthestories", "seitamaaphotography", "enginakyurt",
  "bryandijkh", "leecampbell", "brett_jordan", "yanlo", "laurachouette", "karliszalans",
  "awesomesauce_creative", "tommaomaoer", "lacrafter", "adamhornyak",
];
