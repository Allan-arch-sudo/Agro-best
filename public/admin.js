const $ = (sel) => document.querySelector(sel);

const TOKEN_KEY = "agroAdminToken";
let token = localStorage.getItem(TOKEN_KEY) || "";

const STARTER_CROP = {
  name: "",
  summary: "",
  varieties: [
    { name: "", maturity: "", zone: "", supplier: "" }
  ],
  procedure: [
    { step: 1, title: "", timing: "", details: "" }
  ],
  costsPerAcre: [
    { name: "", quantity: "", unitPrice: 0, total: 0, supplier: "" }
  ],
  yield: { low: 0, high: 0, unit: "kg per acre" },
  marketPrice: { low: 0, high: 0, unit: "KSh/kg" },
  modernTips: [],
  localAlternatives: [],
  farmerAdvice: [],
  marketing: {
    channels: [
      { name: "", type: "", bestFor: "", contact: "", notes: "" }
    ],
    tips: []
  }
};

const STARTER_LIVESTOCK = {
  name: "",
  summary: "",
  breeds: [
    { name: "", best: "" }
  ],
  housing: "",
  feeding: [],
  healthSchedule: [
    { time: "", action: "" }
  ],
  costsStartup: [
    { name: "", quantity: "", unitPrice: 0, total: 0, supplier: "" }
  ],
  costsMonthly: [
    { name: "", quantity: "", unitPrice: 0, total: 0, supplier: "" }
  ],
  output: {},
  modernTips: [],
  localAlternatives: [],
  farmerAdvice: [],
  marketing: {
    channels: [
      { name: "", type: "", bestFor: "", contact: "", notes: "" }
    ],
    tips: []
  }
};

async function api(path, options = {}) {
  const headers = { ...(options.headers || {}), Authorization: `Bearer ${token}` };
  if (options.body && typeof options.body !== "string") {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(options.body);
  }
  const res = await fetch(path, { ...options, headers });
  let data = {};
  try { data = await res.json(); } catch {}
  if (res.status === 401) { signOut(); throw new Error(data.error || "Unauthorized"); }
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

function showStatus(msg, kind = "ok") {
  const el = $("#status");
  el.textContent = msg;
  el.className = `status-toast status-${kind}`;
  el.classList.remove("hidden");
  clearTimeout(showStatus._t);
  showStatus._t = setTimeout(() => el.classList.add("hidden"), 3000);
}

function showLogin(error = "") {
  $("#login").classList.remove("hidden");
  $("#dashboard").classList.add("hidden");
  $("#editor").classList.add("hidden");
  $("#loginError").textContent = error;
}

function showDashboard() {
  $("#login").classList.add("hidden");
  $("#dashboard").classList.remove("hidden");
  $("#editor").classList.add("hidden");
  loadList();
}

function showEditor() {
  $("#login").classList.add("hidden");
  $("#dashboard").classList.add("hidden");
  $("#editor").classList.remove("hidden");
  $("#editor").scrollIntoView({ behavior: "smooth" });
}

function signOut() {
  token = "";
  localStorage.removeItem(TOKEN_KEY);
  showLogin();
}

async function tryAutoLogin() {
  if (!token) return showLogin();
  try {
    await api("/api/admin/list");
    showDashboard();
  } catch (e) {
    showLogin(e.message === "Unauthorized" ? "" : e.message);
  }
}

function fmtDate(unix) {
  if (!unix) return "—";
  return new Date(unix * 1000).toLocaleString("en-KE", {
    year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit"
  });
}

function renderTable(rows, kind) {
  if (!rows.length) {
    return `<p class="muted">No ${kind} entries yet. Click "+ Add new ${kind}" to create one.</p>`;
  }
  return `<table class="cost-table admin-table">
    <thead>
      <tr>
        <th>Key</th>
        <th>Name</th>
        <th>Summary</th>
        <th>Updated</th>
        <th class="actions-col">Actions</th>
      </tr>
    </thead>
    <tbody>${rows.map((r) => `
      <tr>
        <td><code>${r.key}</code></td>
        <td>${escape(r.name)}</td>
        <td class="summary-cell">${escape((r.summary || "").slice(0, 100))}${(r.summary || "").length > 100 ? "…" : ""}</td>
        <td class="muted">${fmtDate(r.updated_at)}</td>
        <td class="actions-col">
          <button class="btn-edit" data-edit="${kind}" data-key="${r.key}">Edit</button>
          <button class="btn-delete" data-delete="${kind}" data-key="${r.key}" data-name="${escape(r.name)}">Delete</button>
        </td>
      </tr>`).join("")}
    </tbody>
  </table>`;
}

function escape(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function loadList() {
  $("#cropsList").innerHTML = "Loading…";
  $("#livestockList").innerHTML = "Loading…";
  try {
    const data = await api("/api/admin/list");
    $("#cropsList").innerHTML = renderTable(data.crops, "crop");
    $("#livestockList").innerHTML = renderTable(data.livestock, "livestock");
  } catch (e) {
    $("#cropsList").innerHTML = `<p class="login-error">Failed to load: ${escape(e.message)}</p>`;
    $("#livestockList").innerHTML = "";
  }
}

let editorState = { kind: null, key: null, isNew: true };

async function openEditor(kind, key) {
  const isNew = !key;
  editorState = { kind, key: key || null, isNew };
  $("#editorTitle").textContent = isNew
    ? `New ${kind}`
    : `Edit ${kind}: ${key}`;
  $("#editorError").textContent = "";
  const keyInput = $("#editorForm [name=key]");
  const dataInput = $("#editorForm [name=data]");
  keyInput.disabled = !isNew;
  keyInput.value = key || "";

  if (isNew) {
    const starter = kind === "crop" ? STARTER_CROP : STARTER_LIVESTOCK;
    dataInput.value = JSON.stringify(starter, null, 2);
    showEditor();
    return;
  }

  dataInput.value = "Loading…";
  showEditor();
  try {
    const res = await api(`/api/admin/${kind}/${encodeURIComponent(key)}`);
    dataInput.value = JSON.stringify(res.data, null, 2);
  } catch (e) {
    dataInput.value = "";
    $("#editorError").textContent = `Failed to load: ${e.message}`;
  }
}

async function saveEditor(e) {
  e.preventDefault();
  const form = e.target;
  const key = form.key.value.trim();
  const dataRaw = form.data.value.trim();
  $("#editorError").textContent = "";

  if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(key)) {
    $("#editorError").textContent = "Key must be lowercase letters/digits/hyphens (max 64 chars).";
    return;
  }

  let data;
  try {
    data = JSON.parse(dataRaw);
  } catch (err) {
    $("#editorError").textContent = `Invalid JSON: ${err.message}`;
    return;
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    $("#editorError").textContent = "JSON must be an object.";
    return;
  }
  if (!data.name) {
    $("#editorError").textContent = "JSON must include a 'name' field.";
    return;
  }

  const submitBtn = form.querySelector('button[type=submit]');
  submitBtn.disabled = true;
  const originalText = submitBtn.textContent;
  submitBtn.innerHTML = '<span class="spinner"></span> Saving…';

  try {
    await api(`/api/admin/${editorState.kind}/${encodeURIComponent(key)}`, {
      method: "PUT",
      body: data,
    });
    showStatus(`Saved ${editorState.kind}: ${key}`);
    showDashboard();
  } catch (err) {
    $("#editorError").textContent = `Save failed: ${err.message}`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
}

async function deleteEntry(kind, key, name) {
  if (!confirm(`Delete ${kind} "${name}" (${key})?\n\nThis cannot be undone (but you can re-seed from data/knowledge.js if it was an original entry).`)) return;
  try {
    await api(`/api/admin/${kind}/${encodeURIComponent(key)}`, { method: "DELETE" });
    showStatus(`Deleted ${kind}: ${key}`);
    loadList();
  } catch (e) {
    showStatus(`Delete failed: ${e.message}`, "err");
  }
}

async function reseed() {
  if (!confirm("Reseed will OVERWRITE every crop and livestock entry in the DB with the contents of data/knowledge.js.\n\nAny edits or new entries you've made through this admin UI will be lost.\n\nProceed?")) return;
  const btn = $("#reseedBtn");
  btn.disabled = true;
  const original = btn.textContent;
  btn.innerHTML = '<span class="spinner"></span> Reseeding…';
  try {
    const res = await api("/api/admin/reseed", { method: "POST", body: {} });
    showStatus(`Reseeded ${res.seededCrops || 0} crops and ${res.seededLs || 0} livestock`);
    loadList();
  } catch (e) {
    showStatus(`Reseed failed: ${e.message}`, "err");
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
}

$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = e.target.token.value.trim();
  if (!t) return;
  token = t;
  try {
    await api("/api/admin/list");
    localStorage.setItem(TOKEN_KEY, token);
    e.target.reset();
    showDashboard();
  } catch (err) {
    token = "";
    showLogin(err.message === "Unauthorized" ? "Invalid token" : err.message);
  }
});

$("#signoutBtn").addEventListener("click", signOut);
$("#reseedBtn").addEventListener("click", reseed);
$("#editorCancel").addEventListener("click", showDashboard);
$("#editorCancel2").addEventListener("click", showDashboard);
$("#editorForm").addEventListener("submit", saveEditor);

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) return openEditor(addBtn.dataset.add);

  const editBtn = e.target.closest("[data-edit]");
  if (editBtn) return openEditor(editBtn.dataset.edit, editBtn.dataset.key);

  const delBtn = e.target.closest("[data-delete]");
  if (delBtn) return deleteEntry(delBtn.dataset.delete, delBtn.dataset.key, delBtn.dataset.name);
});

tryAutoLogin();
