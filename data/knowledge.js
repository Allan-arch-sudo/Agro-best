// Kenya-specific agricultural knowledge base.
// Costs are approximate retail prices in Kenyan Shillings (KES) and will vary
// by region, season, and supplier. Yields and revenue are typical ranges for
// well-managed smallholder farms.

const crops = {
  maize: {
    name: "Maize",
    summary: "Kenya's staple. Best in long rains (March–July) in zones like Trans Nzoia, Uasin Gishu, Nakuru, Bungoma. Choose hybrid variety based on altitude.",
    varieties: [
      { name: "DK 8031", zone: "High altitude (1500–2100m)", maturity: "5–6 months", supplier: "Kenya Seed / Monsanto" },
      { name: "H614", zone: "High altitude", maturity: "6 months", supplier: "Kenya Seed Co" },
      { name: "DH04", zone: "Medium altitude", maturity: "4 months", supplier: "KALRO" },
      { name: "WH505", zone: "Low altitude / dry", maturity: "3.5 months", supplier: "Western Seed" }
    ],
    procedure: [
      { step: 1, title: "Land preparation", timing: "1–2 months before planting (Jan–Feb)", details: "Plough deeply (20–30 cm). Harrow to fine tilth. Apply 4–6 tonnes/acre of well-decomposed manure if available. Test soil pH; apply lime if below 5.5 (≈250 kg/acre)." },
      { step: 2, title: "Planting", timing: "Onset of long rains (mid March – early April)", details: "Spacing 75 cm × 25 cm (one seed per hole) or 75 cm × 50 cm (two seeds). Plant 2 seeds 5 cm deep. Apply DAP fertilizer at 50 kg/acre at planting (one bottle-cap per hole). Population target ≈ 20,000–22,000 plants/acre." },
      { step: 3, title: "First weeding & top dressing", timing: "3–4 weeks after emergence", details: "Hand-weed or apply post-emergence herbicide. Top-dress with CAN at 50 kg/acre when knee-high. Earth up around stems." },
      { step: 4, title: "Second top dressing", timing: "8–10 weeks (tasseling)", details: "Apply Urea or CAN at 50 kg/acre. Watch for fall armyworm — scout weekly, treat with approved insecticide if 20% of plants show damage." },
      { step: 5, title: "Pest & disease control", timing: "Throughout growth", details: "Fall armyworm (FAW): pheromone traps + Coragen / Belt or push-pull intercropping with Desmodium. Maize Lethal Necrosis: use certified seed, control thrips. Stalk borer: granular insecticide in funnel." },
      { step: 6, title: "Harvest & post-harvest", timing: "5–6 months (cobs dry, husks brown)", details: "Harvest when grain moisture ≈ 18%. Sun-dry to 13.5% before shelling. Store in hermetic bags (PICS / GrainPro) or treat with Actellic dust to prevent weevils & aflatoxin." }
    ],
    costsPerAcre: [
      { name: "Hybrid maize seed (DK 8031, 10 kg)", quantity: "10 kg", unitPrice: 600, total: 6000, supplier: "Kenya Seed agrovets" },
      { name: "DAP fertilizer (planting)", quantity: "50 kg (1 bag)", unitPrice: 6500, total: 6500, supplier: "Yara, Mavuno, MEA" },
      { name: "CAN fertilizer (top dress 1)", quantity: "50 kg (1 bag)", unitPrice: 4500, total: 4500, supplier: "Mavuno, Yara" },
      { name: "Urea / CAN (top dress 2)", quantity: "50 kg (1 bag)", unitPrice: 4800, total: 4800, supplier: "Local agrovet" },
      { name: "Glyphosate (pre-plant clear)", quantity: "2 L", unitPrice: 800, total: 1600, supplier: "Roundup, Weedall, Twiga" },
      { name: "2,4-D Amine (post-emergence)", quantity: "1 L", unitPrice: 600, total: 600, supplier: "Twiga, Osho" },
      { name: "Coragen / FAW control", quantity: "100 ml", unitPrice: 1200, total: 1200, supplier: "FMC, Bayer agrovets" },
      { name: "Land prep (ploughing + harrowing)", quantity: "1 acre", unitPrice: 4500, total: 4500, supplier: "Local tractor hire" },
      { name: "Planting labour", quantity: "5 man-days", unitPrice: 400, total: 2000, supplier: "Casual labour" },
      { name: "Weeding labour", quantity: "10 man-days", unitPrice: 400, total: 4000, supplier: "Casual labour" },
      { name: "Harvest & shelling", quantity: "Lump sum", unitPrice: 3500, total: 3500, supplier: "Casual + service" },
      { name: "Storage bags (PICS hermetic)", quantity: "20 bags", unitPrice: 250, total: 5000, supplier: "Bell Industries / agrovet" }
    ],
    yield: { low: 25, high: 40, unit: "90-kg bags per acre", note: "Well-managed plots in high-potential zones can reach 40+ bags." },
    marketPrice: { low: 3000, high: 4500, unit: "per 90-kg bag" },
    modernTips: [
      "Adopt Push-Pull: intercrop with Desmodium and plant Napier grass borders to repel stem borers and trap fall armyworm — proven by ICIPE.",
      "Use a seed planter or jab planter to maintain spacing and reduce labour by 60%.",
      "Apply soil-test-based fertilizer through Cropnuts or KALRO labs (≈ KSh 2,000) instead of blanket DAP.",
      "Conservation tillage (minimum till + mulch) reduces soil erosion and saves 30% on land-prep cost.",
      "Use weather-indexed crop insurance via ACRE Africa or Pula to cover drought losses."
    ],
    localAlternatives: [
      "Manure (cow / goat / poultry) can replace 50% of DAP if applied at 4 tonnes/acre — costs only transport.",
      "Wood ash supplies potassium and lifts pH on acidic soils — free from kitchen.",
      "Ash + neem leaf extract sprays can suppress aphids and reduce insecticide cost.",
      "Mucuna or Dolichos rotation fixes nitrogen and cuts CAN by 30% the next season."
    ],
    farmerAdvice: [
      "⚠️ Aflatoxin can kill — dry maize to ≤13.5% moisture, store in hermetic PICS bags, and apply Aflasafe at flowering to cut contamination by 80–90%.",
      "Never recycle hybrid seed (DK 8031, H614, etc.) — second-generation yields drop 40–60%. Always buy KEPHIS-certified.",
      "Counterfeit fertilizer is widespread — buy from registered dealers, check for holographic seals on the bag.",
      "Insure against drought via ACRE Africa or Pula (KSh 350–500 per acre) — automatic payouts in dry years.",
      "Plan storage BEFORE you harvest. Without hermetic bags, expect 20–30% post-harvest losses to weevils and rot."
    ],
    marketing: {
      channels: [
        { name: "NCPB (National Cereals and Produce Board)", type: "Government buyer", bestFor: "Dry maize ≥ 50 bags at moisture ≤13.5%", contact: "0709 891 000 — nearest depot (Eldoret, Kitale, Nakuru, Bungoma, Kisumu)", notes: "Pays gazetted minimum support price. Strict moisture & quality grading. Slow but reliable payment." },
        { name: "Cereal millers (Capwell, Unga, Pembe, Maisha Millers)", type: "Private processors", bestFor: "Volume sales & contract farming", contact: "Through co-ops or direct miller agronomists", notes: "Often pay above-market for assured quality. Aflatoxin-tested grain commands a clear premium." },
        { name: "Wakulima Market & regional cereal hubs", type: "Wholesale spot market", bestFor: "Smaller lots, immediate cash", contact: "Nairobi (Wakulima/Marikiti), Eldoret, Nakuru, Kibuye (Kisumu), Kitale", notes: "Trade daily 4–10 AM. Deal direct with retailers; brokers strip 10–20% margin." },
        { name: "Schools, hospitals, prisons & WFP", type: "Institutional buyers", bestFor: "Group/co-op sales 100+ bags", contact: "Sub-county supplies office; register on IFMIS supplier portal; AGRA Patient Procurement (P4P)", notes: "Stable monthly demand. Slow payment but predictable; works best through a registered cooperative." }
      ],
      tips: [
        "Track current prices daily on AMIS Kenya (amis.co.ke) or M-Farm SMS short-code 4040 — middlemen exploit info gaps.",
        "Maize prices peak Jan–April (lean season) and dip Aug–Oct after harvest — store properly and sell off-peak for 30–50% more.",
        "Group with 5–10 neighbours to bulk 100+ bags — guarantees volume and lifts price 10–20%.",
        "Sell aflatoxin-tested grain to baby-food and feed companies (Promasidor, Sigma) for KSh 200–500/bag premium."
      ]
    }
  },

  beans: {
    name: "Beans (common bean / maharagwe)",
    summary: "Short-season legume (60–90 days). Plant during both rainy seasons. Popular varieties: Rosecoco (GLP-2), Mwitemania, Wairimu, KK 8, KK 15. Often intercropped with maize.",
    varieties: [
      { name: "Rosecoco (GLP-2)", zone: "Most zones, 1200–2100m", maturity: "75–90 days", supplier: "Kenya Seed / KALRO" },
      { name: "KAT B1 / KAT B9", zone: "Drier zones (Eastern)", maturity: "65–75 days", supplier: "KALRO Katumani" },
      { name: "Mwitemania", zone: "Central, Rift Valley", maturity: "80–90 days", supplier: "Local agrovets" }
    ],
    procedure: [
      { step: 1, title: "Land preparation", timing: "Before rains", details: "Fine tilth, free of perennial weeds. Beans dislike waterlogging — choose well-drained loam." },
      { step: 2, title: "Planting", timing: "First week of rains", details: "Spacing 45 cm × 15 cm pure stand (≈ 30 kg seed/acre) or 60 cm × 20 cm in maize intercrop. Apply DAP at 50 kg/acre. Inoculate seed with Rhizobium (BIOFIX) where possible." },
      { step: 3, title: "Weeding", timing: "2 and 5 weeks after emergence", details: "Two shallow weedings. Avoid weeding when foliage is wet (spreads bean rust)." },
      { step: 4, title: "Pest control", timing: "Flowering & podding", details: "Spray for bean fly at emergence. Aphids & thrips: dimethoate or neem extract. Bean rust & angular leaf spot: copper-based fungicide." },
      { step: 5, title: "Harvest", timing: "Pods dry & rattling", details: "Uproot whole plants, sun-dry on tarpaulin for 3–5 days, thresh with sticks or beater. Winnow and store in hermetic bags with Actellic super." }
    ],
    costsPerAcre: [
      { name: "Certified bean seed (Rosecoco)", quantity: "30 kg", unitPrice: 180, total: 5400, supplier: "Kenya Seed agrovets" },
      { name: "DAP fertilizer", quantity: "50 kg", unitPrice: 6500, total: 6500, supplier: "Local agrovet" },
      { name: "Rhizobium (BIOFIX)", quantity: "1 sachet", unitPrice: 350, total: 350, supplier: "MEA / University of Nairobi" },
      { name: "Glyphosate pre-plant", quantity: "1 L", unitPrice: 800, total: 800, supplier: "Twiga / Osho" },
      { name: "Insecticide (dimethoate)", quantity: "500 ml", unitPrice: 700, total: 700, supplier: "Local agrovet" },
      { name: "Copper fungicide", quantity: "500 g", unitPrice: 850, total: 850, supplier: "Osho / Bayer" },
      { name: "Land prep", quantity: "1 acre", unitPrice: 4000, total: 4000, supplier: "Tractor hire" },
      { name: "Planting + weeding labour", quantity: "12 man-days", unitPrice: 400, total: 4800, supplier: "Casual labour" },
      { name: "Harvest, threshing", quantity: "Lump sum", unitPrice: 3000, total: 3000, supplier: "Casual" }
    ],
    yield: { low: 6, high: 10, unit: "90-kg bags per acre" },
    marketPrice: { low: 9000, high: 14000, unit: "per 90-kg bag" },
    modernTips: [
      "Always inoculate with Rhizobium — free nitrogen, +20% yield, costs KSh 350/acre.",
      "Plant climbing varieties (e.g. KK 15) on stakes for double the yield in small plots.",
      "Use raised beds in heavy-rain areas to prevent root rot.",
      "Time planting so flowering avoids the heaviest rain (reduces flower abortion)."
    ],
    localAlternatives: [
      "Wood ash dusted on young plants repels bean fly cheaply.",
      "Tithonia (Mexican sunflower) leaf compost: 4 t/acre supplies N, P, K.",
      "Push-pull strips with Desmodium suppress weeds in beans too."
    ],
    farmerAdvice: [
      "⚠️ Bean weevil destroys ~30% of stored beans yearly — use hermetic bags or Actellic Super dust at storage.",
      "Don't weed beans when foliage is wet — water droplets carry bean rust spores across the whole field.",
      "Always inoculate seed with Rhizobium BIOFIX (KSh 350/acre) — adds free nitrogen and lifts yield 20%. No excuse to skip.",
      "Beans hate waterlogging — never plant in low spots or heavy clay; choose well-drained loam."
    ],
    marketing: {
      channels: [
        { name: "NCPB", type: "Government buyer", bestFor: "Dry, sorted, single-variety beans", contact: "Nearest NCPB depot", notes: "Buys when there is a published gazette notice. Quality and uniformity matter." },
        { name: "Wakulima, Karatina, Kibuye, Kongowea markets", type: "Wholesale markets", bestFor: "Mixed and graded beans, cash sales", contact: "Direct to wholesalers; arrive 4–6 AM", notes: "Best price for clean, single-variety bags." },
        { name: "Schools, prisons, hospitals, NGO feeding", type: "Institutional buyers", bestFor: "Steady monthly orders", contact: "Sub-county supplies; WFP via cooperatives", notes: "Reliable demand, especially for Rosecoco and Mwitemania." },
        { name: "Promasidor, Trufoods, Bidco, Greenforest Foods", type: "Processors / packagers", bestFor: "Branded canned & packaged beans", contact: "Through cooperatives", notes: "Want consistent variety, sorted, low-defect product. Premium pricing." }
      ],
      tips: [
        "Single-variety bags fetch 20–30% more than mixed bags — sort before sale.",
        "Beans demand is steady year-round but prices peak Mar–May and Sept–Nov before new harvests arrive.",
        "Add value by repackaging into 1 kg & 2 kg branded packs for supermarkets — 50–80% retail premium.",
        "Stay in touch with co-op aggregators who consolidate small lots for processors and exporters."
      ]
    }
  },

  tomatoes: {
    name: "Tomatoes",
    summary: "High-value vegetable. Greenhouse or open-field. Open-field common varieties: Cal-J, Rio Grande, Anna F1, Kilele F1. Needs intensive pest management.",
    varieties: [
      { name: "Anna F1", zone: "Open field, most zones", maturity: "75 days", supplier: "Syngenta / Royal Seed" },
      { name: "Kilele F1", zone: "Open field, bacterial wilt resistant", maturity: "75–80 days", supplier: "Syngenta" },
      { name: "Cal-J", zone: "Open field, processing", maturity: "75 days", supplier: "Royal Seed / Simlaw" }
    ],
    procedure: [
      { step: 1, title: "Nursery", timing: "4–6 weeks before transplant", details: "Sow on raised bed or trays in sterile media. 10 g seed per acre. Water lightly twice daily; harden off in week 5." },
      { step: 2, title: "Land prep & transplanting", timing: "Seedlings 15 cm with 4–5 true leaves", details: "Spacing 60 cm × 45 cm (≈ 12,000 plants/acre). Apply 2 handfuls compost + 1 tablespoon DAP per hole. Transplant in late afternoon, water immediately." },
      { step: 3, title: "Staking & training", timing: "3 weeks after transplant", details: "Stake with sisal twine on a trellis. Prune to 1–2 stems for indeterminate varieties; remove side shoots weekly." },
      { step: 4, title: "Fertigation / fertilization", timing: "Weekly", details: "CAN top-dress at week 3 (50 kg/acre). NPK 17:17:17 at flowering. Calcium nitrate at fruiting to prevent blossom-end rot." },
      { step: 5, title: "Pest & disease control", timing: "Throughout", details: "Tuta absoluta: pheromone traps + Coragen / Tracer rotation. Whitefly: yellow sticky traps + Imidacloprid. Late blight: Ridomil Gold preventive every 10 days during cool/wet weather. Bacterial wilt: rotate, use resistant varieties." },
      { step: 6, title: "Harvest", timing: "From day 70, every 2–3 days for 6–10 weeks", details: "Pick at breaker stage for distant markets, full red for local. Handle gently — do not bruise. Grade and pack in 25 kg crates." }
    ],
    costsPerAcre: [
      { name: "Seed (Anna F1, 50 g)", quantity: "50 g", unitPrice: 9000, total: 9000, supplier: "Syngenta / Royal" },
      { name: "DAP planting", quantity: "100 kg", unitPrice: 130, total: 13000, supplier: "Yara / Mavuno" },
      { name: "CAN top-dress", quantity: "100 kg", unitPrice: 90, total: 9000, supplier: "Local agrovet" },
      { name: "NPK 17:17:17", quantity: "100 kg", unitPrice: 110, total: 11000, supplier: "Yara" },
      { name: "Calcium nitrate", quantity: "25 kg", unitPrice: 130, total: 3250, supplier: "Local agrovet" },
      { name: "Pesticides (Tuta, blight, etc.)", quantity: "Programme", unitPrice: 25000, total: 25000, supplier: "Syngenta, Bayer, FMC" },
      { name: "Stakes & sisal twine", quantity: "12000 stakes", unitPrice: 5, total: 60000, supplier: "Local hardware" },
      { name: "Drip kit (1 acre)", quantity: "1 set", unitPrice: 45000, total: 45000, supplier: "Amiran, SunCulture (re-usable 3 seasons)" },
      { name: "Land prep & beds", quantity: "1 acre", unitPrice: 6000, total: 6000, supplier: "Tractor + casual" },
      { name: "Labour (transplant–harvest)", quantity: "60 man-days", unitPrice: 400, total: 24000, supplier: "Casual labour" }
    ],
    yield: { low: 15000, high: 25000, unit: "kg per acre (open-field)", note: "Greenhouse on 8×30 m can yield 4,000–6,000 kg per cycle." },
    marketPrice: { low: 30, high: 80, unit: "per kg (varies seasonally)" },
    modernTips: [
      "Use drip irrigation + mulch — cuts water use 40% and weed pressure dramatically.",
      "Rotate Tuta absoluta sprays (Coragen → Tracer → Match) to avoid resistance.",
      "Soil-solarize beds with clear polythene for 6 weeks to kill bacterial wilt and nematodes.",
      "Grade fruits by size & ripeness for premium prices to supermarkets / hotels."
    ],
    localAlternatives: [
      "Wood ash + soap solution sprays suppress aphids and red spider mite.",
      "Marigold (Tagetes) borders repel nematodes naturally.",
      "Compost tea fortnightly reduces synthetic fertilizer needs."
    ],
    farmerAdvice: [
      "⚠️ Bacterial wilt is fatal and persists in soil 3–5 years — rotate to a clean field, or use resistant varieties (Kilele F1).",
      "Lock in your market BEFORE planting. Flooded markets crash to KSh 20/kg — you can lose your whole investment.",
      "Don't skip preventive Ridomil/Mancozeb sprays — late blight wipes out whole fields within days in cool wet weather.",
      "Drip + plastic mulch is not optional for serious tomato production — pays back in one cycle through yield + fewer sprays.",
      "Stagger plantings every 2–3 weeks so a single weather event or price crash doesn't ruin you."
    ],
    marketing: {
      channels: [
        { name: "Twiga Foods", type: "B2B fresh-produce app", bestFor: "Daily aggregation, vendors in Nairobi/Mombasa/Kisumu", contact: "Twiga Foods app or twigafoods.com — register as supplier", notes: "Pays per delivery. Quality consistency required. Good for steady volumes." },
        { name: "Wakulima & Marikiti markets", type: "Wholesale markets", bestFor: "Crates of grade-1 ripe & breaker-stage tomatoes", contact: "Nairobi Wakulima (4 AM), Marikiti, Karatina (Mt Kenya), Kongowea (Coast)", notes: "Prices set hourly by supply. Be there early; protect from sun." },
        { name: "Hotels, restaurants & supermarkets", type: "Direct premium buyers", bestFor: "Sorted Class 1 fruit, twice-weekly deliveries", contact: "Carrefour, Naivas, Quickmart, Cleanshelf supplier portals; hotel procurement officers", notes: "Need quality + reliability. Pay 20–40% more than wholesale, on terms." },
        { name: "Trufoods, Njoro Canning, Sunny Processors", type: "Tomato processors", bestFor: "Industrial-grade fruit, paste & sauce", contact: "Direct to procurement, often through cooperatives", notes: "Lower price/kg but takes large volumes including B-grade fruit." }
      ],
      tips: [
        "Tomato prices double Dec–Feb and June–Aug (dry seasons, low supply) — time for these windows with greenhouse or irrigation.",
        "Lock supply contracts with 2–3 buyers BEFORE planting; spot markets crash without warning.",
        "Pick at breaker stage for distant buyers, full red for local — extends shelf life and reduces rejects.",
        "Use 25 kg ventilated crates instead of woven baskets — bruising losses drop from 15% to under 5%.",
        "Brand the box (your name, county, batch number) — supermarkets pay premium for traceable produce."
      ]
    }
  },

  kale: {
    name: "Kale (Sukuma Wiki)",
    summary: "Most popular leafy vegetable. Very fast cash returns: harvesting starts 6–8 weeks after transplant and continues for 4–6 months.",
    varieties: [
      { name: "Collards (Mfumu)", zone: "All zones", maturity: "60 days to first pick", supplier: "Simlaw / Kenya Seed" },
      { name: "Thousand-headed", zone: "Highlands, cool", maturity: "60 days", supplier: "Simlaw" }
    ],
    procedure: [
      { step: 1, title: "Nursery", timing: "4 weeks before transplant", details: "Sow 100 g seed per acre on raised beds. Water gently, shade from harsh sun for first week." },
      { step: 2, title: "Transplanting", timing: "Seedlings 10–15 cm", details: "Spacing 60 cm × 45 cm. Apply 1 handful compost + tablespoon DAP per hole. Transplant evening, water-in." },
      { step: 3, title: "Weeding & top-dress", timing: "3 weeks after transplant", details: "Shallow weed; top-dress with CAN at 50 kg/acre. Repeat after every 2 harvests." },
      { step: 4, title: "Pest control", timing: "Weekly scouting", details: "Aphids: dimethoate or pyrethrum. Diamondback moth: rotate Bt + Coragen. Avoid spraying within 7 days of harvest." },
      { step: 5, title: "Harvest", timing: "From week 8", details: "Pick mature outer leaves twice weekly. A well-managed plant can be harvested for 6 months." }
    ],
    costsPerAcre: [
      { name: "Seed (Collards 100 g)", quantity: "100 g", unitPrice: 30, total: 3000, supplier: "Simlaw" },
      { name: "Manure / compost", quantity: "4 tonnes", unitPrice: 1500, total: 6000, supplier: "Local supplier" },
      { name: "DAP planting", quantity: "50 kg", unitPrice: 6500, total: 6500, supplier: "Local agrovet" },
      { name: "CAN top-dress (×2)", quantity: "100 kg", unitPrice: 90, total: 9000, supplier: "Yara / Mavuno" },
      { name: "Pesticides", quantity: "Programme", unitPrice: 5000, total: 5000, supplier: "Local agrovet" },
      { name: "Land prep", quantity: "1 acre", unitPrice: 4500, total: 4500, supplier: "Tractor hire" },
      { name: "Labour (transplant + weekly)", quantity: "30 man-days", unitPrice: 400, total: 12000, supplier: "Casual labour" }
    ],
    yield: { low: 8000, high: 15000, unit: "bunches per acre per cycle (cycle = 4–6 months)" },
    marketPrice: { low: 10, high: 30, unit: "per bunch" },
    modernTips: [
      "Stagger transplant in 3 batches to ensure continuous harvest and stable cash flow.",
      "Drip + mulch keeps leaves clean and reduces disease.",
      "Ratoon (cut back) old plants and re-fertilize every 4 months for a second flush."
    ],
    localAlternatives: [
      "Pyrethrum extract (from local farms in Nakuru) is an effective natural insecticide.",
      "Tithonia compost at 2 t/acre replaces half the CAN."
    ],
    farmerAdvice: [
      "Stagger transplanting in 3 batches every 2 weeks for continuous cash flow — avoid feast-and-famine harvests.",
      "Never spray within 7 days of harvest — your customers eat these leaves. Check label pre-harvest interval.",
      "Diamondback moth resistance builds fast — rotate Bt → Coragen → Tracer chemistries, never use one product back-to-back.",
      "Top-dress with CAN every 2 harvests — kale is a heavy feeder; starved plants stop producing leaves."
    ],
    marketing: {
      channels: [
        { name: "Mama mboga (door-to-door vendors)", type: "Local retail", bestFor: "Fresh bunches, daily sales", contact: "Vendors typically arrive 6–8 AM at farm gate", notes: "Cash on collection. Bargain on bunch size; build long-term relationships." },
        { name: "Twiga Foods", type: "B2B fresh-produce app", bestFor: "Volume sales, urban delivery", contact: "Twiga Foods app", notes: "Wants clean, uniform bunches. Pays on delivery." },
        { name: "Wakulima, Marikiti, Kongowea, Kibuye markets", type: "Wholesale markets", bestFor: "100+ bunches per trip", contact: "Direct to retailers from 4 AM", notes: "Volume matters; bring early in cool of morning." },
        { name: "Schools, hospitals, hotels", type: "Institutional", bestFor: "Daily bunches, contract supply", contact: "Sub-county supplies; school bursars; hotel chefs", notes: "Stable demand throughout school year." }
      ],
      tips: [
        "Stagger transplanting in 3 batches every 2 weeks for daily harvests — institutional buyers need consistent supply.",
        "Bundle into uniform 250–300 g bunches with a clean tie — sells 30% faster and at higher price than loose leaves.",
        "Refrigerate or shade-cool harvested kale; wilted bunches drop price 50%.",
        "Direct to estate apartments & WhatsApp groups: 30–50% retail premium; weekly basket subscriptions popular in Nairobi."
      ]
    }
  },

  potatoes: {
    name: "Irish Potatoes",
    summary: "Major cash crop in Nyandarua, Meru, Nakuru, Kiambu. Use certified seed; ware potato is cheap to plant but spreads disease — quality of seed determines profit.",
    varieties: [
      { name: "Shangi", zone: "All highland zones", maturity: "90–105 days", supplier: "KEPHIS-certified multipliers" },
      { name: "Unica", zone: "Mid-altitude, drought-tolerant", maturity: "100 days", supplier: "ADC, KALRO" },
      { name: "Sherekea", zone: "Highlands, late blight tolerant", maturity: "120 days", supplier: "ADC Molo" }
    ],
    procedure: [
      { step: 1, title: "Land preparation", timing: "Before rains", details: "Plough deep, harrow, ridge at 75 cm. Apply 8 t/acre well-rotted manure." },
      { step: 2, title: "Planting", timing: "Onset of rains", details: "Use clean certified seed (1000 kg/acre). Spacing 75 cm × 30 cm. Place tuber 10 cm deep with 250 kg/acre DAP per acre. Cover ridges." },
      { step: 3, title: "Earthing up", timing: "4 and 8 weeks after emergence", details: "Two earthings to prevent greening and tuber moth." },
      { step: 4, title: "Top-dress & blight control", timing: "From week 4", details: "CAN at 100 kg/acre after first earthing. Spray Ridomil Gold preventively every 10 days during cool wet weather; switch to Mancozeb when crop is 60+ days." },
      { step: 5, title: "Harvest", timing: "When 70% of haulms yellow & dry", details: "Cut haulms; let tubers cure in soil for 10 days. Lift with fork, dry in shade, grade & bag in 50 kg sacks." }
    ],
    costsPerAcre: [
      { name: "Certified seed (Shangi, 1000 kg)", quantity: "1000 kg", unitPrice: 55, total: 55000, supplier: "KEPHIS multipliers (Suera, Kisima)" },
      { name: "DAP planting", quantity: "250 kg", unitPrice: 130, total: 32500, supplier: "Yara / Mavuno" },
      { name: "CAN top-dress", quantity: "100 kg", unitPrice: 90, total: 9000, supplier: "Yara" },
      { name: "Manure", quantity: "8 tonnes", unitPrice: 1500, total: 12000, supplier: "Local" },
      { name: "Ridomil Gold (×3 sprays)", quantity: "3 kg", unitPrice: 1800, total: 5400, supplier: "Syngenta" },
      { name: "Mancozeb (×3 sprays)", quantity: "3 kg", unitPrice: 850, total: 2550, supplier: "Local agrovet" },
      { name: "Land prep", quantity: "1 acre", unitPrice: 6000, total: 6000, supplier: "Tractor hire" },
      { name: "Labour", quantity: "25 man-days", unitPrice: 400, total: 10000, supplier: "Casual labour" },
      { name: "Bags & transport", quantity: "Lump sum", unitPrice: 5000, total: 5000, supplier: "—" }
    ],
    yield: { low: 80, high: 150, unit: "50-kg bags per acre" },
    marketPrice: { low: 1500, high: 3500, unit: "per 50-kg bag" },
    modernTips: [
      "Always use KEPHIS-certified seed — saves you from late blight and bacterial wilt epidemics.",
      "Seed potatoes in mini-tubers / apical cuttings now available at half the cost from KALRO.",
      "Rotate with maize or beans for at least 2 seasons to break bacterial wilt cycle.",
      "Diffuse-light stores extend seed viability and reduce sprout losses by 40%."
    ],
    localAlternatives: [
      "Goat or cow manure can substitute for half the planting fertilizer.",
      "Wood ash on cut seed pieces prevents rot before planting.",
      "Tithonia leaves spread in furrows act as biofumigant against nematodes."
    ],
    farmerAdvice: [
      "⚠️ Use ONLY KEPHIS-certified seed. Uncertified seed brings bacterial wilt and late blight that ruin your land for 3+ years.",
      "Don't replant fields that had bacterial wilt — rotate to maize/beans for at least 2 seasons before planting potatoes again.",
      "Cure tubers in soil 10 days after cutting haulms — uncured potatoes rot in storage and lose 30% value.",
      "Use diffuse-light stores for seed potatoes — extends viability and cuts post-harvest losses by 40%.",
      "Late blight needs preventive sprays — by the time you see symptoms, the crop is already lost."
    ],
    marketing: {
      channels: [
        { name: "Tropical Heat (Crispy crisps), Deepa, Sereno", type: "Crisp / chip processors", bestFor: "Long, oval, low-sugar varieties (Dutch Robijn, Markies)", contact: "Procurement officers — usually contract farming", notes: "Want specific varieties. Pay decent price + technical support, but require year-round supply." },
        { name: "Wakulima, Karatina, Eldoret, Kitale potato markets", type: "Wholesale markets", bestFor: "50-kg sacks of ware potatoes", contact: "Daily wholesale auctions", notes: "Karatina is the largest highland potato market. Prices fluctuate weekly." },
        { name: "Supermarkets & hotels", type: "Premium retail", bestFor: "Sorted, washed potatoes in 2–5 kg bags", contact: "Carrefour, Naivas, Quickmart suppliers; hotel chefs", notes: "Pay 30–50% premium for sorted, branded, traceable produce." },
        { name: "NPCK (National Potato Council of Kenya)", type: "Industry body & buyer linkages", bestFor: "Aggregation, market info, training", contact: "npck.org / county potato officers", notes: "Connects farmers to certified seed multipliers and processors." }
      ],
      tips: [
        "Use the recently-introduced 50-kg standard packaging (Crops Act) — bigger non-standard sacks are illegal and underpaid.",
        "Sell while curing is fresh — un-cured tubers rot fast; cured store 4–6 months at 4°C ambient.",
        "Wash, sort by size, bag in nets — supermarket and export buyers pay 40% more for graded.",
        "Late-season (Sept–Dec, Mar–May) prices peak; off-peak supply earns the most."
      ]
    }
  },

  onions: {
    name: "Onions (bulb)",
    summary: "High-value crop. Major zones: Karatina, Loitokitok, Kieni, Mwea. Cycle 4–5 months. Uses drip irrigation in dry zones.",
    varieties: [
      { name: "Red Creole", zone: "Most zones", maturity: "120 days", supplier: "Simlaw / Royal" },
      { name: "Red Pinoy F1", zone: "Most zones, high yielding", maturity: "120 days", supplier: "East-West / Royal" },
      { name: "Bombay Red", zone: "Drier zones", maturity: "120 days", supplier: "Simlaw" }
    ],
    procedure: [
      { step: 1, title: "Nursery", timing: "8 weeks before transplant", details: "Sow 1.5 kg/acre on raised beds, 15 cm apart in drills. Water twice daily." },
      { step: 2, title: "Transplanting", timing: "Seedlings pencil-thick", details: "Spacing 30 cm × 10 cm on raised beds. Apply 50 kg DAP per acre at planting. Transplant evening and water-in." },
      { step: 3, title: "Top-dress + weed", timing: "3, 6, 9 weeks", details: "CAN at 50 kg/acre week 3 and 7. Use NPK 17:17:17 at bulbing stage. Hand-weed shallowly — onions hate disturbance." },
      { step: 4, title: "Pest & disease control", timing: "Throughout", details: "Thrips: rotate Tracer / Match weekly. Purple blotch: Mancozeb every 14 days. Stop irrigation 2 weeks before harvest." },
      { step: 5, title: "Harvest & curing", timing: "When 50% of tops fall", details: "Lift bulbs, cure in single layer in shade for 1–2 weeks until necks dry. Grade and pack in nets." }
    ],
    costsPerAcre: [
      { name: "Seed (Red Pinoy F1)", quantity: "1.5 kg", unitPrice: 8000, total: 12000, supplier: "Royal Seed" },
      { name: "DAP", quantity: "100 kg", unitPrice: 130, total: 13000, supplier: "Yara" },
      { name: "CAN", quantity: "100 kg", unitPrice: 90, total: 9000, supplier: "Local agrovet" },
      { name: "NPK 17:17:17", quantity: "50 kg", unitPrice: 110, total: 5500, supplier: "Yara" },
      { name: "Pesticides", quantity: "Programme", unitPrice: 12000, total: 12000, supplier: "Various" },
      { name: "Drip irrigation kit", quantity: "1 set", unitPrice: 45000, total: 45000, supplier: "Amiran / SunCulture" },
      { name: "Land prep + raised beds", quantity: "1 acre", unitPrice: 8000, total: 8000, supplier: "Tractor + casual" },
      { name: "Labour (transplant–harvest)", quantity: "40 man-days", unitPrice: 400, total: 16000, supplier: "Casual labour" }
    ],
    yield: { low: 10000, high: 18000, unit: "kg per acre" },
    marketPrice: { low: 50, high: 120, unit: "per kg" },
    modernTips: [
      "Use raised beds + drip — yields double vs flat-bed flood irrigation.",
      "Cure properly in shade — uncured onions rot in storage and lose 30% value.",
      "Time crop to mature in dry months (Jan, July) to avoid purple blotch."
    ],
    localAlternatives: [
      "Pyrethrum extract for thrips (Kenya is the world's largest producer).",
      "Tithonia compost reduces synthetic N by 40%."
    ],
    farmerAdvice: [
      "⚠️ Cure onions properly in shade for 1–2 weeks — uncured bulbs rot within weeks. This is the #1 cause of losses.",
      "Stop irrigation 2 weeks before harvest — wet onions don't store and necks won't dry properly.",
      "Time your crop to mature in dry months (January, July) to dodge purple blotch which thrives in wet weather.",
      "Don't disturb soil with deep weeding — onions hate root disturbance and yield drops sharply.",
      "Grade by size & quality before sale — premium buyers pay 30–50% more for sorted Class 1."
    ],
    marketing: {
      channels: [
        { name: "Wakulima, Karatina, Marikiti, Kongowea", type: "Wholesale markets", bestFor: "Bulk cured onions", contact: "Direct to wholesalers; Karatina is the highland onion capital", notes: "Karatina market is the price reference for Mt Kenya region." },
        { name: "Twiga Foods & SokoFresh", type: "B2B platforms", bestFor: "Sorted, cured Red Pinoy / Bombay Red", contact: "Twiga app, SokoFresh portal", notes: "Volume + consistency required. Better than spot market for steady supply." },
        { name: "Supermarkets, hotels & restaurants", type: "Premium buyers", bestFor: "Sorted, bagged in 1–5 kg nets", contact: "Carrefour, Naivas, Java House, Artcaffe procurement", notes: "Pay 30–50% premium for graded, branded onions." },
        { name: "Onion driers / dehydrators (e.g. Sunny Dehydrators)", type: "Processors", bestFor: "Excess and B-grade onions", contact: "Direct to procurement", notes: "Useful outlet during gluts; rescues tonnage that would otherwise rot." }
      ],
      tips: [
        "Cure 1–2 weeks in shade BEFORE selling — un-cured onions discount 30–40%.",
        "Onion prices spike during Ramadan and Christmas weeks — time harvest accordingly if possible.",
        "Pack in 14 kg nets (current Kenya standard) — non-standard packs trigger penalties.",
        "Network with co-ops in Loitokitok, Karatina, Kieni for collective bargaining and transport savings."
      ]
    }
  },

  cabbage: {
    name: "Cabbage",
    summary: "Cool-season heading vegetable. Best in highlands. Common variety: Gloria F1, Pruktor F1, Riana F1. 90–120 days to harvest.",
    varieties: [
      { name: "Gloria F1", zone: "Highlands, all season", maturity: "90 days from transplant", supplier: "Syngenta" },
      { name: "Pruktor F1", zone: "Highlands, large heads", maturity: "100 days", supplier: "Syngenta" }
    ],
    procedure: [
      { step: 1, title: "Nursery", timing: "4–5 weeks before transplant", details: "Sow 60 g seed/acre on raised bed in trays for best establishment." },
      { step: 2, title: "Transplanting", timing: "Seedlings 4–5 leaves", details: "Spacing 60 cm × 60 cm. Apply 50 kg DAP/acre + manure. Transplant evening." },
      { step: 3, title: "Top-dress", timing: "3 and 6 weeks", details: "CAN 50 kg/acre × 2. Hill up around stem to support heavy heads." },
      { step: 4, title: "Pest control", timing: "Throughout", details: "Diamondback moth: rotate Bt → Coragen → Tracer. Aphids: dimethoate or neem." },
      { step: 5, title: "Harvest", timing: "Heads firm to thumb pressure", details: "Cut with sharp knife leaving 2 wrapper leaves. Pack in crates for transport." }
    ],
    costsPerAcre: [
      { name: "Seed (Gloria F1)", quantity: "60 g", unitPrice: 200, total: 12000, supplier: "Syngenta" },
      { name: "DAP", quantity: "50 kg", unitPrice: 130, total: 6500, supplier: "Yara" },
      { name: "CAN (×2)", quantity: "100 kg", unitPrice: 90, total: 9000, supplier: "Local agrovet" },
      { name: "Manure", quantity: "4 t", unitPrice: 1500, total: 6000, supplier: "Local" },
      { name: "Pesticides", quantity: "Programme", unitPrice: 8000, total: 8000, supplier: "Various" },
      { name: "Land prep", quantity: "1 acre", unitPrice: 5000, total: 5000, supplier: "Tractor hire" },
      { name: "Labour", quantity: "25 man-days", unitPrice: 400, total: 10000, supplier: "Casual labour" }
    ],
    yield: { low: 8000, high: 14000, unit: "heads per acre" },
    marketPrice: { low: 25, high: 80, unit: "per head" },
    modernTips: [
      "Stagger transplant in 2-week batches for continuous harvest.",
      "Floating row covers reduce diamondback moth pressure by 70% and cut spray cost.",
      "Avoid planting after kale, broccoli or cauliflower — same pest cycle."
    ],
    localAlternatives: [
      "Neem cake at planting deters cutworms and root maggots.",
      "Pyrethrum dust as alternative to synthetic insecticides."
    ],
    farmerAdvice: [
      "Don't plant cabbage after kale, broccoli, cauliflower or any brassica — same pests, guaranteed disaster.",
      "Stagger transplanting every 2 weeks — heads ripen at once and a single-day flood of supply tanks the local price.",
      "Diamondback moth resistance is widespread — rotate chemistries (Bt → Coragen → Tracer) every spray.",
      "Buy seed from registered dealers — counterfeit hybrid seeds with poor germination are common."
    ],
    marketing: {
      channels: [
        { name: "Wakulima, Karatina, Marikiti, Kongowea", type: "Wholesale markets", bestFor: "Heads of fresh cabbage in 50-head lots", contact: "Daily wholesale trading", notes: "Wakulima is the price reference for Nairobi region." },
        { name: "Schools, prisons, hospitals", type: "Institutional", bestFor: "Steady weekly orders", contact: "Sub-county supplies office; school bursars", notes: "Stable demand during school terms." },
        { name: "Twiga Foods & supermarkets", type: "Modern retail", bestFor: "Sorted, trimmed heads", contact: "Twiga app; Carrefour / Naivas suppliers", notes: "Want consistent size and trimmed wrapper leaves." },
        { name: "Hotels & restaurants", type: "Direct buyers", bestFor: "Smaller, premium heads (1–1.5 kg)", contact: "Hotel chefs & catering procurement", notes: "Pay premium for smaller, sweeter heads suited to portion service." }
      ],
      tips: [
        "Stagger transplanting in 2-week batches — if you cut all at once you flood the local market and crash prices.",
        "Trim outer wrapper leaves before transport to reduce weight (transport cost) and improve shelf-appeal.",
        "Plant cool-season harvests (cabbage stores poorly) for best dry-season prices in Jan–Feb and June–Aug.",
        "Bag in stackable crates rather than loose — bruising losses drop sharply."
      ]
    }
  },

  bananas: {
    name: "Bananas",
    summary: "Perennial. Once established, harvest year-round. Common varieties: Cavendish (Williams), Apple (Sukari Ndizi), Plantain (Matoke).",
    varieties: [
      { name: "Williams (Cavendish)", zone: "1000–1800m", maturity: "12–14 months to first bunch", supplier: "Tissue-culture labs (JKUAT, KALRO)" },
      { name: "Sukari Ndizi (Apple)", zone: "Coast, Eastern", maturity: "12 months", supplier: "Local suckers / TC" },
      { name: "Matoke (East African Highland)", zone: "Western, Mt Kenya", maturity: "14–18 months", supplier: "Local suckers" }
    ],
    procedure: [
      { step: 1, title: "Site preparation", timing: "1–2 months before planting", details: "Dig holes 60×60×60 cm at 3 m × 3 m spacing (≈ 450 plants/acre). Mix top-soil with 20 kg manure + 200 g DAP per hole." },
      { step: 2, title: "Planting", timing: "Onset of rains", details: "Use tissue-culture plantlets (preferred) or clean sword suckers. Plant flush with topsoil. Mulch heavily with crop residue." },
      { step: 3, title: "Mulching & weed control", timing: "Continuous", details: "Maintain 10 cm mulch around stool. Slash weeds — never deep-weed (damages shallow roots)." },
      { step: 4, title: "Fertilization", timing: "Every 4 months", details: "200 g NPK 17:17:17 + 100 g Muriate of Potash per stool. Apply manure 20 kg/stool annually." },
      { step: 5, title: "Desuckering & propping", timing: "Continuous", details: "Maintain 3 stems per stool (mother + 2 followers). Prop heavy bunches with forked sticks. Bag bunches with polythene to deter thrips." },
      { step: 6, title: "Pest & disease management", timing: "Weekly scout", details: "Banana weevil: pseudo-stem traps + Beauveria. Nematodes: paring + hot-water treatment of suckers, marigold intercrop. Panama disease: never share tools, use TC plantlets." }
    ],
    costsPerAcre: [
      { name: "Tissue-culture plantlets (450)", quantity: "450", unitPrice: 130, total: 58500, supplier: "JKUAT TC, KALRO Thika" },
      { name: "Manure (year 1)", quantity: "9 t", unitPrice: 1500, total: 13500, supplier: "Local" },
      { name: "DAP planting", quantity: "100 kg", unitPrice: 130, total: 13000, supplier: "Yara" },
      { name: "NPK 17:17:17 (annual)", quantity: "200 kg", unitPrice: 110, total: 22000, supplier: "Yara" },
      { name: "Mulch material", quantity: "Lump sum", unitPrice: 5000, total: 5000, supplier: "Own farm / neighbours" },
      { name: "Land prep & holes", quantity: "450 holes", unitPrice: 50, total: 22500, supplier: "Casual labour" },
      { name: "Pest control", quantity: "Annual", unitPrice: 6000, total: 6000, supplier: "Various" },
      { name: "Maintenance labour (annual)", quantity: "60 man-days", unitPrice: 400, total: 24000, supplier: "Casual labour" }
    ],
    yield: { low: 10000, high: 20000, unit: "kg per acre per year (after year 1)" },
    marketPrice: { low: 25, high: 60, unit: "per kg (Williams Cavendish)" },
    modernTips: [
      "Use tissue-culture plantlets — disease-free, uniform, 30% higher yield than suckers.",
      "Drip irrigation in dry zones can double bunch weight.",
      "Bunch bagging with blue polythene improves finger size and reduces thrip damage.",
      "Intercrop young plantation with beans / kale for first 6 months for cash flow."
    ],
    localAlternatives: [
      "Hot-water treatment of suckers (50 °C × 20 min) kills nematodes for free.",
      "Marigold borders suppress nematodes naturally.",
      "Crop residues + animal manure largely substitute for fertilizer in low-input systems."
    ],
    farmerAdvice: [
      "⚠️ Always use tissue-culture (TC) plantlets, NOT random suckers — suckers carry Panama disease and nematodes that destroy plantations.",
      "Never share farm tools (pangas, jembes) between Panama-suspect and clean plots — disinfect with bleach or fire.",
      "Bag bunches with blue polythene sleeves — improves price 20–30% with very little extra work (1 minute per bunch).",
      "Don't deep-weed bananas — shallow roots get damaged. Slash weeds and mulch instead.",
      "Intercrop young plantations with beans or kale for the first 6 months — gives cash flow while bananas establish."
    ],
    marketing: {
      channels: [
        { name: "Sasini, Kakuzi, Stawi Foods", type: "Aggregators / processors", bestFor: "Williams Cavendish & matoke at scale", contact: "Procurement officers, often via cooperatives", notes: "Pay reliably; ripening rooms ensure premium retail product." },
        { name: "Wakulima, Marikiti, Kongowea, Kibuye", type: "Wholesale markets", bestFor: "Mature green bunches (matoke) and ripe Cavendish", contact: "Daily trade; Mt Kenya bananas concentrated at Karatina", notes: "Truck transport in cool of night reduces spoilage." },
        { name: "Supermarkets & ripening houses", type: "Modern retail", bestFor: "Cavendish in 5–10 finger clusters", contact: "Carrefour, Naivas, Quickmart suppliers; banana ripening centres in Nairobi", notes: "Bagged bunches with clean fingers fetch premium." },
        { name: "Banana-flour processors (Stawi, Azuri Health)", type: "Value-add processors", bestFor: "Green matoke (cooking varieties)", contact: "Through co-ops in Meru, Embu, Kisii", notes: "Pay better than fresh market for green matoke during gluts." }
      ],
      tips: [
        "Harvest at 75–80% maturity for distant markets; 95% for ripening houses — bunch handling determines final price.",
        "Use blue polythene bunch covers — fingers stay unblemished, command 20–30% retail premium.",
        "Sell through a co-operative for transport pooling and better aggregator deals.",
        "Banana flour and crisps (e.g. Stawi, Azuri) absorb gluts that would crash fresh prices."
      ]
    }
  }
};

const livestock = {
  "dairy-cow": {
    name: "Dairy cow (Friesian / Ayrshire / cross)",
    summary: "Backbone of Kenyan smallholder dairy. Friesian needs more feed but produces 20–30 L/day; Ayrshire 15–20 L; crossbreeds 8–15 L on lower input.",
    breeds: [
      { name: "Friesian", best: "High-input zero-grazing, cool zones", milk: "20–35 L/day at peak" },
      { name: "Ayrshire", best: "Medium altitude, hardy", milk: "15–25 L/day" },
      { name: "Jersey", best: "High butter-fat for processing", milk: "12–18 L/day" },
      { name: "Sahiwal cross", best: "Drier zones, low input", milk: "8–15 L/day" }
    ],
    housing: "Zero-grazing unit with concrete floor (10 m × 6 m for 2 cows + calf), feed alley, water trough, dung channel, milking parlour. Roof should ventilate — heat-stress drops milk by 20%.",
    feeding: [
      "Dry matter target: 3% of body weight (≈ 15 kg DM for a 500 kg cow).",
      "Roughage: Napier (Kakamega 1, Bana), maize stover, hay, lucerne — fed chopped 8–10 cm.",
      "Concentrate (Dairy Meal): 1 kg per 2 L milk produced above 5 L (e.g. 20 L cow → ≈ 8 kg dairy meal).",
      "Mineral lick (e.g. Maclick Super) free-choice. Fresh water 60–100 L/day.",
      "Silage from maize / sorghum recommended for dry-season buffer."
    ],
    healthSchedule: [
      { time: "Calf 0–3 months", action: "Colostrum within 1 h, deworm at 6 weeks, calf starter pellets, dehorn at 4 weeks." },
      { time: "Heifer 3–24 months", action: "Quarterly deworming, ECF vaccination (Muguga cocktail), tick control weekly, FMD/Lumpy skin annually." },
      { time: "Cow lactating", action: "Tick control weekly (acaricide spray/dip), deworm 2× yearly, mastitis check (CMT) monthly, hoof trim 2× yearly." },
      { time: "Cow dry period", action: "60-day dry-off, dry-cow therapy if mastitis history, steam-up feeding last 21 days." },
      { time: "Annual", action: "FMD, Lumpy Skin Disease, Anthrax, Brucellosis test." }
    ],
    costsStartup: [
      { name: "In-calf heifer (Friesian, ≈ 7 months pregnant)", quantity: "1", unitPrice: 130000, total: 130000, supplier: "ADC, KAGRC, private dairy farms" },
      { name: "Zero-grazing unit (concrete + iron sheets, 2 cows)", quantity: "1", unitPrice: 120000, total: 120000, supplier: "Local fundi" },
      { name: "Chaff cutter (manual / motorised)", quantity: "1", unitPrice: 25000, total: 25000, supplier: "Tononoka, Equator" },
      { name: "Aluminium milk cans (10 L × 2)", quantity: "2", unitPrice: 3500, total: 7000, supplier: "Local hardware" },
      { name: "Water tank 1000 L", quantity: "1", unitPrice: 9500, total: 9500, supplier: "Kentank, Roto" },
      { name: "Initial vet & vaccinations", quantity: "Lump sum", unitPrice: 5000, total: 5000, supplier: "Vet officer" }
    ],
    costsMonthly: [
      { name: "Dairy meal (1 cow @ 20 L)", quantity: "240 kg", unitPrice: 65, total: 15600, supplier: "Unga Farm Care, Sigma, Pembe" },
      { name: "Mineral salts (Maclick Super)", quantity: "5 kg", unitPrice: 200, total: 1000, supplier: "Cooper-K-Brands" },
      { name: "Acaricide / dewormer", quantity: "Monthly", unitPrice: 800, total: 800, supplier: "Local agrovet" },
      { name: "AI / vet calls", quantity: "Monthly avg", unitPrice: 1500, total: 1500, supplier: "KAGRC AI / private vet" },
      { name: "Fodder purchase (top-up)", quantity: "Variable", unitPrice: 3000, total: 3000, supplier: "Neighbours" },
      { name: "Water & electricity", quantity: "—", unitPrice: 1500, total: 1500, supplier: "—" }
    ],
    output: {
      milkPerDay: { low: 15, high: 25, unit: "L (Friesian, peak)" },
      milkPrice: { low: 45, high: 60, unit: "KES per L (farm gate)" },
      monthlyRevenue: { low: 22500, high: 45000, unit: "KES" },
      monthlyProfit: { low: 5000, high: 20000, unit: "KES (after feed + vet)" }
    },
    modernTips: [
      "Plant 0.25 acre Napier + 0.1 acre lucerne per cow — cuts dairy-meal bill by 30%.",
      "Make silage from surplus maize/Napier in long rains for dry-season feeding.",
      "Use AI from KAGRC with sexed semen (≈ KSh 2,500) to guarantee heifer calves.",
      "Join a dairy cooperative (e.g. Githunguri, Kiambaa, KCC) for better milk prices and credit.",
      "Adopt total-mixed-ration (TMR) — chop + mix all feeds — to lift milk by 2–3 L/day."
    ],
    localAlternatives: [
      "Sweet-potato vines + maize germ are cheaper protein sources than imported soya in dairy meal.",
      "Mineral blocks made from local salt + bone meal at home save 50% on commercial mineral cost.",
      "Boma manure used or sold (KSh 200/bag) is a major secondary income stream."
    ],
    farmerAdvice: [
      "⚠️ Mastitis silently kills milk yield permanently — do CMT (California Mastitis Test) monthly, treat fast, and use dry-cow therapy if recurrent.",
      "Heat stress drops milk yield by 20% — ventilate the shed, plant shade trees, mist water in hot weather.",
      "Don't skip the 60-day dry period — cows that calve continuously burn out within 3 lactations.",
      "Tick-borne diseases (East Coast Fever, Anaplasmosis) kill cows fast — weekly acaricide spray is non-negotiable.",
      "Join a dairy cooperative (Githunguri, KCC, Kiambaa) — milk prices are 15–25% higher and you get inputs on credit.",
      "Records (milk yield, feed, AI dates, vet) are how you spot a problem in days instead of months."
    ],
    marketing: {
      channels: [
        { name: "New KCC", type: "National processor", bestFor: "Bulk daily milk via cooler", contact: "Nearest KCC depot — Eldoret, Naivasha, Sotik, Nyahururu, Kiganjo", notes: "Stable price, predictable monthly payment. Joining a producer group helps." },
        { name: "Brookside Dairy", type: "Private processor", bestFor: "Reliable daily collection routes", contact: "Brookside.co.ke / agent in your area", notes: "Largest in East Africa, pays competitively, deducts AI & feed credits." },
        { name: "Local cooperatives (Githunguri, Mukurweini, Kiambaa, Limuru, Kabianga)", type: "Cooperative", bestFor: "Smallholder pooling", contact: "Apply at the co-op office", notes: "Pay 15–25% above private buyers, plus dividends, training, AI subsidy, feed on credit." },
        { name: "Direct to consumers (raw milk ATM, estate delivery)", type: "Retail", bestFor: "Premium price, niche urban customers", contact: "Set up raw-milk vending machine (KSh 200,000) or WhatsApp group", notes: "Earns KSh 80–100/L vs 45–55 wholesale, but requires daily logistics." }
      ],
      tips: [
        "Always test milk for adulteration (lactometer) before delivery — co-ops reject contaminated cans entirely.",
        "Cool milk immediately after milking (≤4°C) — quality bonus pays for the cooler within months.",
        "Co-op membership unlocks credit, AI subsidy, training, and dividends worth 10–15% of milk income annually.",
        "Sell calves and dairy heifers separately — KSh 25,000–50,000 per heifer is significant side income."
      ]
    }
  },

  "layer-chickens": {
    name: "Layer chickens",
    summary: "Egg production. Standard breeds: Isa Brown, Hyline, Lohmann Brown. Lay from 18–20 weeks for 60–70 weeks. Best in deep-litter or battery cages.",
    breeds: [
      { name: "Isa Brown", best: "Most popular, hardy, brown eggs", eggs: "300+ per cycle" },
      { name: "Hyline Brown", best: "High productivity", eggs: "320+ per cycle" }
    ],
    housing: "Deep-litter house: 0.5 m² per bird with wood-shaving litter, perches, nest boxes (1 per 5 hens), feeders (3 cm/bird), drinkers (2 cm/bird). Battery cages save space but need higher capital.",
    feeding: [
      "Chick mash: day 1 – week 8, ≈ 2 kg per chick total.",
      "Growers mash: week 8 – week 18, ≈ 7 kg per bird total.",
      "Layers mash: week 18 onwards, 110–125 g per bird per day.",
      "Provide clean water, calcium grit, and oyster shell free-choice for shell strength."
    ],
    healthSchedule: [
      { time: "Day 1", action: "Marek's vaccination at hatchery." },
      { time: "Day 7 & 21", action: "Newcastle (NCD) + Infectious Bronchitis (IB) eye-drop." },
      { time: "Week 2 & 4", action: "Gumboro (IBD)." },
      { time: "Week 6", action: "Fowl Typhoid + Fowl Pox." },
      { time: "Week 8 & 16", action: "Deworm with piperazine / levamisole." },
      { time: "Week 16", action: "Booster NCD + IB; vaccinate against Egg Drop Syndrome (EDS)." },
      { time: "Continuous", action: "Coccidiosis preventive (Amprolium) in water at signs of bloody droppings." }
    ],
    costsStartup100: [
      { name: "Day-old chicks (Isa Brown)", quantity: "100", unitPrice: 180, total: 18000, supplier: "Kenchic, Muguku, Isinya" },
      { name: "Brooder + heat source (charcoal jiko / IR)", quantity: "1", unitPrice: 5000, total: 5000, supplier: "Local fundi" },
      { name: "Feeders & drinkers (chick + adult sets)", quantity: "Set", unitPrice: 8000, total: 8000, supplier: "Local agrovet" },
      { name: "Vaccines & meds (full programme)", quantity: "Programme", unitPrice: 6000, total: 6000, supplier: "Cooper, Bayer, MSD" },
      { name: "Wood shavings, nest boxes, perches", quantity: "Lump sum", unitPrice: 6000, total: 6000, supplier: "Local" },
      { name: "Housing for 100 birds (50 m²)", quantity: "1", unitPrice: 80000, total: 80000, supplier: "Local fundi" }
    ],
    costsRearing100: [
      { name: "Chick mash (week 1–8)", quantity: "200 kg", unitPrice: 75, total: 15000, supplier: "Unga, Pembe, Sigma" },
      { name: "Growers mash (week 8–18)", quantity: "700 kg", unitPrice: 65, total: 45500, supplier: "Unga, Pembe" },
      { name: "Vaccinations & deworming", quantity: "Programme", unitPrice: 6000, total: 6000, supplier: "Vet" },
      { name: "Litter management", quantity: "Lump sum", unitPrice: 2000, total: 2000, supplier: "—" }
    ],
    costsMonthlyLaying100: [
      { name: "Layers mash", quantity: "375 kg", unitPrice: 70, total: 26250, supplier: "Unga, Pembe" },
      { name: "Vitamins, calcium, dewormer", quantity: "Monthly", unitPrice: 1500, total: 1500, supplier: "Local agrovet" },
      { name: "Egg trays", quantity: "75 trays", unitPrice: 25, total: 1875, supplier: "Local supplier" }
    ],
    output: {
      eggsPerDayAtPeak: { low: 80, high: 95, unit: "eggs from 100 hens" },
      eggPrice: { low: 12, high: 18, unit: "KES per egg (farm gate)" },
      monthlyRevenue: { low: 30000, high: 50000, unit: "KES (100 layers at peak)" },
      monthlyProfit: { low: 6000, high: 18000, unit: "KES" },
      cullValue: { low: 600, high: 800, unit: "KES per bird at end of cycle (≈ 80 weeks)" }
    },
    modernTips: [
      "Buy chicks from KEBS-certified hatcheries to avoid Marek's losses (some unbranded sources lose 30%).",
      "Keep meticulous flock records — feed conversion, mortality, lay% — to spot problems within days.",
      "Consider supplemental LED lighting (16 h day length) to extend laying through Kenyan short days.",
      "Sell crates direct to schools / hotels rather than through middlemen to capture KSh 50–100 more per tray.",
      "Compost layer manure — 1 hen produces ≈ 22 kg manure/year, worth KSh 200/bag."
    ],
    localAlternatives: [
      "Black-soldier-fly (BSF) larvae replace 30% of soya in mash at half the cost — start a BSF unit on kitchen waste.",
      "Aloe vera in water boosts immunity and reduces vitamin spend.",
      "Local sunflower meal can replace imported sunflower cake."
    ],
    farmerAdvice: [
      "⚠️ Buy day-old chicks ONLY from KEBS-certified hatcheries (Kenchic, Muguku, Isinya). Cheap chicks from unknown sources can lose 30%+ to Marek's.",
      "Coccidiosis is the #1 pullet killer — at first sign of bloody droppings, give Amprolium in water immediately.",
      "Don't mix age groups — older birds shed disease into younger ones. All-in / all-out per house.",
      "Records (feed, eggs, mortality, weight) aren't optional — without them, problems go unnoticed for weeks.",
      "Sell direct to schools, hotels, and supermarkets — middlemen capture KSh 50–100 per tray that should be yours."
    ],
    marketing: {
      channels: [
        { name: "Local kiosks & retailers", type: "Daily retail", bestFor: "Daily small lots (1–5 trays)", contact: "Door-to-door to dukawalas in your area", notes: "Cash sales. Build loyalty with consistent quality and delivery." },
        { name: "Schools, restaurants, hotels", type: "Institutional / hospitality", bestFor: "10–50 trays/week contracts", contact: "School bursars, hotel chefs, café owners", notes: "Pay 10–20% above retail but want consistency. Get a written purchase agreement." },
        { name: "Supermarkets (Carrefour, Naivas, Quickmart, Cleanshelf)", type: "Modern retail", bestFor: "Branded, dated, 30-egg trays", contact: "Supplier portal at each chain", notes: "Need KEBS branding, traceability, and consistent supply. Premium price." },
        { name: "Direct to households (estate WhatsApp groups)", type: "Premium retail", bestFor: "Free-range or fortified eggs", contact: "Build estate / WhatsApp groups; weekly delivery", notes: "Earns 30–50% retail premium for branded organic / kienyeji-style eggs." }
      ],
      tips: [
        "Egg prices peak Dec (festive) and dip June–July (school holidays); plan flock so peak laying lines up.",
        "Brand your trays (a stamp + farm name + lay-date) to access supermarkets and premium buyers.",
        "Sell spent layers at end-of-cycle for KSh 600–800 each — adds significant terminal income.",
        "Compost manure or sell to vegetable farmers — 1 hen produces ≈ 22 kg/year worth KSh 200/bag."
      ]
    }
  },

  "broiler-chickens": {
    name: "Broiler chickens",
    summary: "Fast meat production. Cobb 500 / Ross 308 reach 1.8–2.2 kg in 6 weeks. High feed cost share (≈ 70% of total).",
    breeds: [
      { name: "Cobb 500", best: "Fast, efficient, popular", weight: "2.0 kg in 6 weeks" },
      { name: "Ross 308", best: "Hardy, slightly slower", weight: "1.9 kg in 6 weeks" }
    ],
    housing: "Deep litter, 10 birds/m² (so 100 birds need 10 m²). Brood at 32 °C week 1, drop 3 °C/week. Good ventilation critical from week 3.",
    feeding: [
      "Broiler starter: day 1 – week 3, ≈ 1.0 kg per bird.",
      "Broiler finisher: week 4 – slaughter, ≈ 3.0 kg per bird.",
      "Total feed: ≈ 4.0 kg per bird; FCR target 1.8.",
      "Continuous water; keep light on overnight to encourage feeding."
    ],
    healthSchedule: [
      { time: "Day 1", action: "Marek's at hatchery; vitamins + glucose in water on arrival." },
      { time: "Day 7", action: "NCD + IB (eye drop)." },
      { time: "Day 14", action: "Gumboro." },
      { time: "Day 18 & 21", action: "Coccidiostat (Amprolium) — watch droppings." },
      { time: "Day 28", action: "NCD booster." }
    ],
    costsPerCycle100: [
      { name: "Day-old chicks (Cobb 500)", quantity: "100", unitPrice: 120, total: 12000, supplier: "Kenchic, Muguku" },
      { name: "Starter mash", quantity: "100 kg", unitPrice: 80, total: 8000, supplier: "Unga, Pembe" },
      { name: "Finisher mash", quantity: "300 kg", unitPrice: 75, total: 22500, supplier: "Unga, Pembe" },
      { name: "Vaccines & vitamins", quantity: "Programme", unitPrice: 3500, total: 3500, supplier: "MSD, Bayer" },
      { name: "Litter (wood shavings)", quantity: "Lump sum", unitPrice: 1500, total: 1500, supplier: "Sawmills" },
      { name: "Brooder, feeders, drinkers (amortised)", quantity: "1 set", unitPrice: 4000, total: 4000, supplier: "Local agrovet" },
      { name: "Housing (amortised over 10 cycles)", quantity: "Lump", unitPrice: 4000, total: 4000, supplier: "Local fundi" },
      { name: "Slaughter labour & packaging", quantity: "100 birds", unitPrice: 30, total: 3000, supplier: "Local" }
    ],
    output: {
      liveWeight: { low: 1.8, high: 2.2, unit: "kg per bird in 6 weeks" },
      mortality: { low: 3, high: 7, unit: "% (target < 5%)" },
      sellingPrice: { low: 350, high: 500, unit: "KES per kg live or dressed" },
      revenuePerCycle100: { low: 60000, high: 90000, unit: "KES" },
      profitPerCycle100: { low: 2000, high: 12000, unit: "KES (very sensitive to feed price)" }
    },
    modernTips: [
      "Broiler margin is razor-thin. Negotiate feed direct from miller in 1-tonne lots — saves KSh 5/kg.",
      "Run 6 cycles per house per year (5 weeks rearing + 2 weeks rest) to maximise return on housing.",
      "Pre-sell to local butchers / schools at start of cycle to lock in price.",
      "Weigh weekly to spot feed problems early; expect day-7 weight ≈ 180 g."
    ],
    localAlternatives: [
      "Black-soldier-fly larvae cut feed cost 20%.",
      "Mix own ration (maize, sunflower cake, omena, lime, premix) and save 15–20% if you can buy raw materials reliably."
    ],
    farmerAdvice: [
      "⚠️ Margins are razor-thin — feed cost is 70% of total cost. Negotiate 1-tonne lots direct from millers to save KSh 5/kg.",
      "Pre-sell every cycle to butchers, schools or hotels — locking in price at the start of cycle prevents losses.",
      "Mortality target is < 5% — anything over 7% means you're losing money. Investigate cause immediately.",
      "Run all-in / all-out: empty + disinfect house between batches, no exceptions. Leftover pathogens kill the next batch.",
      "Weigh weekly to spot feed problems — day 7 should be ≈ 180 g, day 28 ≈ 1.4 kg."
    ],
    marketing: {
      channels: [
        { name: "Kenchic & Farm's Best", type: "Contract / off-take", bestFor: "Cobb 500 / Ross 308 to standard weight (1.8 kg)", contact: "Kenchic contract growers programme; Farm's Best regional offices", notes: "Provides chicks, feed and veterinary support; takes mature birds at agreed price." },
        { name: "Choice Meats / Quality Meat Packers", type: "Slaughter & processing", bestFor: "Live birds for slaughter, dressed-weight contract", contact: "Procurement direct", notes: "Pays per kg dressed; need consistent supply schedule." },
        { name: "Local butcheries & nyama choma joints", type: "Wholesale meat", bestFor: "Live or dressed birds, weekly batches", contact: "Direct to butchers in your area", notes: "Cash sale. Competitive but volume buyer; trust matters." },
        { name: "Direct delivery to households / hostels", type: "Premium retail", bestFor: "Dressed birds, vacuum-packed", contact: "WhatsApp groups, estate Telegram, university hostels", notes: "Get cold-chain right; price premium 20–30% above wholesale." }
      ],
      tips: [
        "Pre-sell every cycle BEFORE chicks arrive — locks in price, eliminates panic-selling at end.",
        "Grade by weight: 1.6 kg, 1.8 kg, 2.0 kg+ commands different prices — sort and price accordingly.",
        "Slaughter late (week 6) for nyama choma market (more fat/flavour); early (week 5) for retail (lean).",
        "Manure / litter sells to maize farmers at KSh 200–300/bag — meaningful side income."
      ]
    }
  },

  goats: {
    name: "Goats",
    summary: "Low-input, drought-tolerant. Dairy goats (German Alpine, Toggenburg, Saanen, Galla cross) for milk; Galla & Boer for meat.",
    breeds: [
      { name: "German Alpine", best: "Highland milk", milk: "2–4 L/day" },
      { name: "Toggenburg", best: "Cool zones, reliable milker", milk: "2–3 L/day" },
      { name: "Galla", best: "Northern Kenya meat", weight: "60–80 kg mature" },
      { name: "Boer cross", best: "Meat in semi-arid", weight: "80–110 kg mature" }
    ],
    housing: "Raised slatted-floor goat shed (2 m² per adult). Roof + open sides. Keep dry — goats hate damp.",
    feeding: [
      "Browse: leucaena, calliandra, sesbania, mulberry — plant 50 trees per 5 goats.",
      "Roughage: hay, Napier, maize stover.",
      "Concentrate (dairy goat): 0.5 kg dairy meal per L milk produced.",
      "Mineral lick free-choice."
    ],
    healthSchedule: [
      { time: "Quarterly", action: "Deworming with Albendazole / Ivermectin rotation." },
      { time: "Annually", action: "PPR vaccination, CCPP (contagious caprine pleuropneumonia), enterotoxaemia." },
      { time: "Weekly", action: "Hoof check, tick & mite spray." },
      { time: "Kid 0–3 months", action: "Colostrum within 1 h, navel iodine, disbud at 1 week." }
    ],
    costsStartup5: [
      { name: "5 in-kid does (German Alpine cross)", quantity: "5", unitPrice: 18000, total: 90000, supplier: "FARM Africa, Meru Goat Project, private breeders" },
      { name: "Buck (registered)", quantity: "1", unitPrice: 25000, total: 25000, supplier: "Dairy Goat Association of Kenya" },
      { name: "Slatted goat shed", quantity: "1", unitPrice: 60000, total: 60000, supplier: "Local fundi" },
      { name: "Initial vaccinations & deworming", quantity: "Programme", unitPrice: 4000, total: 4000, supplier: "Vet" }
    ],
    costsMonthly5: [
      { name: "Dairy meal", quantity: "100 kg", unitPrice: 65, total: 6500, supplier: "Unga, Sigma" },
      { name: "Mineral salts", quantity: "5 kg", unitPrice: 200, total: 1000, supplier: "Cooper" },
      { name: "Acaricide & dewormer", quantity: "Monthly", unitPrice: 1500, total: 1500, supplier: "Local agrovet" },
      { name: "Top-up fodder", quantity: "Variable", unitPrice: 1500, total: 1500, supplier: "Neighbours" }
    ],
    output: {
      milkPerDay: { low: 2, high: 4, unit: "L per dairy goat" },
      milkPrice: { low: 80, high: 120, unit: "KES per L (premium niche markets)" },
      meatLiveWeightPrice: { low: 350, high: 450, unit: "KES per kg live" },
      kidsPerDoePerYear: { low: 1, high: 2, unit: "(twins common)" }
    },
    modernTips: [
      "Always plant 50+ fodder trees per 5 goats — leucaena and calliandra cut feed bill by 60%.",
      "Join Dairy Goat Association of Kenya for buck-rotation programme to prevent inbreeding.",
      "Goat manure (urine + dung) sells well to vegetable farmers — capture in concrete pit.",
      "Tag and record every kid for genetic improvement."
    ],
    localAlternatives: [
      "Sweet-potato vines, banana stems, kitchen waste are excellent goat feed.",
      "Aloe + neem leaves for natural deworming (rotate with chemical to avoid resistance)."
    ],
    farmerAdvice: [
      "⚠️ PPR vaccination is non-negotiable — outbreaks kill 70%+ of unvaccinated herds. Vaccinate annually.",
      "Plant 50+ fodder trees (leucaena, calliandra, sesbania) per 5 goats — cuts feed bill 60% and improves milk.",
      "Don't keep your own buck for breeding daughters — inbreeding crashes yields. Use DGAK buck rotation programme.",
      "Goat manure sells well to vegetable farmers (KSh 500/sack) — capture in concrete pit, side income worth thousands.",
      "Goats hate wet bedding — keep housing raised, slatted, and dry. Damp goats catch pneumonia."
    ],
    marketing: {
      channels: [
        { name: "Meru Dairy Goat Co-op, Tanga Sippy, Kuza Dairy", type: "Dairy goat cooperatives", bestFor: "Fresh goat milk daily", contact: "Co-op offices in Meru, Embu, Nyeri, Machakos", notes: "Pay KSh 80–120/L (premium niche); training, AI access, breeding stock." },
        { name: "Burma Market (Nairobi), Garissa, Mandera, Kajiado markets", type: "Live-animal markets", bestFor: "Galla, Boer & cross meat goats", contact: "Weekly auction days vary by market", notes: "Burma is the main meat-goat market for Nairobi nyama choma demand." },
        { name: "Hotels, butcheries, nyama choma joints", type: "Direct meat buyers", bestFor: "Mature meat goats 25–40 kg dressed", contact: "Direct to chefs and butchers", notes: "Premium for properly bled, dressed and chilled carcasses." },
        { name: "Dairy Goat Association of Kenya (DGAK)", type: "Industry body", bestFor: "Pedigree breeding stock, knowledge", contact: "dgakkenya.com", notes: "Connects dairy-goat farmers, runs buck-rotation, premium breeding-stock sales." }
      ],
      tips: [
        "Goat meat demand peaks during festive seasons (Dec, Easter, Eid) and weekend nyama choma — time sales.",
        "Sell breeding stock (in-kid does, registered bucks) for 2–3× meat-goat prices.",
        "Goat manure (urine + dung) is gold to vegetable farmers — capture in concrete pit, sell at KSh 500/sack.",
        "Co-op membership unlocks premium milk markets and shared transport."
      ]
    }
  },

  pigs: {
    name: "Pigs",
    summary: "Fast-growing meat. Common breeds: Large White, Landrace, Hampshire, Duroc and crosses. Sow farrows twice/year, 8–12 piglets per litter.",
    breeds: [
      { name: "Large White × Landrace", best: "Best mothers, lean meat", weight: "Mature 230–280 kg" },
      { name: "Duroc", best: "Sire line, hardy, tasty meat", weight: "Mature 300 kg" }
    ],
    housing: "Concrete-floor pig sty, 2 m² per fattener, 6 m² per sow + farrowing crate. Drainage critical — pigs spoil quickly in muddy housing.",
    feeding: [
      "Creep feed: birth – week 8 (piglets), 0.4 kg/day building up.",
      "Weaner mash: week 8 – 25 kg live weight, ≈ 25 kg total.",
      "Grower mash: 25–60 kg live weight, ≈ 90 kg total.",
      "Finisher mash: 60–90 kg, ≈ 80 kg total.",
      "Sow & weaner ration for breeding stock.",
      "Total feed pig to slaughter (90 kg live): ≈ 200 kg; FCR ≈ 3."
    ],
    healthSchedule: [
      { time: "Piglet day 3", action: "Iron injection, teeth clip, tail dock." },
      { time: "Week 4", action: "Castrate male fatteners; first deworm." },
      { time: "Quarterly", action: "Deworm (Ivermectin)." },
      { time: "Annually", action: "FMD, Erysipelas, Leptospirosis (sows)." },
      { time: "Continuous", action: "Mange & lice control; biosecurity (no visitors with pig contact)." }
    ],
    costsCycle10Fatteners: [
      { name: "10 weaners (8 weeks, 15 kg)", quantity: "10", unitPrice: 4500, total: 45000, supplier: "Farmer's Choice contract or local breeder" },
      { name: "Weaner mash", quantity: "250 kg", unitPrice: 75, total: 18750, supplier: "Unga, Sigma" },
      { name: "Grower mash", quantity: "900 kg", unitPrice: 70, total: 63000, supplier: "Unga, Pembe" },
      { name: "Finisher mash", quantity: "800 kg", unitPrice: 65, total: 52000, supplier: "Unga, Pembe" },
      { name: "Vaccines, deworming, vet", quantity: "Programme", unitPrice: 5000, total: 5000, supplier: "Vet officer" },
      { name: "Bedding & cleaning", quantity: "Lump", unitPrice: 3000, total: 3000, supplier: "—" },
      { name: "Housing (amortised per cycle)", quantity: "1", unitPrice: 8000, total: 8000, supplier: "Local fundi" }
    ],
    output: {
      slaughterWeight: { low: 85, high: 95, unit: "kg live in 5–6 months" },
      sellingPrice: { low: 280, high: 350, unit: "KES per kg live to Farmer's Choice / butcher" },
      revenue10pigs: { low: 250000, high: 320000, unit: "KES per cycle" },
      profit10pigs: { low: 20000, high: 50000, unit: "KES (very feed-price sensitive)" }
    },
    modernTips: [
      "Contract with Farmer's Choice / Choice Meats for guaranteed off-take and feed support.",
      "Always all-in / all-out — empty and disinfect the unit between batches.",
      "Use sweet-potato silage and brewers' waste to cut feed cost 25%.",
      "Compost manure with crop residues — sells at KSh 500 / 50 kg bag to vegetable farmers."
    ],
    localAlternatives: [
      "Brewers' waste + maize bran + sweet-potato vines can replace half of commercial mash for finishers.",
      "Black-soldier-fly larvae are excellent protein for piglets and weaners.",
      "Banana stems and kitchen waste boiled for fatteners reduce cost 20%."
    ],
    farmerAdvice: [
      "⚠️ Strict biosecurity — never let other pig keepers visit your unit. African Swine Fever wipes whole herds (100% mortality).",
      "Pig prices spike at Easter and Christmas, dip in between — time slaughter for those peaks for KSh 30–50 more per kg.",
      "Contract with Farmer's Choice or Choice Meats for guaranteed off-take and feed support.",
      "All-in / all-out — empty and disinfect the unit between batches. Leftover pathogens kill the next cohort.",
      "Castrate male fatteners at week 4 — uncastrated males have boar-taint meat that buyers reject."
    ],
    marketing: {
      channels: [
        { name: "Farmer's Choice", type: "Largest pork processor in Kenya", bestFor: "Contract supply at agreed price/kg", contact: "Farmer's Choice contract pig programme — Kahawa West", notes: "Provides feed support, pays at slaughter, takes all you produce. Best for serious commercial farmers." },
        { name: "Choice Meats, Kabati Meats, Kenchic Pork", type: "Other processors", bestFor: "Mature fatteners 85–95 kg live", contact: "Procurement directly", notes: "Spot-price varies; payment usually on delivery and weighing." },
        { name: "Local butcheries & nyama choma", type: "Wholesale meat", bestFor: "Live & dressed pigs", contact: "Direct to butchers", notes: "Cash sales, fluctuating prices. Smaller volumes but flexible." },
        { name: "Hotels, restaurants, supermarkets", type: "Premium meat buyers", bestFor: "Dressed and processed pork (sausages, bacon)", contact: "Hotel chefs, supermarket suppliers", notes: "Need consistent quality and certification — build with Farmer's Choice partnership first." }
      ],
      tips: [
        "Pork prices spike at Easter and Christmas (festive demand). Time slaughter for these peaks (KSh 30–50/kg more).",
        "Sell sows once they pass their peak — older sows bring less and consume more feed.",
        "Pig manure (slurry) is excellent biogas feedstock — generate cooking gas + sell digestate to crop farmers.",
        "Compost manure with crop residues — sells to vegetable farmers at KSh 500/50-kg sack."
      ]
    }
  },

  rabbits: {
    name: "Rabbits",
    summary: "Low-cost, fast-multiplying meat. Breeds: New Zealand White, California White, Flemish Giant. A doe produces 30–40 kits/year.",
    breeds: [
      { name: "New Zealand White", best: "Most popular, fast growth", weight: "2.5 kg at 12 weeks" },
      { name: "California White", best: "Dual purpose", weight: "2.3 kg at 12 weeks" },
      { name: "Flemish Giant", best: "Large meat", weight: "4–5 kg mature, slower" }
    ],
    housing: "Wire-mesh cages, single-tier or three-tier. Doe cage 80 × 60 × 45 cm with nest box. Buck cage similar.",
    feeding: [
      "Pellets (rabbit pellets): 100–150 g per adult per day.",
      "Forages: 200–300 g greens — Lucerne, sweet potato vines, kale, weeds (lacking poison).",
      "Always provide hay for fibre and water.",
      "Avoid wet greens (cause diarrhoea)."
    ],
    healthSchedule: [
      { time: "Quarterly", action: "Deworm; check ears for ear-mite." },
      { time: "Continuous", action: "Sanitise cages weekly; remove damp bedding." },
      { time: "Pregnancy", action: "Add nest box day 28; doe kindles day 31." }
    ],
    costsStartup10Does1Buck: [
      { name: "10 does + 1 buck (NZW, weaned 8 wk)", quantity: "11", unitPrice: 1500, total: 16500, supplier: "Rabbit breeders' association" },
      { name: "Cages (3-tier × 4 units)", quantity: "1 set", unitPrice: 25000, total: 25000, supplier: "Local fundi" },
      { name: "Feeders, drinkers, nest boxes", quantity: "Set", unitPrice: 4000, total: 4000, supplier: "Local agrovet" },
      { name: "First feed and meds", quantity: "Lump", unitPrice: 4000, total: 4000, supplier: "Local agrovet" }
    ],
    costsMonthly: [
      { name: "Pellets", quantity: "60 kg", unitPrice: 70, total: 4200, supplier: "Unga, Sigma" },
      { name: "Greens & hay (top-up)", quantity: "Variable", unitPrice: 1000, total: 1000, supplier: "Own farm" },
      { name: "Meds", quantity: "Monthly", unitPrice: 500, total: 500, supplier: "Agrovet" }
    ],
    output: {
      kitsPerDoePerYear: { low: 30, high: 40, unit: "(5–6 litters of 7 kits avg)" },
      slaughterWeight: { low: 2.0, high: 2.5, unit: "kg at 12 weeks" },
      sellingPrice: { low: 600, high: 900, unit: "KES per kg dressed (niche markets)" },
      annualMeat10Does: { low: 600, high: 1000, unit: "kg dressed" }
    },
    modernTips: [
      "Build market FIRST — rabbit meat is a niche; identify hotels, gyms, supermarkets before scaling.",
      "Keep meticulous breeding cards per doe — re-breed 14–21 days after kindling for max productivity.",
      "Sell rabbit urine to crop farmers as foliar fertilizer & repellent (KSh 100/L).",
      "Skins can be tanned for craft sales — extra income."
    ],
    localAlternatives: [
      "Sweet-potato vines, kale rejects, lucerne, weeds = 70% of forage need.",
      "Mix own pellets from maize bran, sunflower cake, lucerne meal, lime."
    ],
    farmerAdvice: [
      "⚠️ Build the market BEFORE scaling. Rabbit meat is a niche — many farmers can't sell what they breed.",
      "Re-breed does 14–21 days after kindling for maximum productivity (5–6 litters per year).",
      "Heat stress kills rabbits — keep cages shaded and ventilated, with cold clean water always available.",
      "Sell rabbit urine to crop farmers (KSh 100/L foliar fertilizer) and skins to crafters — 3 income streams from one animal.",
      "Avoid wet greens (cause fatal diarrhoea) — wilt vegetable trimmings before feeding."
    ],
    marketing: {
      channels: [
        { name: "RABAK (Rabbit Breeders Association of Kenya)", type: "Industry body & buyer linkage", bestFor: "Connects breeders to bulk buyers and exports", contact: "rabak.or.ke; county chapters", notes: "Aggregates producers; runs training; main source of premium market access." },
        { name: "Premium hotels & restaurants", type: "Hospitality buyers", bestFor: "Dressed rabbits ≥ 1.2 kg vacuum-packed", contact: "Carnivore, Tamarind, Java House, premium estates' chef contacts", notes: "Pay KSh 700–900/kg dressed; require steady supply and cold chain." },
        { name: "Health-conscious consumers / gyms / hospitals", type: "Niche retail", bestFor: "Lean white meat marketed for low-cholesterol diets", contact: "Gym networks, hospital nutritionists, organic-food groups", notes: "Premium niche; willing to pay 50%+ over regular meat for documented organic." },
        { name: "Specialty butcheries (Cleanshelf, Tuskys premium counters)", type: "Modern retail", bestFor: "Vacuum-packed cuts", contact: "Procurement officer at supermarket chain", notes: "Need branding, consistency, and a steady supply schedule." }
      ],
      tips: [
        "Build a confirmed buyer list BEFORE expanding — many rabbit projects fail because production runs ahead of market.",
        "Sell rabbit urine to vegetable farmers (KSh 100/L as foliar fertilizer + pest repellent) — meaningful side income.",
        "Tan and sell skins to leather crafters; combine with manure sales — 3 income streams per rabbit.",
        "Position as premium / organic from the start — branded labelling lifts retail value 30–50%."
      ]
    }
  }
};

module.exports = { crops, livestock };
