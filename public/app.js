const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const fmtKES = (n) => {
  if (typeof n !== "number" || !isFinite(n)) return "—";
  return "KSh " + n.toLocaleString("en-KE", { maximumFractionDigits: 0 });
};

const fmtRange = (low, high, unit) => {
  if (low === high) return `${low.toLocaleString("en-KE")} ${unit || ""}`.trim();
  return `${(+low).toLocaleString("en-KE")} – ${(+high).toLocaleString("en-KE")} ${unit || ""}`.trim();
};

const showSection = (id) => {
  $("#" + id).classList.remove("hidden");
  $("#" + id).scrollIntoView({ behavior: "smooth", block: "start" });
};

async function loadCatalog() {
  try {
    const res = await fetch("/api/catalog");
    const data = await res.json();
    const cropList = $("#cropList");
    const catalogGrid = $("#catalogGrid");
    
    const renderCatalogCard = (item, type) => {
      const card = document.createElement("div");
      card.className = "catalog-card";
      const imgUrl = item.image_url || (type === "crop" 
        ? varietyImageUrl(item.name, item.name, 0)
        : varietyImageUrl(item.name, item.name, 1));
      
      card.innerHTML = `
        <img src="${imgUrl}" alt="${item.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.classList.add('img-failed')" />
        <div class="catalog-card-content">
          <h4>${item.name}</h4>
          <p>${item.summary || ""}</p>
          <button type="button" class="secondary mini" onclick="document.querySelector('[name=${type}]').value = '${item.name}'; showSection('${type}s'); window.scrollTo(0, document.getElementById('${type}s').offsetTop - 20);">Plan this</button>
        </div>
      `;
      return card;
    };

    data.crops.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.name;
      cropList.appendChild(opt);
      catalogGrid.appendChild(renderCatalogCard(c, "crop"));
    });
    
    const animalList = $("#animalList");
    data.livestock.forEach((a) => {
      const opt = document.createElement("option");
      opt.value = a.name;
      animalList.appendChild(opt);
      catalogGrid.appendChild(renderCatalogCard(a, "animal"));
    });
    
    const status = $("#aiStatus");
    if (data.aiEnabled) {
      status.textContent = "🤖 AI agronomist online (Gemini)";
    } else {
      status.textContent = "📚 Running on built-in Kenya knowledge base — set GEMINI_API_KEY to unlock AI advice";
      status.style.background = "#fff3e3";
      status.style.color = "var(--warn)";
    }
  } catch (e) {
    $("#aiStatus").textContent = "Offline mode";
  }
}

$$(".big-card").forEach((btn) =>
  btn.addEventListener("click", () => showSection(btn.dataset.target))
);

const STOP_WORDS = new Set(["the","and","for","with","into","from","next","when","first","second","third","fourth","fifth","sixth","control","management"]);

const TITLE_HINTS = {
  "land preparation": "plowing",
  "preparation": "plowing",
  "planting": "planting",
  "weeding": "weeding",
  "top dressing": "fertilizer",
  "fertilization": "fertilizer",
  "fertilizer": "fertilizer",
  "pest": "pesticide",
  "disease": "spraying",
  "spraying": "spraying",
  "harvest": "harvest",
  "storage": "granary",
  "transplanting": "seedling",
  "transplant": "seedling",
  "nursery": "seedling",
  "earthing": "soil",
  "staking": "trellis",
  "training": "trellis",
  "irrigation": "irrigation",
  "site preparation": "farmland",
  "mulching": "mulch",
  "desuckering": "banana",
  "propping": "banana",
  "housing": "barn",
  "feeding": "feed",
  "milking": "milking",
  "vaccination": "veterinary",
  "health": "veterinary",
};

function pickKeyword(title) {
  const t = (title || "").toLowerCase();
  for (const k of Object.keys(TITLE_HINTS)) {
    if (t.includes(k)) return TITLE_HINTS[k];
  }
  const words = t.replace(/[^a-z\s&]/g, " ").split(/\s+/).filter((w) => w.length > 3 && !STOP_WORDS.has(w));
  return words[0] || "farm";
}

function imageForStep(step, contextName, idx) {
  const stepKw = pickKeyword(step.title);
  const ctxKw = (contextName || "").toLowerCase().split(/\s+/)[0] || "farming";
  return `https://images.pexels.com/photos/235925/pexels-photo-235925.jpeg?auto=compress&cs=tinysrgb&w=640&h=360&fit=crop`; // Stable fallback
}

function heroImageUrl(contextName) {
  const first = (contextName || "").toLowerCase().split(/\s+/)[0] || "farm";
  return `https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=1200&h=420&fit=crop`;
}

function varietyImageUrl(name, contextName, idx) {
  const q = (name || "").toLowerCase().replace(/\s+/g, ",");
  // Using a set of high-quality farming images from Pexels as diverse placeholders
  const images = [
    "https://images.pexels.com/photos/259280/pexels-photo-259280.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/1459331/pexels-photo-1459331.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/1112633/pexels-photo-1112633.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/235925/pexels-photo-235925.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
  ];
  return images[idx % images.length];
}

function renderProcedure(steps, contextName) {
  if (!Array.isArray(steps) || !steps.length) return "";
  return `<div class="section-block"><h4>Procedure</h4><ol class="steps">${steps
    .map(
      (s, i) => `<li>
      <strong>${s.title || ""}</strong>
      ${s.timing ? `<div class="timing">${s.timing}</div>` : ""}
      <div class="step-body">
        <img class="step-img" src="${imageForStep(s, contextName, i)}" alt="${(s.title || "").replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.classList.add('img-failed')" />
        <div class="step-text">${s.details || ""}</div>
      </div>
    </li>`
    )
    .join("")}</ol></div>`;
}

function renderAdvice(advice) {
  if (!Array.isArray(advice) || !advice.length) return "";
  return `<div class="advice-box">
    <h4>💡 Important advice for the farmer</h4>
    <ul class="advice-list">${advice.map((a) => `<li>${a}</li>`).join("")}</ul>
  </div>`;
}

function renderCosts(costs) {
  if (!costs || !Array.isArray(costs.items) || !costs.items.length) return "";
  const rows = costs.items
    .map(
      (i) => `<tr>
      <td>${i.name || ""}</td>
      <td>${i.quantity || ""}</td>
      <td class="num">${typeof i.unitPrice === "number" ? fmtKES(i.unitPrice) : "—"}</td>
      <td class="num">${typeof i.total === "number" ? fmtKES(i.total) : "—"}</td>
      <td>${i.supplier || ""}</td>
    </tr>`
    )
    .join("");
  return `<div class="section-block"><h4>Itemised cost breakdown</h4>
    <table class="cost-table">
      <thead><tr><th>Item</th><th>Qty</th><th class="num">Unit</th><th class="num">Total</th><th>Supplier</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td colspan="3">Total</td><td class="num">${fmtKES(costs.totalCost)}</td><td></td></tr></tfoot>
    </table></div>`;
}

function renderMetrics(plan) {
  const cells = [];
  cells.push(`<div class="metric"><div class="label">Total cost</div><div class="value">${fmtKES(plan.costs?.totalCost)}</div></div>`);
  if (plan.yield) {
    cells.push(`<div class="metric"><div class="label">Expected yield</div><div class="value">${fmtRange(plan.yield.low, plan.yield.high, plan.yield.unit)}</div></div>`);
  }
  if (plan.revenue) {
    const rLabel = plan.revenue.label || "Expected revenue";
    cells.push(`<div class="metric"><div class="label">${rLabel}</div><div class="value">${fmtKES(plan.revenue.low)} – ${fmtKES(plan.revenue.high).replace("KSh ", "")}</div></div>`);
  }
  if (plan.profit) {
    cells.push(`<div class="metric profit"><div class="label">Estimated profit</div><div class="value">${fmtKES(plan.profit.low)} – ${fmtKES(plan.profit.high).replace("KSh ", "")}</div></div>`);
  }
  return `<div class="metrics">${cells.join("")}</div>`;
}

function renderVarieties(vars, contextName) {
  if (!Array.isArray(vars) || !vars.length) return "";
  return `<div class="section-block"><h4>Recommended varieties / breeds</h4>
    <div class="varieties">${vars
      .map(
        (v, i) => `<div class="variety-card">
        <img class="variety-thumb" src="${varietyImageUrl(v.name, contextName, i)}" alt="${(v.name || "").replace(/"/g, "&quot;")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.classList.add('img-failed')" />
        <div class="variety-info">
          <div class="name">${v.name}</div>
          <div class="meta">${v.zone || v.best || ""}</div>
          <div class="meta">${v.maturity || v.milk || v.weight || v.eggs || ""}</div>
          <div class="meta">${v.supplier || ""}</div>
        </div>
      </div>`
      )
      .join("")}</div></div>`;
}

function renderTips(tips) {
  if (!Array.isArray(tips) || !tips.length) return "";
  return `<div class="section-block"><h4>Modern best practice</h4>
    <ul class="tips">${tips.map((t) => `<li>${t}</li>`).join("")}</ul></div>`;
}

function renderAlts(alts) {
  if (!Array.isArray(alts) || !alts.length) return "";
  return `<div class="section-block"><h4>Locally available alternatives (lower-cost)</h4>
    <ul class="alts">${alts.map((t) => `<li>${t}</li>`).join("")}</ul></div>`;
}

function renderHealthSchedule(sched) {
  if (!Array.isArray(sched) || !sched.length) return "";
  return `<div class="section-block"><h4>Health & vaccination schedule</h4>
    <table class="cost-table">
      <thead><tr><th>When</th><th>Action</th></tr></thead>
      <tbody>${sched
        .map((s) => `<tr><td>${s.time}</td><td>${s.action}</td></tr>`)
        .join("")}</tbody>
    </table></div>`;
}

function renderMarketing(mkt) {
  if (!mkt) return "";
  const channels = Array.isArray(mkt.channels) ? mkt.channels : [];
  const tips = Array.isArray(mkt.tips) ? mkt.tips : [];
  const cards = channels
    .map(
      (c) => `<div class="market-card">
      <div class="market-name">${c.name || ""}</div>
      ${c.type ? `<span class="market-type">${c.type}</span>` : ""}
      ${c.bestFor ? `<div class="market-row"><strong>Best for:</strong> ${c.bestFor}</div>` : ""}
      ${c.contact ? `<div class="market-row"><strong>How to reach:</strong> ${c.contact}</div>` : ""}
      ${c.notes ? `<div class="market-row market-notes">${c.notes}</div>` : ""}
    </div>`
    )
    .join("");
  return `<div class="section-block markets-block">
    <h4>🛒 Where & how to sell</h4>
    <p class="muted" style="margin:-4px 0 14px">After harvest, here's where to take your produce and how to get the best price:</p>
    <div class="markets-grid">${cards}</div>
    ${tips.length ? `<div class="market-tips"><h5>Marketing tips</h5><ul>${tips.map((t) => `<li>${t}</li>`).join("")}</ul></div>` : ""}
  </div>`;
}

function contextFromTitle(title) {
  const head = (title || "").split(/\s—|\s-\s/)[0] || "";
  return head.replace(/\(.*?\)/g, "").trim();
}

function renderPlan(plan) {
  const result = $("#result");
  const sourceTag = plan.source === "ai"
    ? `<span class="result-source ai">🤖 AI advice</span>`
    : `<span class="result-source">📚 Built-in knowledge base</span>`;
  result.classList.remove("hidden");
  const ctx = contextFromTitle(plan.title);
  const hero = ctx
    ? `<img class="hero-image" src="${heroImageUrl(ctx)}" alt="${ctx.replace(/"/g, "&quot;")}" referrerpolicy="no-referrer" onerror="this.classList.add('img-failed')" />`
    : "";
  result.innerHTML = `
    ${sourceTag}
    <h3>${plan.title || "Your plan"}</h3>
    ${hero}
    <p class="summary">${plan.summary || ""}</p>
    ${renderMetrics(plan)}
    ${renderAdvice(plan.farmerAdvice)}
    ${renderVarieties(plan.varieties || plan.breeds, ctx)}
    ${renderProcedure(plan.procedure, ctx)}
    ${renderHealthSchedule(plan.healthSchedule)}
    ${renderCosts(plan.costs)}
    ${renderMarketing(plan.marketing)}
    ${renderTips(plan.modernTips)}
    ${renderAlts(plan.localAlternatives)}
    <p class="muted" style="margin-top:18px">⚠️ Estimates are indicative for a typical Kenyan smallholder. Always verify current prices with your local agrovet and consult your sub-county agricultural / livestock officer.</p>
  `;
  result.scrollIntoView({ behavior: "smooth" });
}

async function submitPlan(formId, endpoint) {
  const form = $("#" + formId);
  const btn = form.querySelector("button");
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Generating plan…';

  try {
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    renderPlan(data);
  } catch (e) {
    alert("Could not generate plan: " + e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

$("#cropForm").addEventListener("submit", (e) => {
  e.preventDefault();
  submitPlan("cropForm", "/api/crop-plan");
});

$("#livestockForm").addEventListener("submit", (e) => {
  e.preventDefault();
  submitPlan("livestockForm", "/api/livestock-plan");
});

const chatLog = $("#chatLog");
function addChat(text, who) {
  const div = document.createElement("div");
  div.className = `chat-msg ${who}`;
  div.innerHTML = `<span class="bubble">${text.replace(/</g, "&lt;")}</span>`;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
}

$("#chatForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = e.target.message;
  const msg = input.value.trim();
  if (!msg) return;
  addChat(msg, "you");
  input.value = "";
  const thinking = document.createElement("div");
  thinking.className = "chat-msg bot";
  thinking.innerHTML = '<span class="bubble"><span class="spinner"></span> Thinking…</span>';
  chatLog.appendChild(thinking);
  chatLog.scrollTop = chatLog.scrollHeight;
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg }),
    });
    const data = await res.json();
    thinking.remove();
    addChat(data.reply || "(no reply)", "bot");
  } catch (e) {
    thinking.remove();
    addChat("Sorry, I couldn't reach the agronomist right now.", "bot");
  }
});

addChat("Hello! I'm your Kenya farming advisor. Ask me about crops, livestock, pests, soils, or markets and I'll give you a practical, local answer.", "bot");

loadCatalog();
