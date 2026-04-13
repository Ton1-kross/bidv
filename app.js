// ============================================================
//  app.js – BIDV Study Portal Logic (v2 – Resource Manager)
// ============================================================

// ─── JSONbin.io Configuration ────────────────────────────────────────────────
// 1. Vào https://jsonbin.io → Đăng ký miễn phí → "API Keys" → copy Master Key
// 2. Tạo bin mới: Nhấn "NEW BIN" → dán nội dung {} → Save → copy BIN ID từ URL
// 3. Dán vào đây:
const JSONBIN = {
  BIN_ID:  '69dc677a856a682189296f4a',
  API_KEY: '$2a$10$VyehPBYEqK.XbUe0NaHwre03YEh2tLsK1RSqsYX7dr1QPEWrlWBXe',
  get url() { return `https://api.jsonbin.io/v3/b/${this.BIN_ID}`; }
};

// Tải toàn bộ dữ liệu từ JSONbin
async function loadFromBin() {
  const res = await fetch(`${JSONBIN.url}/latest`, {
    headers: { 'X-Master-Key': JSONBIN.API_KEY, 'X-Bin-Meta': 'false' }
  });
  if (!res.ok) throw new Error('JSONbin load failed: ' + res.status);
  const json = await res.json();
  return json || {};
}

// Ghi toàn bộ dữ liệu lên JSONbin
async function saveToBin(data) {
  const res = await fetch(JSONBIN.url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-Master-Key': JSONBIN.API_KEY
    },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('JSONbin save failed: ' + res.status);
  return res.json();
}

const urlParams = new URLSearchParams(window.location.search);
const isShareMode = urlParams.get('mode') === 'share';

// ─── Session ID (per-browser identity, stored in localStorage) ───────────────
function getSessionId() {
  let sid = localStorage.getItem('bidv_session_id');
  if (!sid) {
    sid = 'sess_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('bidv_session_id', sid);
  }
  return sid;
}
const MY_SESSION_ID = getSessionId();

// Cache: { lessonKey -> [resource, ...] }
const resCache = {};

// Track all badge elements: { lessonKey -> badgeEl }
const badgeRefs = {};

/* ─────────────────────────────────────────────────────────────
   COLOR MAP
───────────────────────────────────────────────────────────── */
const COLOR_MAP = {
  1: { num: "#818cf8", bg: "rgba(99,102,241,.15)" },
  2: { num: "#38bdf8", bg: "rgba(8,145,178,.15)" },
  3: { num: "#34d399", bg: "rgba(5,150,105,.15)" },
  4: { num: "#f87171", bg: "rgba(220,38,38,.15)" },
  5: { num: "#fbbf24", bg: "rgba(217,119,6,.15)" },
  6: { num: "#c084fc", bg: "rgba(124,58,237,.15)" },
};

/* ─────────────────────────────────────────────────────────────
   NAVIGATION
───────────────────────────────────────────────────────────── */
function showHome() {
  document.getElementById("pageHome").classList.add("active");
  document.getElementById("pageDetail").classList.remove("active");
  document.getElementById("btnHome").classList.remove("visible");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showModule(id) {
  const mod = MODULES.find((m) => m.id === id);
  if (!mod) return;

  const colors = COLOR_MAP[id] || COLOR_MAP[1];
  const container = document.getElementById("moduleContent");
  container.innerHTML = buildModuleHTML(mod, colors);

  document.getElementById("pageHome").classList.remove("active");
  document.getElementById("pageDetail").classList.add("active");
  document.getElementById("btnHome").classList.add("visible");
  window.scrollTo({ top: 0, behavior: "smooth" });

  bindAccordions();

  // Load resource counts for all visible lessons
  loadAllResourceCounts(mod.id);
}

/* ─────────────────────────────────────────────────────────────
   HTML BUILDERS
───────────────────────────────────────────────────────────── */
function buildModuleHTML(mod, colors) {
  let html = `
    <div class="mod-header">
      <div class="mod-icon-lg" style="background:${mod.iconBg}">${mod.icon}</div>
      <div class="mod-info">
        <div class="mod-tag">Module ${mod.id}</div>
        <h1>${mod.title}</h1>
        <p>${mod.overview}</p>
        <div class="mod-pills">
          ${mod.meta.map((m) => `<span class="mod-pill">${m}</span>`).join("")}
        </div>
      </div>
    </div>
  `;
  if (mod.type === "vocab") {
    html += buildVocabHTML(mod, colors);
  } else {
    html += buildSectionsHTML(mod, colors);
  }
  return html;
}

/* ── Sections ──────────────────────────────────────────────── */
function buildSectionsHTML(mod, colors) {
  return mod.sections
    .map((sec, si) => {
      const secId = `sec-${mod.id}-${si}`;
      const lessons = sec.lessons
        .map((les, li) => buildLessonHTML(les, mod.id, si, li))
        .join("");

      return `
      <div class="section-block">
        <div class="section-header" onclick="toggleAccordion('${secId}')" id="hdr-${secId}">
          <div class="section-label">
            <div class="section-number" style="background:${colors.bg};color:${colors.num}">${si + 1}</div>
            <span class="section-title">${sec.title}</span>
          </div>
          <span class="section-chevron">▼</span>
        </div>
        <div class="section-body" id="${secId}" style="display:none">
          ${lessons}
        </div>
      </div>`;
    })
    .join("");
}

/* ── Lesson ────────────────────────────────────────────────── */
function buildLessonHTML(les, modId, secIdx, lesIdx) {
  const lesId = `les-${modId}-${secIdx}-${lesIdx}`;
  const lesKey = `m${modId}-s${secIdx}-l${lesIdx}`;
  const panelId = `panel-${lesKey}`;
  const formId = `form-${lesKey}`;
  const badgeId = `badge-${lesKey}`;
  const listId = `reslist-${lesKey}`;

  const itemsHtml =
    les.items && les.items.length > 0
      ? `<ul class="item-list">${les.items
          .map(
            (item) =>
              `<li><span class="item-icon">${item.icon}</span><span>${item.text}</span></li>`
          )
          .join("")}</ul>`
      : `<p style="color:var(--text-3);font-size:13px;padding:8px 0;">📌 Xem trực tiếp trên nền tảng UB.net</p>`;

  return `
  <div class="lesson-block">
    <div class="lesson-header" id="hdr-${lesId}">
      <span class="lesson-title" onclick="toggleAccordion('${lesId}')" style="cursor:pointer;flex:1">${les.title}</span>
      <div class="lesson-actions">
        <span id="${badgeId}" class="lesson-res-badge" style="display:none">0</span>
        <button class="btn-res" id="btnres-${lesKey}" onclick="toggleResPanel('${lesKey}')" title="Tài liệu của bạn">
          📎 Tài liệu
        </button>
        <span class="lesson-chevron" onclick="toggleAccordion('${lesId}')" style="cursor:pointer">▼</span>
      </div>
    </div>

    <div class="lesson-body" id="${lesId}" style="display:none">
      ${itemsHtml}
    </div>

    <!-- Resource Panel -->
    <div class="res-panel" id="${panelId}">
      <div class="res-panel-top">
        <span class="res-panel-title">📚 Tài liệu</span>
        <button class="btn-add-res" onclick="toggleResForm('${lesKey}')">+ Thêm tài liệu</button>
      </div>

      <div class="res-list" id="${listId}">
        <div class="res-empty">Chưa có tài liệu. Bấm "+ Thêm tài liệu" để lưu link!</div>
      </div>

      <!-- Add form -->
      <div class="res-add-form" id="${formId}">
        <div class="res-add-form-title">Thêm tài liệu mới</div>
        <div class="res-form-grid">
          <div>
            <input class="res-input" id="inp-name-${lesKey}" placeholder="Tên tài liệu *" />
          </div>
          <div>
            <select class="res-select" id="inp-type-${lesKey}">
              <option value="link">🔗 Link web (Drive, Notion...)</option>
              <option value="file">📁 Đường dẫn file local</option>
              <option value="video">🎬 Video / YouTube</option>
              <option value="pdf">📄 PDF online</option>
            </select>
          </div>
          <div class="res-form-full">
            <input class="res-input" id="inp-url-${lesKey}"
              placeholder="URL hoặc đường dẫn file (vd: C:\\Users\\...\\file.pdf)" />
          </div>
          <div class="res-form-full">
            <input class="res-input" id="inp-note-${lesKey}" placeholder="Ghi chú (không bắt buộc)" />
          </div>
        </div>
        <div class="res-form-actions">
          <button class="btn-cancel-res" onclick="toggleResForm('${lesKey}')">Hủy</button>
          <button class="btn-save-res" onclick="saveResource('${lesKey}')">💾 Lưu</button>
        </div>
      </div>
    </div>
  </div>`;
}

/* ── Vocab (Module 5) ──────────────────────────────────────── */
function buildVocabHTML(mod, colors) {
  return mod.vocabGroups
    .map((grp) => {
      const cards = grp.items
        .map(
          (item) => `
        <div class="vocab-card">
          <div class="vocab-en">${item.en}</div>
          <div class="vocab-vi">${item.vi}</div>
          ${item.note ? `<div class="vocab-note">💡 ${item.note}</div>` : ""}
        </div>`
        )
        .join("");

      return `
      <div class="vocab-group">
        <div class="vocab-group-title">
          <span>${grp.icon}</span>
          <span>${grp.title}</span>
        </div>
        ${grp.note ? `<div class="highlight-box" style="margin-bottom:14px">ℹ️ ${grp.note}</div>` : ""}
        <div class="vocab-grid">${cards}</div>
      </div>`;
    })
    .join("");
}

/* ─────────────────────────────────────────────────────────────
   ACCORDION
───────────────────────────────────────────────────────────── */
function toggleAccordion(id) {
  const body = document.getElementById(id);
  const header = document.getElementById("hdr-" + id);
  if (!body) return;

  const isOpen = body.style.display !== "none";
  body.style.display = isOpen ? "none" : "block";
  if (header) header.classList.toggle("open", !isOpen);

  // Find the chevron inside this header
  const chevron = header ? header.querySelector(".lesson-chevron, .section-chevron") : null;
  if (chevron) chevron.style.transform = isOpen ? "" : "rotate(180deg)";
}

function bindAccordions() {
  const firstSec = document.querySelector(".section-header");
  if (firstSec) firstSec.click();
}

/* ─────────────────────────────────────────────────────────────
   RESOURCE PANEL TOGGLE
───────────────────────────────────────────────────────────── */
function toggleResPanel(lesKey) {
  const panel = document.getElementById(`panel-${lesKey}`);
  if (!panel) return;

  const isOpen = panel.classList.contains("open");
  if (isOpen) {
    panel.classList.remove("open");
  } else {
    panel.classList.add("open");
    // Load resources from API
    fetchResources(lesKey);
  }
}

function toggleResForm(lesKey) {
  const form = document.getElementById(`form-${lesKey}`);
  if (!form) return;
  form.classList.toggle("open");
  if (form.classList.contains("open")) {
    document.getElementById(`inp-name-${lesKey}`)?.focus();
  }
}

/* ─────────────────────────────────────────────────────────────
   RESOURCE API CALLS  (via JSONbin.io – no local server needed)
───────────────────────────────────────────────────────────── */
async function fetchResources(lesKey) {
  const listEl = document.getElementById(`reslist-${lesKey}`);
  if (listEl) listEl.innerHTML = '<div class="res-empty" style="color:var(--text-3)">⏳ Đang tải...</div>';
  try {
    const data  = await loadFromBin();
    const items = data[lesKey] || [];
    resCache[lesKey] = items;
    renderResList(lesKey, items);
    updateBadge(lesKey, items.length);
  } catch {
    renderError(lesKey);
  }
}

async function loadAllResourceCounts(modId) {
  try {
    const data = await loadFromBin();
    Object.entries(data).forEach(([key, items]) => {
      if (key.startsWith(`m${modId}-`) && Array.isArray(items) && items.length > 0) {
        updateBadge(key, items.length);
        const btn = document.getElementById(`btnres-${key}`);
        if (btn) btn.classList.add('has-res');
      }
    });
  } catch {
    // Silent fail
  }
}

async function saveResource(lesKey) {
  const name = document.getElementById(`inp-name-${lesKey}`)?.value.trim();
  const url  = document.getElementById(`inp-url-${lesKey}`)?.value.trim();
  const type = document.getElementById(`inp-type-${lesKey}`)?.value || 'link';
  const note = document.getElementById(`inp-note-${lesKey}`)?.value.trim();

  if (!name) { alert('Vui lòng nhập tên tài liệu!'); return; }
  if (!url)  { alert('Vui lòng nhập URL hoặc đường dẫn file!'); return; }

  // Đường dẫn Windows → file://
  let finalUrl = url;
  if (!url.startsWith('http') && !url.startsWith('file://')) {
    finalUrl = 'file:///' + url.replace(/\\/g, '/');
  }

  const btn = document.querySelector(`#form-${lesKey} .btn-save-res`);
  if (btn) { btn.textContent = '⏳ Đang lưu...'; btn.disabled = true; }

  try {
    // GET toàn bộ data → thêm resource → PUT lại
    const data = await loadFromBin();
    if (!data[lesKey]) data[lesKey] = [];

    const newRes = {
      id:         'r_' + Math.random().toString(36).slice(2) + Date.now().toString(36),
      name,
      url:        finalUrl,
      type,
      note:       note || '',
      session_id: MY_SESSION_ID,
      created_at: new Date().toISOString()
    };

    data[lesKey].push(newRes);
    await saveToBin(data);

    // Cập nhật cache & UI
    if (!resCache[lesKey]) resCache[lesKey] = [];
    resCache[lesKey].push(newRes);
    renderResList(lesKey, resCache[lesKey]);
    updateBadge(lesKey, resCache[lesKey].length);

    // Xóa form
    document.getElementById(`inp-name-${lesKey}`).value = '';
    document.getElementById(`inp-url-${lesKey}`).value  = '';
    document.getElementById(`inp-note-${lesKey}`).value = '';
    document.getElementById(`form-${lesKey}`).classList.remove('open');
    document.getElementById(`btnres-${lesKey}`)?.classList.add('has-res');

  } catch (err) {
    console.error(err);
    alert('❌ Không thể lưu. Kiểm tra lại BIN_ID và API_KEY trong app.js!');
  } finally {
    if (btn) { btn.textContent = '💾 Lưu'; btn.disabled = false; }
  }
}

async function deleteResource(lesKey, resId) {
  if (!confirm('Xóa tài liệu này?')) return;
  try {
    // GET toàn bộ data → kiểm tra ownership → xóa → PUT lại
    const data   = await loadFromBin();
    const list   = data[lesKey] || [];
    const target = list.find(r => r.id === resId);

    if (!target) { alert('Không tìm thấy tài liệu.'); return; }

    // Kiểm tra quyền sở hữu
    if (target.session_id && target.session_id !== MY_SESSION_ID) {
      alert('❌ Bạn không có quyền xóa tài liệu này!');
      return;
    }

    data[lesKey] = list.filter(r => r.id !== resId);
    await saveToBin(data);

    resCache[lesKey] = (resCache[lesKey] || []).filter(r => r.id !== resId);
    renderResList(lesKey, resCache[lesKey]);
    updateBadge(lesKey, resCache[lesKey].length);
    if (resCache[lesKey].length === 0)
      document.getElementById(`btnres-${lesKey}`)?.classList.remove('has-res');

  } catch (err) {
    console.error(err);
    alert('❌ Không thể xóa. Kiểm tra kết nối và API key!');
  }
}

/* ─────────────────────────────────────────────────────────────
   RENDER HELPERS
───────────────────────────────────────────────────────────── */
function typeIcon(type) {
  const map = { link:"🔗", file:"📁", video:"🎬", pdf:"📄", note:"📝" };
  return map[type] || "🔗";
}

function renderResList(lesKey, items) {
  const listEl = document.getElementById(`reslist-${lesKey}`);
  if (!listEl) return;

  if (!items || items.length === 0) {
    listEl.innerHTML = `<div class="res-empty">Chưa có tài liệu. Bấm "+ Thêm tài liệu" để lưu link!</div>`;
    return;
  }

  listEl.innerHTML = items
    .map(r => {
      // Link chỉ mở được nếu là HTTP (không mở file local của máy người khác)
      const isHttpUrl = r.url.startsWith('http');
      const isMyRes   = r.session_id === MY_SESSION_ID;

      let actionsHtml = '';
      if (isHttpUrl) {
        actionsHtml += `<a class="btn-open-res" href="${escHtml(r.url)}" target="_blank" rel="noopener">↗ Mở</a>`;
      } else {
        // File local: chỉ chủ sở hữu mới mở được (và chỉ khi đang dùng trình duyệt local)
        if (isMyRes) {
          actionsHtml += `<a class="btn-open-res" href="${escHtml(r.url)}" target="_blank" rel="noopener">↗ Mở</a>`;
        } else {
          actionsHtml += `<span class="res-lock-badge">🔒 File local</span>`;
        }
      }

      // Chỉ chủ sở hữu mới thấy nút xóa
      if (isMyRes) {
        actionsHtml += `<button class="btn-del-res" onclick="deleteResource('${lesKey}','${r.id}')" title="Xóa tài liệu của bạn">✕</button>`;
      }

      // Hiển thị nhãn "Của bạn" nếu là của mình
      const ownerBadge = isMyRes
        ? `<span class="res-owner-badge">Của bạn</span>`
        : '';

      return `
    <div class="res-item${isMyRes ? ' res-item-mine' : ''}" id="resitem-${r.id}">
      <div class="res-item-icon">${typeIcon(r.type)}</div>
      <div class="res-item-body">
        <div class="res-item-name">${escHtml(r.name)}${ownerBadge}</div>
        <div class="res-item-url" title="${escHtml(r.url)}">${escHtml(r.url)}</div>
        ${r.note ? `<div class="res-item-note">${escHtml(r.note)}</div>` : ""}
      </div>
      <div class="res-item-actions">
        ${actionsHtml}
      </div>
    </div>`;
    })
    .join("");
}

function renderError(lesKey) {
  const listEl = document.getElementById(`reslist-${lesKey}`);
  if (listEl)
    listEl.innerHTML = `<div class="res-empty" style="color:#f87171">⚠️ Không tải được tài liệu. Kiểm tra BIN_ID / API_KEY trong app.js hoặc kết nối mạng.</div>`;
}

function updateBadge(lesKey, count) {
  const badge = document.getElementById(`badge-${lesKey}`);
  if (!badge) return;
  if (count > 0) {
    badge.textContent = count;
    badge.style.display = "inline-flex";
  } else {
    badge.style.display = "none";
  }
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ─────────────────────────────────────────────────────────────
   KEYBOARD
───────────────────────────────────────────────────────────── */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const detail = document.getElementById("pageDetail");
    if (detail.classList.contains("active")) showHome();
  }
});
