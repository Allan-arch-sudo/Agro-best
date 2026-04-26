const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const {
  crops,
  livestock,
  db,
  reload,
  listAll,
  getCrop,
  getLivestock,
  upsertCrop,
  upsertLivestock,
  deleteCrop,
  deleteLivestock,
} = require("./db");
const { seed } = require("./db/setup");

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type });
  res.end(body);
}

function sendJson(res, status, obj) {
  send(res, status, JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString() || "{}"));
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

function checkAdmin(req, res) {
  if (!ADMIN_TOKEN) {
    sendJson(res, 503, { error: "Admin disabled — set ADMIN_TOKEN env var to enable" });
    return false;
  }
  const auth = req.headers.authorization || "";
  const m = auth.match(/^Bearer\s+(.+)$/i);
  if (!m) {
    sendJson(res, 401, { error: "Missing bearer token" });
    return false;
  }
  const a = Buffer.from(m[1]);
  const b = Buffer.from(ADMIN_TOKEN);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    sendJson(res, 401, { error: "Invalid token" });
    return false;
  }
  return true;
}

async function handleAdmin(req, res, urlPath) {
  if (!checkAdmin(req, res)) return;

  if (req.method === "GET" && urlPath === "/api/admin/list") {
    return sendJson(res, 200, { ...listAll(), aiEnabled: !!GEMINI_API_KEY });
  }

  if (req.method === "POST" && urlPath === "/api/admin/reseed") {
    try {
      const result = seed(db, { force: true });
      reload();
      return sendJson(res, 200, { ok: true, ...result });
    } catch (e) {
      return sendJson(res, 500, { error: e.message });
    }
  }

  let m;
  if ((m = urlPath.match(/^\/api\/admin\/(crop|livestock)\/(.+)$/))) {
    const kind = m[1];
    const key = decodeURIComponent(m[2]);
    const isCrop = kind === "crop";
    const get = isCrop ? getCrop : getLivestock;
    const upsert = isCrop ? upsertCrop : upsertLivestock;
    const del = isCrop ? deleteCrop : deleteLivestock;

    if (req.method === "GET") {
      const data = get(key);
      if (!data) return sendJson(res, 404, { error: "not found" });
      return sendJson(res, 200, { key, data });
    }
    if (req.method === "PUT") {
      try {
        const data = await readBody(req);
        upsert(key, data);
        return sendJson(res, 200, { ok: true, key });
      } catch (e) {
        return sendJson(res, 400, { error: e.message });
      }
    }
    if (req.method === "DELETE") {
      const ok = del(key);
      if (!ok) return sendJson(res, 404, { error: "not found" });
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 405, { error: "method not allowed" });
  }

  return sendJson(res, 404, { error: "admin endpoint not found" });
}

async function callGemini(systemPrompt, userPrompt, { json = false } = {}) {
  if (!GEMINI_API_KEY) return null;
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
    const generationConfig = { temperature: 0.4, maxOutputTokens: 8192 };
    if (json) generationConfig.responseMimeType = "application/json";
    const body = {
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig,
    };
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await resp.json();
    if (!resp.ok) {
      console.error("Gemini error:", data);
      return null;
    }
    return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (e) {
    console.error("Gemini call failed:", e);
    return null;
  }
}

const SYSTEM_PROMPT = `You are "Agro Best", an expert agricultural extension officer for Kenyan smallholder farmers.

ALWAYS:
- Use Kenyan Shillings (KES / KSh) for all costs.
- Reference real Kenyan suppliers: Kenya Seed Co, KALRO, Simlaw, Royal Seed, Western Seed, Yara, Mavuno, MEA, Unga Farm Care, Sigma, Pembe, Twiga Chemicals, Osho Chemicals, Bayer, Syngenta, FMC.
- Reference Kenyan agro-ecological zones and counties (Trans Nzoia, Uasin Gishu, Nakuru, Nyandarua, Kiambu, Meru, Embu, Machakos, Kitui, Kakamega, Bungoma, Kisii, Kericho, Bomet, etc.).
- Recommend KEPHIS-certified seed and registered (PCPB) pesticides.
- Mention modern climate-smart practices: drip irrigation, push-pull, conservation tillage, IPM, soil testing (Cropnuts, KALRO).
- Suggest locally available, low-cost alternatives (manure, wood ash, neem, pyrethrum, Tithonia, Rhizobium BIOFIX).
- Quantities should be per acre (Kenyans use acres) unless specified otherwise.
- Be concise, practical, and number every step.
- If asked something dangerous (illegal pesticides, off-label use), refuse and recommend the registered alternative.

For PLAN requests, return STRICT JSON only — no markdown fences, no commentary outside the JSON object — matching exactly this schema:
{
  "title": "string",
  "summary": "string (2-3 sentences)",
  "procedure": [{"step": 1, "title": "string", "timing": "string", "details": "string"}],
  "costs": {
    "items": [{"name": "string", "quantity": "string", "unitPrice": number, "total": number, "supplier": "string"}],
    "totalCost": number,
    "currency": "KES"
  },
  "yield": {"low": number, "high": number, "unit": "string"},
  "marketPrice": {"low": number, "high": number, "unit": "string"},
  "revenue": {"low": number, "high": number, "currency": "KES"},
  "profit": {"low": number, "high": number, "currency": "KES"},
  "modernTips": ["string"],
  "localAlternatives": ["string"],
  "farmerAdvice": ["string — critical do/don'ts, financial wisdom, market warnings, common mistakes to avoid"],
  "marketing": {
    "channels": [{"name": "string (real Kenyan buyer)", "type": "string", "bestFor": "string", "contact": "string", "notes": "string"}],
    "tips": ["string — practical advice on getting better prices, timing, branding, value-add"]
  }
}

For CHAT requests, respond in plain text, max 200 words, with practical advice tailored to Kenya.`;

function totalCosts(items) {
  return items.reduce((s, it) => s + (it.total || 0), 0);
}

function scaleItems(items, factor) {
  return items.map((it) => ({
    ...it,
    quantity: it.quantity,
    total: Math.round(it.total * factor),
  }));
}

function fallbackCropPlan({ crop, area, location, season }) {
  const key = (crop || "").trim().toLowerCase().replace(/\s+/g, "");
  const data = crops[key] || crops[Object.keys(crops).find((k) => key.includes(k))];
  const acres = Math.max(0.1, parseFloat(area) || 1);

  if (!data) {
    return {
      title: `${crop || "Crop"} plan — ${acres} acres in ${location || "Kenya"}`,
      summary: `We don't have a detailed Kenya-specific template for "${crop}" yet. Below is a generic plan; speak to your sub-county agricultural officer for variety recommendations and run a soil test through Cropnuts or KALRO.`,
      procedure: [
        { step: 1, title: "Soil test & land prep", timing: "1 month before rains", details: "Test soil through Cropnuts (~KSh 2,500) for pH and nutrient profile. Plough deeply, harrow to fine tilth, apply manure if available." },
        { step: 2, title: "Source certified seed", timing: "2–3 weeks before planting", details: "Buy from KEPHIS-registered agrodealers. Avoid recycled seed for hybrids." },
        { step: 3, title: "Plant on first reliable rains", timing: "Onset of rains", details: "Follow recommended spacing for the crop. Apply DAP at planting." },
        { step: 4, title: "Weed and top-dress", timing: "3–6 weeks after emergence", details: "Use approved herbicides or hand-weed. Top-dress with CAN/urea." },
        { step: 5, title: "Pest & disease management", timing: "Throughout", details: "Scout weekly, use IPM, only apply PCPB-registered pesticides." },
        { step: 6, title: "Harvest, dry, store", timing: "When mature", details: "Dry properly to safe moisture. Store in clean hermetic bags." },
      ],
      costs: { items: [
        { name: "Soil test", quantity: "1", unitPrice: 2500, total: 2500, supplier: "Cropnuts / KALRO" },
        { name: "Seed (estimate)", quantity: "1 acre", unitPrice: 5000, total: 5000, supplier: "KEPHIS-registered agrodealer" },
        { name: "DAP fertilizer", quantity: "50 kg", unitPrice: 6500, total: 6500, supplier: "Yara / Mavuno" },
        { name: "CAN top-dress", quantity: "50 kg", unitPrice: 4500, total: 4500, supplier: "Local agrovet" },
        { name: "Herbicide / pesticide programme", quantity: "Lump sum", unitPrice: 4000, total: 4000, supplier: "Twiga / Osho" },
        { name: "Land prep & labour", quantity: "Lump sum", unitPrice: 8000, total: 8000, supplier: "Local" },
      ], totalCost: 30500 * acres, currency: "KES" },
      yield: { low: 0, high: 0, unit: "Consult sub-county agricultural officer" },
      marketPrice: { low: 0, high: 0, unit: "Varies" },
      revenue: { low: 0, high: 0, currency: "KES" },
      profit: { low: 0, high: 0, currency: "KES" },
      modernTips: [
        "Run a Cropnuts soil test before each planting season.",
        "Always buy KEPHIS-certified seed.",
        "Use IPM (cultural + biological + minimal chemical).",
      ],
      localAlternatives: [
        "Use composted farm manure to cut DAP cost.",
        "Wood ash, neem extract and Tithonia compost are cheap soil-improvers.",
      ],
      farmerAdvice: [
        "⚠️ Always source seed from KEPHIS-registered dealers — counterfeit and recycled seed is the #1 cause of poor yields.",
        "Identify your buyer / market BEFORE planting. Crops with no off-take become losses.",
        "Insure against drought via ACRE Africa or Pula — automatic payouts in dry years for KSh 350+/acre.",
        "Visit your sub-county agricultural officer for free, region-specific recommendations.",
      ],
      marketing: {
        channels: [
          { name: "Wakulima, Marikiti, Karatina, Kongowea, Kibuye markets", type: "Wholesale markets", bestFor: "Most fresh produce", contact: "Direct, daily 4–10 AM", notes: "Network with several wholesalers; arrive early." },
          { name: "Twiga Foods / SokoFresh", type: "B2B aggregator apps", bestFor: "Steady volumes for urban vendors", contact: "Twiga Foods app; SokoFresh portal", notes: "Register as supplier; need consistent quality." },
          { name: "Schools, hospitals, prisons, hotels", type: "Institutional", bestFor: "Steady contract supply", contact: "Sub-county supplies; IFMIS portal; chefs", notes: "Predictable demand. Easier through a co-operative." },
          { name: "Co-operatives & farmer groups", type: "Aggregation", bestFor: "Bulk pricing & input access", contact: "Local sub-county co-op office", notes: "Often the difference between profit and loss for smallholders." },
        ],
        tips: [
          "Track current prices on AMIS Kenya (amis.co.ke) or M-Farm short-code 4040 before you sell.",
          "Group with neighbours to bulk supply — buyers pay 10–25% more for guaranteed volume.",
          "Add value (clean, sort, grade, brand) — 20–50% premium over un-graded produce.",
          "Identify a buyer BEFORE planting; never grow speculatively without an off-take plan.",
        ],
      },
    };
  }

  const items = scaleItems(data.costsPerAcre, acres);
  const totalCost = totalCosts(items);
  const yieldLow = data.yield.low * acres;
  const yieldHigh = data.yield.high * acres;
  const revLow = yieldLow * data.marketPrice.low;
  const revHigh = yieldHigh * data.marketPrice.high;

  return {
    title: `${data.name} plan — ${acres} acres in ${location || "Kenya"}${season ? ", " + season : ""}`,
    summary: data.summary + (data.varieties ? " Recommended varieties: " + data.varieties.map((v) => v.name).join(", ") + "." : ""),
    procedure: data.procedure,
    costs: { items, totalCost, currency: "KES" },
    yield: { low: Math.round(yieldLow * 10) / 10, high: Math.round(yieldHigh * 10) / 10, unit: (acres === 1 ? data.yield.unit : data.yield.unit.replace(/\s*per acre\s*/gi, " ").trim() + ` total (${acres} acres)`) },
    marketPrice: data.marketPrice,
    revenue: { low: Math.round(revLow), high: Math.round(revHigh), currency: "KES" },
    profit: { low: Math.round(revLow - totalCost), high: Math.round(revHigh - totalCost), currency: "KES" },
    modernTips: data.modernTips,
    localAlternatives: data.localAlternatives,
    farmerAdvice: data.farmerAdvice,
    marketing: data.marketing,
    varieties: data.varieties,
  };
}

function fallbackLivestockPlan({ animal, count, purpose, location }) {
  const key = (animal || "").trim().toLowerCase().replace(/\s+/g, "-");
  const data =
    livestock[key] ||
    livestock[Object.keys(livestock).find((k) => key.includes(k.replace(/-/g, "")) || k.includes(key))];
  const head = Math.max(1, parseInt(count) || 1);

  if (!data) {
    return {
      title: `${animal || "Livestock"} enterprise — ${head} head in ${location || "Kenya"}`,
      summary: `We don't have a detailed Kenya-specific template for "${animal}" yet. Visit your sub-county livestock officer or KALRO for breed and feed recommendations.`,
      procedure: [
        { step: 1, title: "Plan housing", timing: "Before stocking", details: "Build housing appropriate to species and climate. Ensure ventilation and dry floors." },
        { step: 2, title: "Source from registered breeders", timing: "Pre-stocking", details: "Buy healthy stock from registered breeders or KALRO. Insist on health records." },
        { step: 3, title: "Vaccination & deworming", timing: "On arrival", details: "Vaccinate per species protocol; deworm and treat for ectoparasites." },
        { step: 4, title: "Feeding programme", timing: "Daily", details: "Match ration to age and production stage. Always provide clean water." },
        { step: 5, title: "Records & monitoring", timing: "Daily", details: "Record births, deaths, feeding, treatments. Monitor weight and production weekly." },
      ],
      costs: { items: [], totalCost: 0, currency: "KES" },
      yield: { low: 0, high: 0, unit: "Consult sub-county livestock officer" },
      marketPrice: { low: 0, high: 0, unit: "Varies" },
      revenue: { low: 0, high: 0, currency: "KES" },
      profit: { low: 0, high: 0, currency: "KES" },
      modernTips: [
        "Insist on registered breeders and proper records.",
        "Biosecurity matters: limit visitors and disinfect entry points.",
        "Join a relevant breeders' association for support and markets.",
      ],
      localAlternatives: [
        "Use farm-grown forages (Napier, sweet-potato vines, Calliandra) where possible.",
        "Black-soldier-fly larvae cut feed cost in poultry/pigs.",
      ],
      farmerAdvice: [
        "⚠️ Vaccination is non-negotiable — most catastrophic losses come from preventable diseases.",
        "Quarantine new animals 2–4 weeks before mixing with the herd / flock.",
        "Keep written records (births, deaths, feed, treatments) — without them, you can't manage.",
        "Identify the market BEFORE stocking. Niche species especially (rabbits, geese, quail) need committed buyers first.",
      ],
      marketing: {
        channels: [
          { name: "Local livestock markets / auction days", type: "Live-animal markets", bestFor: "Mature animals", contact: "County livestock officer can list market days near you", notes: "Cash sale, demand fluctuates. Bring well-conditioned animals." },
          { name: "Butcheries & nyama choma joints", type: "Direct meat buyers", bestFor: "Mature animals for slaughter", contact: "Local butchers, hotels, eateries", notes: "Build relationships; consistent quality earns better repeat prices." },
          { name: "Co-operatives / breeders' associations", type: "Aggregation & breeding stock", bestFor: "Group sales, premium breeding stock", contact: "County co-op office; species-specific associations", notes: "Often the only way to access processors and export markets." },
          { name: "Direct to consumers", type: "Premium retail", bestFor: "Niche species with health-conscious buyers", contact: "WhatsApp groups, estate buying clubs", notes: "Earns 30–50% premium but requires logistics and consistency." },
        ],
        tips: [
          "Live-animal markets reward animals in good condition — finish with quality feed for 2–4 weeks before sale.",
          "Festive seasons (Christmas, Easter, Eid, Diwali) lift meat prices 20–40% — time slaughter accordingly.",
          "Records of vaccination, parentage and weight history fetch more — buyers pay for traceability.",
          "Selling breeding stock is usually 2–3× more profitable than selling for slaughter.",
        ],
      },
    };
  }

  let baseN = 1;
  let startupBase = [];
  let recurringBase = [];
  let recurringPeriod = "monthly";
  let recurringLabel = "Monthly";

  if (data.costsStartup100) { baseN = 100; startupBase = data.costsStartup100; }
  else if (data.costsStartup5) { baseN = 5; startupBase = data.costsStartup5; }
  else if (data.costsStartup10Does1Buck) { baseN = 10; startupBase = data.costsStartup10Does1Buck; }
  else if (data.costsStartup) { baseN = 1; startupBase = data.costsStartup; }

  if (data.costsMonthlyLaying100) { recurringBase = data.costsMonthlyLaying100; recurringPeriod = "monthly"; recurringLabel = "Monthly (laying)"; if (baseN === 1) baseN = 100; }
  else if (data.costsMonthly5) { recurringBase = data.costsMonthly5; recurringPeriod = "monthly"; recurringLabel = "Monthly"; }
  else if (data.costsMonthly) { recurringBase = data.costsMonthly; recurringPeriod = "monthly"; recurringLabel = "Monthly"; }
  else if (data.costsPerCycle100) { recurringBase = data.costsPerCycle100; recurringPeriod = "cycle"; recurringLabel = "Per 6-week cycle"; baseN = 100; }
  else if (data.costsCycle10Fatteners) { recurringBase = data.costsCycle10Fatteners; recurringPeriod = "cycle"; recurringLabel = "Per 5–6 month cycle"; baseN = 10; }

  const factor = head / baseN;
  const scaledStartup = startupBase.map((i) => ({ ...i, total: Math.round((i.total || 0) * factor) }));
  const scaledRecurring = recurringBase.map((i) => ({ ...i, total: Math.round((i.total || 0) * factor) }));
  const startupTotal = scaledStartup.reduce((s, i) => s + (i.total || 0), 0);
  const recurringTotal = scaledRecurring.reduce((s, i) => s + (i.total || 0), 0);

  const items = [
    ...scaledStartup.map((i) => ({ ...i, name: `Setup: ${i.name}` })),
    ...scaledRecurring.map((i) => ({ ...i, name: `${recurringLabel}: ${i.name}` })),
  ];

  const out = data.output || {};
  let yieldObj = { low: 0, high: 0, unit: "see procedure" };
  let revLow = 0, revHigh = 0;
  let revenueLabel = "Monthly revenue";
  let revenuePeriod = "monthly";

  if (out.milkPerDay && out.milkPrice) {
    const mLow = out.milkPerDay.low * head;
    const mHigh = out.milkPerDay.high * head;
    yieldObj = { low: Math.round(mLow * 10) / 10, high: Math.round(mHigh * 10) / 10, unit: "L milk per day" };
    revLow = Math.round(mLow * out.milkPrice.low * 30);
    revHigh = Math.round(mHigh * out.milkPrice.high * 30);
    revenueLabel = "Monthly milk revenue";
  } else if (out.eggsPerDayAtPeak && out.eggPrice) {
    const eLow = (out.eggsPerDayAtPeak.low * head) / 100;
    const eHigh = (out.eggsPerDayAtPeak.high * head) / 100;
    yieldObj = { low: Math.round(eLow), high: Math.round(eHigh), unit: "eggs per day (peak)" };
    revLow = Math.round(eLow * out.eggPrice.low * 30);
    revHigh = Math.round(eHigh * out.eggPrice.high * 30);
    revenueLabel = "Monthly egg revenue (at peak)";
  } else if (out.liveWeight && out.sellingPrice) {
    const mortMid = ((out.mortality?.low || 5) + (out.mortality?.high || 7)) / 200;
    const surv = head * (1 - mortMid);
    yieldObj = { low: Math.round(out.liveWeight.low * surv * 10) / 10, high: Math.round(out.liveWeight.high * surv * 10) / 10, unit: "kg live per 6-week cycle (after mortality)" };
    revLow = Math.round(out.liveWeight.low * surv * out.sellingPrice.low);
    revHigh = Math.round(out.liveWeight.high * surv * out.sellingPrice.high);
    revenueLabel = "Revenue per 6-week cycle";
    revenuePeriod = "cycle";
  } else if (out.annualMeat10Does && out.sellingPrice) {
    const meatLow = (out.annualMeat10Does.low * head) / 10;
    const meatHigh = (out.annualMeat10Does.high * head) / 10;
    yieldObj = { low: Math.round(meatLow), high: Math.round(meatHigh), unit: "kg dressed meat per year" };
    revLow = Math.round(meatLow * out.sellingPrice.low);
    revHigh = Math.round(meatHigh * out.sellingPrice.high);
    revenueLabel = "Annual meat revenue";
    revenuePeriod = "annual";
  } else if (out.slaughterWeight && out.sellingPrice) {
    const wLow = out.slaughterWeight.low * head;
    const wHigh = out.slaughterWeight.high * head;
    yieldObj = { low: Math.round(wLow), high: Math.round(wHigh), unit: "kg live per 5–6 month cycle" };
    revLow = Math.round(wLow * out.sellingPrice.low);
    revHigh = Math.round(wHigh * out.sellingPrice.high);
    revenueLabel = "Revenue per 5–6 month cycle";
    revenuePeriod = "cycle";
  }

  let costsForProfit = recurringTotal;
  if (revenuePeriod === "annual" && recurringPeriod === "monthly") costsForProfit = recurringTotal * 12;
  const profitLow = Math.round(revLow - costsForProfit);
  const profitHigh = Math.round(revHigh - costsForProfit);

  return {
    title: `${data.name} — ${head} head${location ? " in " + location : ""}${purpose ? " (" + purpose + ")" : ""}`,
    summary: data.summary,
    breeds: data.breeds,
    housing: data.housing,
    feeding: data.feeding,
    healthSchedule: data.healthSchedule,
    procedure: [
      { step: 1, title: "Housing", timing: "Before stocking", details: data.housing },
      ...(data.feeding || []).map((f, i) => ({ step: i + 2, title: `Feeding step ${i + 1}`, timing: "Daily", details: f })),
    ],
    costs: { items, totalCost: startupTotal + recurringTotal, currency: "KES" },
    yield: yieldObj,
    marketPrice: out.milkPrice || out.eggPrice || out.sellingPrice || { low: 0, high: 0, unit: "varies" },
    revenue: { low: revLow, high: revHigh, currency: "KES", label: revenueLabel },
    profit: { low: profitLow, high: profitHigh, currency: "KES" },
    modernTips: data.modernTips,
    localAlternatives: data.localAlternatives,
    farmerAdvice: data.farmerAdvice,
    marketing: data.marketing,
    output: out,
  };
}

async function handleCropPlan(body) {
  const fb = fallbackCropPlan(body);
  if (!GEMINI_API_KEY) return { source: "knowledge-base", ...fb };

  const prompt = `Generate a crop production plan for a Kenyan farmer.

Crop: ${body.crop}
Land size: ${body.area} acres
Location (county): ${body.location || "Kenya"}
Season: ${body.season || "next rains"}

Return STRICT JSON matching the schema in your system instructions. Scale all costs and yields to the given acreage. Use realistic 2025/2026 Kenyan retail prices. If unsure of a number, use a sensible mid-range estimate and explain in 'summary'.`;

  const text = await callGemini(SYSTEM_PROMPT, prompt, { json: true });
  if (!text) return { source: "knowledge-base", ...fb };
  try {
    const cleaned = text.replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
    const parsed = JSON.parse(cleaned);
    return { source: "ai", ...parsed };
  } catch (e) {
    console.error("Gemini JSON parse failed for crop plan:", e.message, "\nFirst 400 chars:", text.slice(0, 400));
    return { source: "knowledge-base", ...fb };
  }
}

async function handleLivestockPlan(body) {
  const fb = fallbackLivestockPlan(body);
  if (!GEMINI_API_KEY) return { source: "knowledge-base", ...fb };

  const prompt = `Generate a livestock enterprise plan for a Kenyan farmer.

Animal: ${body.animal}
Number: ${body.count}
Purpose: ${body.purpose || "general"}
Location (county): ${body.location || "Kenya"}

Return STRICT JSON matching the schema in your system instructions. Include startup AND monthly recurring costs as line items in costs.items. Use realistic 2025/2026 Kenyan retail prices.`;

  const text = await callGemini(SYSTEM_PROMPT, prompt, { json: true });
  if (!text) return { source: "knowledge-base", ...fb };
  try {
    const cleaned = text.replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
    const parsed = JSON.parse(cleaned);
    return { source: "ai", ...parsed };
  } catch (e) {
    console.error("Gemini JSON parse failed for livestock plan:", e.message, "\nFirst 400 chars:", text.slice(0, 400));
    return { source: "knowledge-base", ...fb };
  }
}

const fallbackChat = (q) => {
  const text = (q || "").toLowerCase();
  if (text.includes("fall armyworm") || text.includes("faw"))
    return "Fall armyworm is best managed with an integrated approach: scout weekly from emergence, hand-pick egg masses on lower leaves, use pheromone traps (FAW-Trapper at ~KSh 1,500), and as a last resort apply Coragen (chlorantraniliprole) or Belt at label rate, rotating chemistries every spray. Consider push-pull (Desmodium intercrop + Napier border) for long-term suppression. Avoid spraying after tasseling.";
  if (text.includes("aflatoxin"))
    return "To prevent aflatoxin in maize: harvest at the right moisture, dry to ≤13.5% before shelling, use hermetic bags (PICS, GrainPro) or Actellic Super dust, never mix with mouldy grain, and consider Aflasafe (KALRO biocontrol) applied at flowering — it cuts contamination by 80–90%.";
  if (text.includes("dairy") || text.includes("milk"))
    return "Three quick wins for more milk: (1) feed a TMR — chop & mix Napier, hay, dairy meal & minerals; (2) plant 0.25 acre Napier + 0.1 acre lucerne per cow; (3) supply clean water all day (a cow drinks 60–100 L). Join a cooperative for steady payments and breed using sexed semen from KAGRC (≈ KSh 2,500) for heifer calves.";
  if (text.includes("organic"))
    return "Practical organic shifts in Kenya: replace half of DAP with composted manure (4 t/acre), use Rhizobium BIOFIX on legumes, deploy push-pull for FAW & stem borers, and rotate pyrethrum + neem extracts for soft-bodied pests. Target premium markets (Zucchini, Greenspoon, Sylvia's Basket) for 30–50% price uplift.";
  return "Tell me your crop or animal, your county, and what you're trying to solve — yield, pest pressure, cost, or market — and I'll give you a Kenya-specific plan. For now, two universal wins: (1) test your soil through Cropnuts (~KSh 2,500) before each season, and (2) buy KEPHIS-certified seed only.";
};

async function handleChat(body) {
  if (!GEMINI_API_KEY) return { source: "knowledge-base", reply: fallbackChat(body.message) };
  const text = await callGemini(SYSTEM_PROMPT, `Farmer asks: ${body.message}\n\nAnswer in plain text, max 200 words, Kenya-specific.`);
  if (!text) return { source: "knowledge-base", reply: fallbackChat(body.message) };
  return { source: "ai", reply: text };
}

function serveStatic(req, res) {
  let urlPath = req.url.split("?")[0];
  if (urlPath === "/") urlPath = "/index.html";
  if (urlPath === "/admin") urlPath = "/admin.html";
  const filePath = path.join(__dirname, "public", urlPath);
  if (!filePath.startsWith(path.join(__dirname, "public"))) {
    return send(res, 403, "forbidden", "text/plain");
  }
  fs.readFile(filePath, (err, data) => {
    if (err) return send(res, 404, "not found", "text/plain");
    const ext = path.extname(filePath).toLowerCase();
    send(res, 200, data, MIME[ext] || "application/octet-stream");
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = req.url.split("?")[0];

  if (urlPath.startsWith("/api/admin/")) {
    return handleAdmin(req, res, urlPath);
  }

  if (req.method === "POST" && req.url === "/api/crop-plan") {
    try {
      const body = await readBody(req);
      const result = await handleCropPlan(body);
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }
  if (req.method === "POST" && req.url === "/api/livestock-plan") {
    try {
      const body = await readBody(req);
      const result = await handleLivestockPlan(body);
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }
  if (req.method === "POST" && req.url === "/api/chat") {
    try {
      const body = await readBody(req);
      const result = await handleChat(body);
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }
  if (req.method === "GET" && req.url === "/api/catalog") {
    return sendJson(res, 200, {
      crops: Object.entries(crops).map(([k, v]) => ({ key: k, name: v.name })),
      livestock: Object.entries(livestock).map(([k, v]) => ({ key: k, name: v.name })),
      aiEnabled: !!GEMINI_API_KEY,
    });
  }
  if (req.method === "GET") return serveStatic(req, res);
  send(res, 405, "method not allowed", "text/plain");
});

server.listen(PORT, () => {
  console.log(`\n🌾  Agro Best running at http://localhost:${PORT}`);
  console.log(`AI agent:  ${GEMINI_API_KEY ? `ENABLED (${GEMINI_MODEL})` : "DISABLED — using built-in Kenya knowledge base"}`);
  console.log(`Admin UI:  ${ADMIN_TOKEN ? `ENABLED at /admin` : "DISABLED — set ADMIN_TOKEN env var to enable editing"}`);
  console.log(``);
});
