(() => {
  "use strict";

  const STORAGE_KEY = "xstk_hust_prep_v1";
  const DATA = window.XSTK_DATA;
  const STUDY = window.XSTK_STUDY;
  const IC = window.XSTK_ICONS;

  if (!DATA || !STUDY || !IC) {
    document.getElementById("mainContent").innerHTML =
      '<div class="card">Không tải được dữ liệu đề thi (data.js).</div>';
    return;
  }

  const icon = (name, size = 16, cls = "") => IC.svg(name, size, cls);

  const CAT_ICON = {
    prob: "gitBranch",
    rv1d: "activity",
    rv2d: "grid",
    estimation: "sliders",
    testing: "target",
  };

  const CAT_TINT = {
    prob: { bg: "var(--accent-soft)", fg: "var(--accent)" },
    rv1d: { bg: "var(--teal-soft)", fg: "var(--teal)" },
    rv2d: { bg: "var(--indigo-soft)", fg: "var(--indigo)" },
    estimation: { bg: "var(--blue-soft)", fg: "var(--blue)" },
    testing: { bg: "var(--amber-soft)", fg: "var(--amber)" },
  };

  // Hydrate static shell SVG icons
  function hydrateShellIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const sz = el.closest(".bottom-nav-item") ? 20 : 17;
      el.innerHTML = icon(el.dataset.icon, sz);
    });
  }

  // Flatten all questions with exam metadata
  const ALL_QUESTIONS = [];
  DATA.exams.forEach((exam) => {
    exam.questions.forEach((q) => {
      ALL_QUESTIONS.push({
        ...q,
        examId: exam.id,
        examTitle: exam.title,
        semester: exam.semester,
        courseCode: exam.courseCode,
        durationMinutes: exam.durationMinutes,
        sourceUrl: exam.sourceUrl,
        examAppendix: exam.appendix || null,
      });
    });
  });

  const SEMESTERS = [...new Set(DATA.exams.map((e) => e.semester))].sort((a, b) => b.localeCompare(a));
  const SEMESTER_RANGE = SEMESTERS.length > 1
    ? `${SEMESTERS[SEMESTERS.length - 1]} – ${SEMESTERS[0]}`
    : (SEMESTERS[0] || "");
  const COURSE_ORDER = ["MI2020", "MI2020E", "MI2020Q", "MI2021", "Khác"];
  const COURSES = [...new Set(DATA.exams.map((e) => e.courseCode))].sort((a, b) => {
    const ia = COURSE_ORDER.indexOf(a);
    const ib = COURSE_ORDER.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  const COURSE_LABELS = {
    MI2020: "MI2020 (3TC)",
    MI2020E: "MI2020E (English)",
    MI2020Q: "MI2020Q",
    MI2021: "MI2021 (2TC)",
    "Khác": "Khác (không ghi mã)",
  };

  // Persisted state
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        theme: saved.theme || "light",
        statuses: saved.statuses || {},
        notes: saved.notes || {},
        fcMastered: saved.fcMastered || {},
        examHistory: Array.isArray(saved.examHistory) ? saved.examHistory : [],
      };
    } catch {
      return { theme: "light", statuses: {}, notes: {}, fcMastered: {}, examHistory: [] };
    }
  }

  const persisted = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore storage quota errors
    }
  }

  // Accessible Toast Feedback (non-focus-stealing, auto-dismiss 3.5s)
  let toastTimer = null;
  function showToast(message) {
    const region = document.getElementById("toastRegion");
    if (!region) return;
    region.innerHTML = `<div class="toast">${icon("checkCircle", 16)}<span>${escapeHtml(message)}</span></div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      region.innerHTML = "";
    }, 3400);
  }

  // Native <dialog> Confirmation Helper
  let confirmCallback = null;
  function openConfirmDialog({ title, desc, okLabel = "Xác nhận", onConfirm }) {
    const dlg = document.getElementById("confirmModal");
    document.getElementById("confirmModalTitle").textContent = title;
    document.getElementById("confirmModalDesc").textContent = desc;
    document.getElementById("confirmOkBtn").textContent = okLabel;
    confirmCallback = onConfirm;
    if (typeof dlg.showModal === "function") dlg.showModal();
  }

  // Runtime UI state
  const VALID_VIEWS = ["dashboard", "practice", "exam", "formulas", "flashcards"];
  const initialHash = window.location.hash.replace("#", "");
  const ui = {
    view: VALID_VIEWS.includes(initialHash) ? initialHash : "dashboard",
    blueprintCourse: "MI2020",
    practice: {
      category: "all",
      semester: "all",
      course: "all",
      status: "all",
      query: "",
      openAnswers: {},
      openSolutions: {},
      openNotes: {},
    },
    exam: {
      mode: "original",
      title: DATA.exams[0].title,
      courseCode: DATA.exams[0].courseCode,
      examId: DATA.exams[0].id,
      questions: DATA.exams[0].questions.map((q) => ({
        ...q,
        examTitle: DATA.exams[0].title,
        semester: DATA.exams[0].semester,
        courseCode: DATA.exams[0].courseCode,
      })),
      appendix: DATA.exams[0].appendix || null,
      secondsLeft: 90 * 60,
      running: false,
      timerHandle: null,
      submitted: false,
      drafts: {},
      scores: {},
    },
    formulas: {
      tab: "handbook",
      categoryFilter: "all",
    },
    flashcards: {
      category: "all",
      unmasteredOnly: false,
      order: STUDY.flashcards.map((f) => f.id),
      index: 0,
      flipped: false,
    },
  };

  // ---------- Safe HTML + Markdown + KaTeX Renderer ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTex(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex.trim(), {
          displayMode,
          throwOnError: false,
          strict: false,
        });
      } catch {
        // fallback below
      }
    }
    return `<span class="math-fallback">${escapeHtml(tex.trim())}</span>`;
  }

  function renderMathMarkdown(rawText) {
    if (!rawText) return "";
    const mathTokens = [];
    let text = String(rawText);

    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = mathTokens.length;
      mathTokens.push({ tex, display: true });
      return `@@MATH_${idx}@@`;
    });

    text = text.replace(/\$([^\n$]+?)\$/g, (_, tex) => {
      const idx = mathTokens.length;
      mathTokens.push({ tex, display: false });
      return `@@MATH_${idx}@@`;
    });

    text = escapeHtml(text);

    const lines = text.split(/\r?\n/);
    const out = [];
    let i = 0;

    function formatInline(line) {
      return line
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");
    }

    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line) {
        i++;
        continue;
      }

      if (line.startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().startsWith("|") && lines[i + 1].includes("---")) {
        const headerCells = line.split("|").slice(1, -1).map((c) => formatInline(c.trim()));
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(lines[i].trim().split("|").slice(1, -1).map((c) => formatInline(c.trim())));
          i++;
        }
        let tbl = '<div class="table-scroll"><table class="data-table"><thead><tr>';
        headerCells.forEach((h) => { tbl += `<th>${h}</th>`; });
        tbl += "</tr></thead><tbody>";
        rows.forEach((r) => {
          tbl += "<tr>";
          r.forEach((c) => { tbl += `<td>${c}</td>`; });
          tbl += "</tr>";
        });
        tbl += "</tbody></table></div>";
        out.push(tbl);
        continue;
      }

      if (line.startsWith("- ")) {
        let ul = "<ul>";
        while (i < lines.length && lines[i].trim().startsWith("- ")) {
          let itemText = formatInline(lines[i].trim().slice(2));
          i++;
          while (i < lines.length && lines[i].startsWith("  ") && lines[i].trim() !== "" && !lines[i].trim().startsWith("- ")) {
            itemText += "<br>" + formatInline(lines[i].trim());
            i++;
          }
          ul += `<li>${itemText}</li>`;
        }
        ul += "</ul>";
        out.push(ul);
        continue;
      }

      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !lines[i].trim().startsWith("- ") &&
        !(lines[i].trim().startsWith("|") && i + 1 < lines.length && lines[i + 1].includes("---"))
      ) {
        para.push(formatInline(lines[i].trim()));
        i++;
      }
      out.push(`<p>${para.join("<br>")}</p>`);
    }

    let html = out.join("\n");
    html = html.replace(/@@MATH_(\d+)@@/g, (_, idx) => {
      const tok = mathTokens[Number(idx)];
      return tok ? renderTex(tok.tex, tok.display) : "";
    });
    return html;
  }

  function renderDataTable(tbl) {
    let html = '<div class="table-scroll"><table class="data-table"><thead><tr>';
    tbl.headers.forEach((h) => {
      html += `<th>${renderMathMarkdown(h).replace(/^<p>|<\/p>$/g, "")}</th>`;
    });
    html += "</tr></thead><tbody>";
    tbl.rows.forEach((row) => {
      html += "<tr>";
      row.forEach((cell) => {
        html += `<td>${renderMathMarkdown(cell).replace(/^<p>|<\/p>$/g, "")}</td>`;
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }

  function getCategoryInfo(catId) {
    return STUDY.categories.find((c) => c.id === catId) || STUDY.categories[0];
  }

  function getStatus(qId) {
    return persisted.statuses[qId] || "todo";
  }

  function setStatus(qId, status) {
    persisted.statuses[qId] = status;
    saveState();
    updateSidebarProgress();
  }

  function updateSidebarProgress() {
    const total = ALL_QUESTIONS.length;
    const mastered = ALL_QUESTIONS.filter((q) => getStatus(q.id) === "mastered").length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    document.getElementById("navTotalQuestions").textContent = String(total);
    const navExams = document.getElementById("navTotalExams");
    if (navExams) navExams.textContent = `${DATA.exams.length} đề`;
    document.getElementById("navFlashcardCount").textContent = String(STUDY.flashcards.length);
    document.getElementById("sidebarProgressPct").textContent = `${pct}%`;
    document.getElementById("sidebarProgressBar").style.width = `${pct}%`;
    const track = document.getElementById("sidebarProgressTrack");
    if (track) track.setAttribute("aria-valuenow", String(pct));
    document.getElementById("sidebarProgressMeta").textContent = `${mastered} / ${total} câu đã nắm vững`;
  }

  // ---------- Theme & Navigation ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    persisted.theme = theme;
    saveState();
    const btn = document.getElementById("themeToggleBtn");
    const iconWrap = document.getElementById("themeIconWrap");
    const label = document.getElementById("themeLabel");
    const isDark = theme === "dark";
    btn.setAttribute("aria-pressed", String(isDark));
    iconWrap.innerHTML = icon(isDark ? "sun" : "moon", 17);
    label.textContent = isDark ? "Chế độ sáng" : "Chế độ tối";
  }

  const VIEW_META = {
    dashboard: {
      title: "Tổng quan & Cấu trúc đề thi",
      sub: `Phân tích từ ${DATA.exams.length} đề thi cuối kỳ HUST (${ALL_QUESTIONS.length} câu hỏi, ${SEMESTER_RANGE})`,
    },
    practice: {
      title: "Ngân hàng Luyện theo Dạng bài",
      sub: "Lọc theo 5 chuyên đề trọng tâm, học kỳ, mã học phần — tự kiểm tra đáp số trước khi xem lời giải",
    },
    exam: {
      title: "Phòng thi thử 90 phút",
      sub: `Làm full ${DATA.exams.length} đề gốc HUST hoặc tạo đề ngẫu nhiên chuẩn cấu trúc, bấm giờ và tự chấm thang 10`,
    },
    formulas: {
      title: "Sổ tay Công thức & Máy tính Thống kê",
      sub: `Hệ thống hóa công thức xuất hiện trong ${DATA.exams.length} đề thật kèm máy tính kiểm tra kết quả Casio tức thì`,
    },
    flashcards: {
      title: "Flashcards Nhận dạng & Mẹo giải nhanh",
      sub: `${STUDY.flashcards.length} thẻ ghi nhớ những bẫy hay sai nhất trong đề thi Xác suất Thống kê HUST`,
    },
  };

  function setView(viewName, { pushHash = true, focusMain = false } = {}) {
    if (!VALID_VIEWS.includes(viewName)) viewName = "dashboard";
    ui.view = viewName;
    if (pushHash && window.location.hash !== `#${viewName}`) {
      history.replaceState(null, "", `#${viewName}`);
    }
    document.querySelectorAll(".nav-item, .bottom-nav-item").forEach((btn) => {
      const isActive = btn.dataset.view === viewName;
      btn.classList.toggle("active", isActive);
      if (isActive) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    const meta = VIEW_META[viewName] || VIEW_META.dashboard;
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.sub;
    closeMobileSidebar();
    renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (focusMain) document.getElementById("mainContent").focus();
  }

  // ---------- VIEW 1: BENTO DASHBOARD ----------
  function renderDashboard() {
    const total = ALL_QUESTIONS.length;
    const mastered = ALL_QUESTIONS.filter((q) => getStatus(q.id) === "mastered").length;
    const review = ALL_QUESTIONS.filter((q) => getStatus(q.id) === "review").length;
    const todo = total - mastered - review;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    const fcDone = STUDY.flashcards.filter((f) => persisted.fcMastered[f.id]).length;

    const circ = 2 * Math.PI * 52;
    const dashOffset = circ * (1 - pct / 100);

    const avgExamScore = persisted.examHistory.length
      ? (persisted.examHistory.reduce((s, h) => s + h.score, 0) / persisted.examHistory.length).toFixed(1)
      : "—";

    const bp = STUDY.blueprints[ui.blueprintCourse];
    const bpColsClass = bp.slots.length === 5 ? "cols-5" : "cols-4";
    const segColors = ["var(--accent)", "var(--teal)", "var(--indigo)", "var(--blue)", "var(--amber)"];

    const recommended = [
      ...ALL_QUESTIONS.filter((q) => getStatus(q.id) === "review"),
      ...ALL_QUESTIONS.filter((q) => getStatus(q.id) === "todo"),
    ].slice(0, 3);
    const nextQ = recommended[0];

    const catCardsHtml = STUDY.categories.map((cat) => {
      const qs = ALL_QUESTIONS.filter((q) => q.categories.includes(cat.id));
      const mCount = qs.filter((q) => getStatus(q.id) === "mastered").length;
      const cPct = qs.length ? Math.round((mCount / qs.length) * 100) : 0;
      const tint = CAT_TINT[cat.id];
      return `
        <button type="button" class="cat-card" data-jump-cat="${cat.id}">
          <div class="row-between">
            <span class="cat-card-icon" style="background:${tint.bg};color:${tint.fg}">
              ${icon(CAT_ICON[cat.id], 19)}
            </span>
            <span class="badge ${cat.badgeClass}">${cat.frequency}</span>
          </div>
          <div>
            <div class="cat-card-title">${cat.name}</div>
            <div class="muted-sm" style="margin-top:2px"><strong>Tỷ trọng:</strong> ${cat.weight}</div>
          </div>
          <div class="cat-card-signal">${renderMathMarkdown(cat.signals)}</div>
          <div>
            <div class="row-between muted-sm" style="margin-bottom:5px;font-size:12px">
              <span>Đã vững ${mCount}/${qs.length} câu</span>
              <strong class="tabular">${cPct}%</strong>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${cPct}%"></div></div>
          </div>
        </button>
      `;
    }).join("");

    const recHtml = recommended.length
      ? recommended.map((q) => {
          const cat = getCategoryInfo(q.primaryCategory);
          const st = getStatus(q.id);
          return `
            <div class="card" style="padding:16px 20px">
              <div class="row-between" style="margin-bottom:8px">
                <div class="row-gap">
                  <span class="badge ${cat.badgeClass}">${icon(CAT_ICON[cat.id], 13)} ${cat.shortName}</span>
                  <span class="badge badge-neutral">${q.semester} • ${q.courseCode}</span>
                  ${st === "review" ? '<span class="badge badge-amber">Cần ôn lại</span>' : ""}
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-open-question="${q.id}">
                  <span>Luyện ngay</span>
                  ${icon("arrowRight", 14)}
                </button>
              </div>
              <div style="font-weight:700;margin-bottom:4px">${q.examTitle} — ${q.label}</div>
              <div class="muted-sm">${renderMathMarkdown(q.statement)}</div>
            </div>
          `;
        }).join("")
      : `<div class="card empty-state">Xuất sắc! Bạn đã đánh dấu nắm vững toàn bộ ${total}/${total} câu hỏi. Hãy vào Phòng thi thử 90 phút để kiểm tra tốc độ làm bài!</div>`;

    const historyHtml = persisted.examHistory.length
      ? `
        <div class="card">
          <div class="section-header">
            <h2 class="section-title">Lịch sử Thi thử gần đây</h2>
            <button type="button" class="btn btn-ghost btn-sm" id="clearHistoryBtn">
              ${icon("trash", 15)}
              <span>Xóa lịch sử</span>
            </button>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Đề thi</th><th>Điểm tự chấm</th><th>Thời gian làm</th><th>Ngày</th></tr></thead>
              <tbody>
                ${persisted.examHistory.slice(0, 6).map((h) => `
                  <tr>
                    <td>${escapeHtml(h.title)}</td>
                    <td><strong>${h.score.toFixed(1)} / 10</strong></td>
                    <td>${Math.round(h.durationSec / 60)} phút</td>
                    <td>${escapeHtml(h.date)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `
      : "";

    return `
      <div class="stack">
        <!-- Bento Hero Row -->
        <section class="bento-hero" aria-label="Tổng quan tiến độ ôn tập">
          <div class="hero-card">
            <div class="ring-wrap" aria-hidden="true">
              <svg class="ring-svg" viewBox="0 0 120 120">
                <circle class="ring-bg" cx="60" cy="60" r="52"></circle>
                <circle class="ring-fg" cx="60" cy="60" r="52" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"></circle>
              </svg>
              <div class="ring-center">
                <span class="ring-pct">${pct}%</span>
                <span class="ring-caption">${mastered}/${total} câu</span>
              </div>
            </div>
            <div class="hero-copy">
              <div>
                <span class="badge badge-navy" style="margin-bottom:8px">${icon("sparkles", 13)} Lộ trình HUST MI2020 &amp; MI2021</span>
                <h2 class="hero-title">${pct === 100 ? "Sẵn sàng bước vào phòng thi!" : "Tập trung đúng 5 dạng đề thi thật"}</h2>
              </div>
              <div class="segment-bar" aria-label="Phân bổ trạng thái câu hỏi">
                <div class="seg-mastered" style="width:${(mastered / total) * 100}%"></div>
                <div class="seg-review" style="width:${(review / total) * 100}%"></div>
                <div class="seg-todo" style="width:${(todo / total) * 100}%"></div>
              </div>
              <div class="legend-row tabular">
                <span class="legend-item"><span class="legend-dot" style="background:var(--green)"></span>Đã vững: <strong>${mastered}</strong></span>
                <span class="legend-item"><span class="legend-dot" style="background:var(--amber)"></span>Cần ôn lại: <strong>${review}</strong></span>
                <span class="legend-item"><span class="legend-dot" style="background:var(--border-strong)"></span>Chưa làm: <strong>${todo}</strong></span>
              </div>
              <div class="row-gap" style="margin-top:4px">
                ${nextQ ? `
                  <button type="button" class="btn btn-primary" data-open-question="${nextQ.id}">
                    ${icon("play", 15)}
                    <span>Luyện câu tiếp theo</span>
                  </button>
                ` : ""}
                <button type="button" class="btn btn-secondary" id="heroExamBtn">
                  ${icon("timer", 16)}
                  <span>Thi thử 90 phút</span>
                </button>
              </div>
            </div>
          </div>

          <div class="bento-side">
            <div class="mini-kpi">
              <div>
                <div class="mini-kpi-label">Ngân hàng đề thật</div>
                <div class="mini-kpi-sub">${DATA.exams.filter((e) => e.courseCode === "MI2020").length} MI2020 • ${DATA.exams.filter((e) => e.courseCode === "MI2021").length} MI2021 • ${DATA.exams.filter((e) => e.courseCode !== "MI2020" && e.courseCode !== "MI2021").length} đề khác</div>
              </div>
              <div class="mini-kpi-val tabular">${DATA.exams.length} / ${total}</div>
            </div>
            <div class="mini-kpi">
              <div>
                <div class="mini-kpi-label">Flashcards nhận dạng</div>
                <div class="mini-kpi-sub">Bẫy hay sai &amp; mốc z<sub>α</sub></div>
              </div>
              <div class="mini-kpi-val tabular" style="color:var(--teal)">${fcDone}/${STUDY.flashcards.length}</div>
            </div>
            <div class="mini-kpi">
              <div>
                <div class="mini-kpi-label">Điểm thi thử TB</div>
                <div class="mini-kpi-sub">${persisted.examHistory.length} lượt đã lưu</div>
              </div>
              <div class="mini-kpi-val tabular" style="color:var(--primary)">${avgExamScore}</div>
            </div>
          </div>
        </section>

        <!-- Exam Blueprint Matrix -->
        <section class="card" aria-label="Cấu trúc chuẩn đề thi cuối kỳ">
          <div class="row-between">
            <div>
              <h2 class="section-title">${bp.title}</h2>
              <p class="muted-sm" style="margin-top:4px">${bp.summary}</p>
            </div>
            <div class="segmented" role="tablist" aria-label="Chọn mã học phần">
              <button type="button" role="tab" aria-selected="${ui.blueprintCourse === "MI2020"}" class="segmented-btn ${ui.blueprintCourse === "MI2020" ? "active" : ""}" data-bp="MI2020">MI2020 (3TC)</button>
              <button type="button" role="tab" aria-selected="${ui.blueprintCourse === "MI2021"}" class="segmented-btn ${ui.blueprintCourse === "MI2021" ? "active" : ""}" data-bp="MI2021">MI2021 (2TC)</button>
            </div>
          </div>
          <div class="time-bar" aria-hidden="true">
            ${bp.slots.map((_, idx) => `<div class="time-bar-seg" style="flex:1;background:${segColors[idx % segColors.length]}"></div>`).join("")}
          </div>
          <div class="blueprint-grid ${bpColsClass}">
            ${bp.slots.map((s, idx) => `
              <div class="blueprint-slot" style="border-top:3px solid ${segColors[idx % segColors.length]}">
                <div class="blueprint-slot-head">
                  <span>${s.num}</span>
                  <span class="tabular">${s.pts} • ${s.time}</span>
                </div>
                <div class="blueprint-slot-title">${s.title}</div>
                <div class="blueprint-slot-desc">${renderMathMarkdown(s.desc)}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <!-- 5 Core Categories -->
        <section aria-label="5 Dạng bài trọng tâm">
          <div class="section-header">
            <div>
              <h2 class="section-title">5 Dạng bài trọng tâm</h2>
              <p class="muted-sm">Nhấn vào từng chuyên đề để lọc ngay các câu hỏi tương ứng</p>
            </div>
          </div>
          <div class="grid-3">${catCardsHtml}</div>
        </section>

        <!-- Next Recommended Questions -->
        <section aria-label="Gợi ý câu hỏi tiếp theo">
          <div class="section-header">
            <h2 class="section-title">Gợi ý câu hỏi nên ôn tiếp theo</h2>
            <button type="button" class="btn btn-secondary btn-sm" id="jumpAllPracticeBtn">
              <span>Xem toàn bộ ${total} câu</span>
              ${icon("arrowRight", 14)}
            </button>
          </div>
          <div class="stack" style="gap:12px">${recHtml}</div>
        </section>

        ${historyHtml}
      </div>
    `;
  }

  // ---------- QUESTION CARD COMPONENT ----------
  function renderQuestionCard(q, opts = {}) {
    const isExamMode = Boolean(opts.examMode);
    const examSubmitted = Boolean(opts.examSubmitted);
    const cat = getCategoryInfo(q.primaryCategory);
    const status = getStatus(q.id);
    const showAns = isExamMode ? examSubmitted : Boolean(ui.practice.openAnswers[q.id]);
    const showSol = isExamMode ? examSubmitted : Boolean(ui.practice.openSolutions[q.id]);
    const showNote = isExamMode ? true : Boolean(ui.practice.openNotes[q.id]);

    const ptsBadge = q.points ? `<span class="badge badge-neutral">${q.points} điểm</span>` : "";
    const statusClass = !isExamMode && status === "mastered"
      ? "status-mastered"
      : (!isExamMode && status === "review" ? "status-review" : "");

    const imagesHtml = (q.images || []).map((img) => `
      <div class="q-image-wrap">
        <button type="button" class="q-image-btn" data-zoom-src="${escapeHtml(img.localPath)}" data-zoom-alt="${escapeHtml(img.alt)}" aria-label="Phóng to hình ảnh: ${escapeHtml(img.alt)}">
          <img class="q-image" src="${escapeHtml(img.localPath)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
        </button>
        <span class="muted-sm row-gap" style="font-size:12.5px">${icon("zoomIn", 14)} Nhấn vào hình để phóng to</span>
      </div>
    `).join("");

    const tablesHtml = (q.tables || []).map((tbl) => renderDataTable(tbl)).join("");

    const partsHtml = (q.parts && q.parts.length)
      ? `<ul class="q-parts">${q.parts.map((p) => `
          <li class="q-part">
            <span class="q-part-label">(${escapeHtml(p.label)})</span>
            <div>${renderMathMarkdown(p.text)}</div>
          </li>
        `).join("")}</ul>`
      : "";

    const givenHtml = q.givenValues
      ? `<div class="q-given">${renderMathMarkdown(q.givenValues)}</div>`
      : "";

    const headerTitle = isExamMode
      ? `Câu ${opts.displayIndex || q.number}`
      : `${q.examTitle} — ${q.label}`;

    const metaBadges = isExamMode
      ? `<span class="badge badge-neutral">Nguồn: ${q.examTitle} (${q.label})</span> ${ptsBadge}`
      : `<span class="badge ${cat.badgeClass}">${icon(CAT_ICON[cat.id], 13)} ${cat.shortName}</span>
         <span class="badge badge-neutral">${q.semester}</span>
         <span class="badge badge-neutral">${q.courseCode}</span>
         ${ptsBadge}`;

    const topicTags = (!isExamMode && q.topics && q.topics.length)
      ? `<div class="row-gap">${q.topics.map((t) => `<span class="muted-sm" style="font-size:12.5px">#${escapeHtml(t)}</span>`).join("")}</div>`
      : "";

    let controlsHtml = "";
    if (!isExamMode) {
      controlsHtml = `
        <div class="q-actions">
          <div class="row-gap">
            <button type="button" class="btn btn-secondary btn-sm" data-toggle-ans="${q.id}" aria-expanded="${showAns}">
              ${icon(showAns ? "eyeOff" : "check", 15)}
              <span>${showAns ? "Ẩn đáp số" : "Đáp số nhanh"}</span>
            </button>
            <button type="button" class="btn ${showSol ? "btn-secondary" : "btn-navy"} btn-sm" data-toggle-sol="${q.id}" aria-expanded="${showSol}">
              ${icon(showSol ? "chevronUp" : "chevronDown", 15)}
              <span>${showSol ? "Ẩn lời giải" : "Lời giải chi tiết"}</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-toggle-note="${q.id}" aria-expanded="${showNote}">
              ${icon("edit", 15)}
              <span>${persisted.notes[q.id] ? "Sửa ghi chú" : "Nháp"}</span>
            </button>
          </div>
          <div class="status-switch" role="group" aria-label="Đánh giá mức độ nắm vững">
            <button type="button" class="status-btn ${status === "todo" ? "active-todo" : ""}" aria-pressed="${status === "todo"}" data-set-status="${q.id}" data-status="todo">Chưa làm</button>
            <button type="button" class="status-btn ${status === "review" ? "active-review" : ""}" aria-pressed="${status === "review"}" data-set-status="${q.id}" data-status="review">Cần ôn lại</button>
            <button type="button" class="status-btn ${status === "mastered" ? "active-mastered" : ""}" aria-pressed="${status === "mastered"}" data-set-status="${q.id}" data-status="mastered">Đã vững</button>
          </div>
        </div>
      `;
    } else if (examSubmitted) {
      const maxPts = q.points || (10 / (opts.totalExamQuestions || 4));
      const curScore = ui.exam.scores[q.id] !== undefined ? ui.exam.scores[q.id] : "";
      const scoreInputId = `score-${q.id}`;
      controlsHtml = `
        <div class="q-actions">
          <span class="badge badge-teal">${icon("checkCircle", 14)} Đã mở đáp án &amp; lời giải</span>
          <label class="score-input-wrap" for="${scoreInputId}">
            <span>Tự chấm (tối đa ${maxPts.toFixed(1)}đ):</span>
            <input id="${scoreInputId}" type="number" step="0.25" min="0" max="${maxPts}" class="input score-input" data-exam-score="${q.id}" value="${curScore}" placeholder="0" />
          </label>
        </div>
      `;
    }

    const answerHtml = showAns
      ? `<div class="answer-box"><strong>Đáp số nhanh:</strong> ${renderMathMarkdown(q.finalAnswer)}</div>`
      : "";

    const solutionHtml = showSol
      ? `<div class="solution-box"><h4>Hướng dẫn giải chi tiết</h4>${renderMathMarkdown(q.solution)}</div>`
      : "";

    const noteVal = isExamMode ? (ui.exam.drafts[q.id] || "") : (persisted.notes[q.id] || "");
    const noteAttr = isExamMode ? `data-exam-draft="${q.id}"` : `data-q-note="${q.id}"`;
    const noteId = isExamMode ? `draft-${q.id}` : `note-${q.id}`;
    const notePlaceholder = isExamMode
      ? "Ghi nhanh hướng làm, kết quả bấm máy Casio (x̄, s, Uqs, khoảng tin cậy...) để đối chiếu sau khi nộp bài..."
      : "Ghi chú riêng của bạn (bẫy cần nhớ, kết quả bấm máy...) — tự động lưu trên trình duyệt";

    const noteHtml = showNote
      ? `<div class="note-box">
          <label for="${noteId}" class="field-label">${isExamMode ? "Nháp làm bài:" : "Ghi chú cá nhân:"}</label>
          <textarea id="${noteId}" class="textarea" ${noteAttr} placeholder="${notePlaceholder}">${escapeHtml(noteVal)}</textarea>
        </div>`
      : "";

    return `
      <article class="q-card ${statusClass}" id="qcard-${q.id}">
        <div class="q-header">
          <div class="q-title-wrap">
            <div class="row-gap">${metaBadges}</div>
            <h3 class="q-title">${escapeHtml(headerTitle)}</h3>
            ${topicTags}
          </div>
        </div>
        <div class="q-body">${renderMathMarkdown(q.statement)}</div>
        ${imagesHtml}
        ${tablesHtml}
        ${partsHtml}
        ${givenHtml}
        ${controlsHtml}
        ${answerHtml}
        ${solutionHtml}
        ${noteHtml}
      </article>
    `;
  }

  // ---------- VIEW 2: PRACTICE BANK ----------
  function getFilteredQuestions() {
    const f = ui.practice;
    const qLower = f.query.trim().toLowerCase();
    return ALL_QUESTIONS.filter((q) => {
      if (f.category !== "all" && !q.categories.includes(f.category)) return false;
      if (f.semester !== "all" && q.semester !== f.semester) return false;
      if (f.course !== "all" && q.courseCode !== f.course) return false;
      if (f.status !== "all" && getStatus(q.id) !== f.status) return false;
      if (qLower) {
        const hay = `${q.examTitle} ${q.label} ${q.statement} ${q.topics.join(" ")} ${q.parts.map((p) => p.text).join(" ")}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }

  function renderPractice() {
    const f = ui.practice;
    const filtered = getFilteredQuestions();

    const catPills = [
      { id: "all", label: `Tất cả (${ALL_QUESTIONS.length})`, ic: null },
      ...STUDY.categories.map((c) => {
        const cnt = ALL_QUESTIONS.filter((q) => q.categories.includes(c.id)).length;
        return { id: c.id, label: `${c.shortName} (${cnt})`, ic: CAT_ICON[c.id] };
      }),
    ];

    const listHtml = filtered.length
      ? filtered.map((q) => renderQuestionCard(q)).join("")
      : `<div class="card empty-state">Không tìm thấy câu hỏi nào khớp bộ lọc hiện tại.<br><button type="button" class="btn btn-secondary btn-sm" id="resetPracticeFilterBtn" style="margin-top:14px">${icon("rotateCcw", 14)} Đặt lại bộ lọc</button></div>`;

    return `
      <div class="stack">
        <div class="filter-bar">
          <div class="pill-group" role="group" aria-label="Lọc theo dạng bài">
            ${catPills.map((p) => `
              <button type="button" class="filter-pill ${f.category === p.id ? "active" : ""}" aria-pressed="${f.category === p.id}" data-filter-cat="${p.id}">
                ${p.ic ? icon(p.ic, 14) : ""}
                <span>${p.label}</span>
              </button>
            `).join("")}
          </div>
          <div class="filter-controls">
            <div class="search-wrap">
              <span class="search-icon">${icon("search", 16)}</span>
              <input type="search" class="input input-search" id="practiceSearchInput" value="${escapeHtml(f.query)}" aria-label="Tìm kiếm câu hỏi" placeholder="Tìm theo từ khóa (vd: Bayes, CLT, Student, pin, trứng vịt)..." />
            </div>
            <select class="select" id="practiceSemesterSelect" aria-label="Lọc theo học kỳ">
              <option value="all">Mọi học kỳ (${SEMESTERS.length})</option>
              ${SEMESTERS.map((s) => `<option value="${s}" ${f.semester === s ? "selected" : ""}>Kỳ ${s}</option>`).join("")}
            </select>
            <select class="select" id="practiceCourseSelect" aria-label="Lọc theo mã học phần">
              <option value="all">Mọi mã học phần</option>
              ${COURSES.map((c) => `<option value="${c}" ${f.course === c ? "selected" : ""}>${COURSE_LABELS[c] || c}</option>`).join("")}
            </select>
            <select class="select" id="practiceStatusSelect" aria-label="Lọc theo trạng thái ôn tập">
              <option value="all">Mọi trạng thái</option>
              <option value="todo" ${f.status === "todo" ? "selected" : ""}>Chưa làm</option>
              <option value="review" ${f.status === "review" ? "selected" : ""}>Cần ôn lại</option>
              <option value="mastered" ${f.status === "mastered" ? "selected" : ""}>Đã vững</option>
            </select>
          </div>
          <div class="row-between">
            <span class="muted-sm tabular">Đang hiển thị <strong>${filtered.length}</strong> / ${ALL_QUESTIONS.length} câu hỏi</span>
            <div class="row-gap">
              <button type="button" class="btn btn-ghost btn-sm" id="collapseAllSolBtn">${icon("eyeOff", 14)} Ẩn hết lời giải</button>
              <button type="button" class="btn btn-ghost btn-sm" id="expandAllSolBtn">${icon("eye", 14)} Mở hết lời giải</button>
            </div>
          </div>
        </div>
        <div class="stack">${listHtml}</div>
      </div>
    `;
  }

  // ---------- VIEW 3: MOCK EXAM SIMULATOR ----------
  function stopExamTimer() {
    if (ui.exam.timerHandle) {
      clearInterval(ui.exam.timerHandle);
      ui.exam.timerHandle = null;
    }
    ui.exam.running = false;
  }

  function startExamTimer() {
    if (ui.exam.running || ui.exam.submitted) return;
    ui.exam.running = true;
    ui.exam.timerHandle = setInterval(() => {
      if (ui.exam.secondsLeft > 0) {
        ui.exam.secondsLeft -= 1;
        const el = document.getElementById("examTimerDisplay");
        const bar = document.getElementById("examTimeFill");
        if (el) {
          el.textContent = formatTime(ui.exam.secondsLeft);
          el.classList.toggle("warning", ui.exam.secondsLeft <= 15 * 60);
        }
        if (bar) {
          const pct = (ui.exam.secondsLeft / (90 * 60)) * 100;
          bar.style.width = `${pct}%`;
          bar.classList.toggle("warning", ui.exam.secondsLeft <= 15 * 60);
        }
      } else {
        stopExamTimer();
        ui.exam.submitted = true;
        showToast("Hết giờ 90 phút — đã tự động mở đáp án đối chiếu!");
        renderMain();
      }
    }, 1000);
  }

  function formatTime(totalSec) {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function loadOriginalExam(examId) {
    const exam = DATA.exams.find((e) => e.id === examId) || DATA.exams[0];
    stopExamTimer();
    ui.exam = {
      ...ui.exam,
      mode: "original",
      examId: exam.id,
      title: exam.title,
      courseCode: exam.courseCode,
      questions: exam.questions.map((q) => ({
        ...q,
        examTitle: exam.title,
        semester: exam.semester,
        courseCode: exam.courseCode,
      })),
      appendix: exam.appendix || null,
      secondsLeft: (exam.durationMinutes || 90) * 60,
      running: false,
      timerHandle: null,
      submitted: false,
      drafts: {},
      scores: {},
    };
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function buildRandomExam(courseType) {
    stopExamTimer();
    const isSelfContainedVi = (q) =>
      q.courseCode !== "MI2020E" &&
      !/số liệu ở\s*câu/i.test(q.statement) &&
      !/Câu\s*[34]/i.test(q.statement);
    const poolBase = ALL_QUESTIONS.filter(isSelfContainedVi);
    const probPool = poolBase.filter((q) => q.primaryCategory === "prob");
    const rv1dPool = poolBase.filter((q) => q.primaryCategory === "rv1d");
    const rv2dPool = poolBase.filter((q) => q.primaryCategory === "rv2d");
    const estPool = poolBase.filter((q) => q.categories.includes("estimation"));
    const testPool = poolBase.filter((q) => q.categories.includes("testing"));

    const chosen = [];
    const usedIds = new Set();
    const addUnique = (pool) => {
      const avail = pool.filter((q) => !usedIds.has(q.id));
      const pick = pickRandom(avail.length ? avail : pool);
      if (pick) {
        usedIds.add(pick.id);
        chosen.push({ ...pick });
      }
    };

    if (courseType === "MI2020") {
      addUnique(probPool);
      addUnique(rv1dPool);
      addUnique(rv2dPool);
      addUnique(estPool);
      addUnique(testPool);
      chosen.forEach((q) => { q.points = 2.0; });
    } else {
      addUnique(probPool);
      addUnique(rv1dPool);
      addUnique(estPool);
      addUnique(testPool);
      chosen.forEach((q) => { q.points = 2.5; });
    }

    ui.exam = {
      ...ui.exam,
      mode: "random",
      examId: `random-${courseType}-${Date.now()}`,
      title: `Đề trộn ngẫu nhiên chuẩn ${courseType} (${chosen.length} câu)`,
      courseCode: courseType,
      questions: chosen,
      appendix: DATA.exams.find((e) => e.appendix)?.appendix || null,
      secondsLeft: 90 * 60,
      running: false,
      timerHandle: null,
      submitted: false,
      drafts: {},
      scores: {},
    };
    showToast(`Đã tạo đề trộn chuẩn ${courseType} (${chosen.length} câu)`);
  }

  function calcCurrentExamScore() {
    return ui.exam.questions.reduce((acc, q) => {
      const val = parseFloat(ui.exam.scores[q.id]);
      return acc + (Number.isFinite(val) ? val : 0);
    }, 0);
  }

  function renderExamView() {
    const ex = ui.exam;
    const totalScore = calcCurrentExamScore();
    const isWarn = ex.secondsLeft <= 15 * 60;
    const timePct = (ex.secondsLeft / (90 * 60)) * 100;

    return `
      <div class="stack">
        <div class="card">
          <div class="row-between">
            <div class="row-gap">
              <label for="examPickerSelect" class="field-label" style="margin:0">Chọn đề gốc HUST (${DATA.exams.length} đề):</label>
              <select class="select" id="examPickerSelect">
                ${SEMESTERS.map((sem) => `
                  <optgroup label="Học kỳ ${sem}">
                    ${DATA.exams.filter((e) => e.semester === sem).map((e) => `
                      <option value="${e.id}" ${ex.mode === "original" && ex.examId === e.id ? "selected" : ""}>
                        ${escapeHtml(e.title)} (${e.questions.length} câu)
                      </option>
                    `).join("")}
                  </optgroup>
                `).join("")}
              </select>
            </div>
            <div class="row-gap">
              <button type="button" class="btn btn-secondary btn-sm" id="randomMI2020Btn">${icon("shuffle", 15)} Trộn đề MI2020 (5 câu)</button>
              <button type="button" class="btn btn-secondary btn-sm" id="randomMI2021Btn">${icon("shuffle", 15)} Trộn đề MI2021 (4 câu)</button>
            </div>
          </div>
        </div>

        <div class="exam-toolbar">
          <div class="row-between">
            <div class="row-gap">
              <div class="timer-display ${isWarn ? "warning" : ""}" id="examTimerDisplay" aria-label="Thời gian còn lại">${formatTime(ex.secondsLeft)}</div>
              <div>
                <div style="font-weight:700">${escapeHtml(ex.title)}</div>
                <div class="muted-sm">${ex.questions.length} câu tự luận • ${ex.submitted ? "Đã nộp bài — đối chiếu đáp án bên dưới" : (ex.running ? "Đang tính giờ làm bài" : "Nhấn Bắt đầu để đếm ngược 90 phút")}</div>
              </div>
            </div>
            <div class="row-gap">
              ${!ex.submitted ? `
                <button type="button" class="btn btn-secondary btn-sm" id="examTimerToggleBtn">
                  ${icon(ex.running ? "pause" : "play", 15)}
                  <span>${ex.running ? "Tạm dừng" : "Bắt đầu giờ"}</span>
                </button>
                <button type="button" class="btn btn-ghost btn-sm" id="examTimerResetBtn">${icon("rotateCcw", 15)} Đặt lại</button>
                <button type="button" class="btn btn-primary btn-sm" id="submitExamBtn">${icon("checkCircle", 15)} Nộp bài &amp; Xem giải</button>
              ` : `
                <div class="badge badge-teal tabular" style="font-size:13.5px;padding:6px 12px">Tổng điểm tự chấm: <strong id="examTotalScoreLabel">${totalScore.toFixed(2)}</strong> / 10</div>
                <button type="button" class="btn btn-teal btn-sm" id="saveExamAttemptBtn">${icon("save", 15)} Lưu điểm</button>
                <button type="button" class="btn btn-secondary btn-sm" id="retakeExamBtn">${icon("rotateCcw", 15)} Làm lại</button>
              `}
              <button type="button" class="btn btn-ghost btn-sm" id="printExamBtn">${icon("printer", 15)} In đề</button>
            </div>
          </div>
          <div class="exam-time-progress" aria-hidden="true">
            <div class="exam-time-fill ${isWarn ? "warning" : ""}" id="examTimeFill" style="width:${timePct}%"></div>
          </div>
        </div>

        <div class="stack">
          ${ex.questions.map((q, idx) => renderQuestionCard(q, {
            examMode: true,
            examSubmitted: ex.submitted,
            displayIndex: idx + 1,
            totalExamQuestions: ex.questions.length,
          })).join("")}
        </div>

        ${ex.appendix ? `
          <div class="card">
            <h2 class="section-title" style="margin-bottom:12px">${escapeHtml(ex.appendix.title)}</h2>
            <div class="grid-2">
              ${ex.appendix.tables.map((t) => `
                <div>
                  <div class="muted-sm" style="font-weight:600;margin-bottom:6px">${escapeHtml(t.caption || "")}</div>
                  ${renderDataTable(t)}
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  // ---------- VIEW 4: FORMULAS & CALCULATOR ----------
  function renderCriticalTablesHtml() {
    const normRows = STUDY.criticalTables.normal.map((r) => `
      <tr>
        <td><strong>${r.alpha}</strong></td>
        <td><strong>${r.z}</strong></td>
        <td>${r.phi}</td>
        <td style="text-align:left">${r.use}</td>
      </tr>
    `).join("");

    const tRows = STUDY.criticalTables.student.map((r) => `
      <tr>
        <td><strong>${r.k}</strong></td>
        <td>${r.a005}</td>
        <td>${r.a0025}</td>
        <td>${r.a001}</td>
        <td>${r.a0005}</td>
      </tr>
    `).join("");

    return `
      <div class="stack">
        <div>
          <h3 class="section-title" style="margin-bottom:10px">1. Giá trị tới hạn phân phối Chuẩn tắc z<sub>α</sub> (P(Z &gt; z<sub>α</sub>) = α)</h3>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>α</th><th>z<sub>α</sub></th><th>Φ(z<sub>α</sub>) = 1 − α</th><th style="text-align:left">Ứng dụng phổ biến trong đề HUST</th></tr></thead>
              <tbody>${normRows}</tbody>
            </table>
          </div>
        </div>
        <div>
          <h3 class="section-title" style="margin-bottom:10px">2. Giá trị tới hạn phân phối Student t<sub>α</sub>(k)</h3>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Bậc tự do k</th><th>α = 0,05 (1 phía 5%)</th><th>α = 0,025 (2 phía 5%)</th><th>α = 0,01 (1 phía 1%)</th><th>α = 0,005 (2 phía 1%)</th></tr></thead>
              <tbody>${tRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderFormulasView() {
    const tab = ui.formulas.tab;
    let bodyHtml = "";

    if (tab === "handbook") {
      const catFilter = ui.formulas.categoryFilter;
      const groups = STUDY.formulaGroups.filter((g) => catFilter === "all" || g.categoryId === catFilter);
      bodyHtml = `
        <div class="pill-group" role="group" aria-label="Lọc mảng công thức">
          <button type="button" class="filter-pill ${catFilter === "all" ? "active" : ""}" aria-pressed="${catFilter === "all"}" data-fcat="all">Tất cả 5 mảng</button>
          ${STUDY.categories.map((c) => `
            <button type="button" class="filter-pill ${catFilter === c.id ? "active" : ""}" aria-pressed="${catFilter === c.id}" data-fcat="${c.id}">
              ${icon(CAT_ICON[c.id], 14)}
              <span>${c.shortName}</span>
            </button>
          `).join("")}
        </div>
        ${groups.map((g) => `
          <section class="stack" style="gap:12px">
            <h2 class="section-title">${g.title}</h2>
            <div class="grid-2">
              ${g.items.map((item) => `
                <div class="formula-card">
                  <div style="font-weight:700;font-size:15.5px">${item.name}</div>
                  <div class="formula-math">${renderMathMarkdown(item.latex)}</div>
                  <div class="muted-sm">${renderMathMarkdown(item.note)}</div>
                  <div class="pitfall-callout">
                    <span class="pitfall-icon">${icon("alertTriangle", 16)}</span>
                    <div><strong>Bẫy hay sai:</strong> ${renderMathMarkdown(item.pitfall)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </section>
        `).join("")}
      `;
    } else if (tab === "calc_mean") {
      bodyHtml = `
        <div class="card stack">
          <div class="row-between">
            <div>
              <h2 class="section-title">Máy tính kiểm tra Mẫu, Khoảng tin cậy &amp; Kiểm định μ</h2>
              <p class="muted-sm" style="margin-top:4px">Nhập bảng tần số dạng <code>giá_trị: tần_số</code> hoặc khoảng <code>[a-b): tần_số</code> để đối chiếu kết quả bấm máy Casio.</p>
            </div>
            <div class="row-gap">
              <button type="button" class="btn btn-secondary btn-sm" data-preset="pin2025">Mẫu: Pin 2025.1</button>
              <button type="button" class="btn btn-secondary btn-sm" data-preset="sp2025">Mẫu: SP 2025.2</button>
              <button type="button" class="btn btn-secondary btn-sm" data-preset="trung2024">Mẫu: Trứng 2024.2</button>
            </div>
          </div>

          <div>
            <label for="calcSampleInput" class="field-label">Bảng số liệu mẫu (ngăn cách bằng dấu phẩy hoặc xuống dòng)</label>
            <textarea class="textarea" id="calcSampleInput" aria-describedby="calcSampleErr" style="font-family:var(--font-mono);min-height:74px">[6-8): 8, [8-10): 32, [10-12): 37, [12-14]: 23</textarea>
            <div class="field-error" id="calcSampleErr" role="alert"></div>
          </div>

          <div class="calc-grid">
            <div>
              <label for="calcConfSelect" class="field-label">Độ tin cậy (1 − α)</label>
              <select class="select" id="calcConfSelect" style="width:100%">
                <option value="0.95" selected>95% (z = 1,96 / 1,645)</option>
                <option value="0.98">98% (z = 2,326 / 2,054)</option>
                <option value="0.99">99% (z = 2,576 / 2,326)</option>
              </select>
            </div>
            <div>
              <label for="calcTargetE" class="field-label">Sai số mục tiêu ε (tính n<sub>min</sub>)</label>
              <input type="number" step="0.01" class="input" id="calcTargetE" value="0.25" style="width:100%" />
            </div>
            <div>
              <label for="calcMu0" class="field-label">Giả thuyết μ<sub>0</sub> (kiểm định)</label>
              <input type="number" step="0.1" class="input" id="calcMu0" value="10" style="width:100%" />
            </div>
            <div>
              <label for="calcAlphaSelect" class="field-label">Mức ý nghĩa α</label>
              <select class="select" id="calcAlphaSelect" style="width:100%">
                <option value="0.05" selected>5% (α = 0,05)</option>
                <option value="0.01">1% (α = 0,01)</option>
              </select>
            </div>
          </div>

          <div>
            <button type="button" class="btn btn-navy" id="runMeanCalcBtn">${icon("calculator", 16)} Tính &amp; Kiểm tra ngay</button>
          </div>
          <div id="meanCalcOutput"></div>
        </div>
      `;
    } else if (tab === "calc_prop") {
      bodyHtml = `
        <div class="card stack">
          <div>
            <h2 class="section-title">Máy tính Ước lượng &amp; Kiểm định Tỷ lệ (1 mẫu &amp; 2 mẫu)</h2>
            <p class="muted-sm" style="margin-top:4px">Tự động tính tỷ lệ mẫu p̂, khoảng tin cậy 2 phía / 1 phía, cỡ mẫu tối thiểu N<sub>min</sub>, số mẫu cần khảo sát thêm và Z<sub>qs</sub>.</p>
          </div>
          <div class="calc-grid">
            <div>
              <label for="propM1" class="field-label">Mẫu 1: Số phần tử m₁</label>
              <input type="number" class="input" id="propM1" value="27" style="width:100%" />
            </div>
            <div>
              <label for="propN1" class="field-label">Mẫu 1: Cỡ mẫu n₁</label>
              <input type="number" class="input" id="propN1" value="100" style="width:100%" />
            </div>
            <div>
              <label for="propConf" class="field-label">Độ tin cậy KTC</label>
              <select class="select" id="propConf" style="width:100%">
                <option value="0.95" selected>95%</option>
                <option value="0.98">98%</option>
                <option value="0.99">99%</option>
              </select>
            </div>
            <div>
              <label for="propEps" class="field-label">Sai số mục tiêu ε</label>
              <input type="number" step="0.005" class="input" id="propEps" value="0.06" style="width:100%" />
            </div>
            <div>
              <label for="propP0" class="field-label">Giả thuyết p₀ (KĐ 1 tỷ lệ)</label>
              <input type="number" step="0.01" class="input" id="propP0" value="0.20" style="width:100%" />
            </div>
            <div>
              <label for="propM2" class="field-label">Mẫu 2 (tuỳ chọn): m₂</label>
              <input type="number" class="input" id="propM2" value="" placeholder="VD: 91" style="width:100%" />
            </div>
            <div>
              <label for="propN2" class="field-label">Mẫu 2 (tuỳ chọn): n₂</label>
              <input type="number" class="input" id="propN2" value="" placeholder="VD: 400" style="width:100%" />
            </div>
          </div>
          <div class="field-error" id="propCalcErr" role="alert"></div>
          <div>
            <button type="button" class="btn btn-navy" id="runPropCalcBtn">${icon("percent", 16)} Tính kết quả Tỷ lệ</button>
          </div>
          <div id="propCalcOutput"></div>
        </div>
      `;
    } else {
      bodyHtml = `<div class="card">${renderCriticalTablesHtml()}</div>`;
    }

    return `
      <div class="stack">
        <div class="row-gap">
          <div class="segmented" role="tablist" aria-label="Công cụ sổ tay và máy tính">
            <button type="button" role="tab" aria-selected="${tab === "handbook"}" class="segmented-btn ${tab === "handbook" ? "active" : ""}" data-ftab="handbook">${icon("sigma", 15)} Sổ tay Công thức</button>
            <button type="button" role="tab" aria-selected="${tab === "calc_mean"}" class="segmented-btn ${tab === "calc_mean" ? "active" : ""}" data-ftab="calc_mean">${icon("calculator", 15)} Máy tính Mẫu &amp; μ</button>
            <button type="button" role="tab" aria-selected="${tab === "calc_prop"}" class="segmented-btn ${tab === "calc_prop" ? "active" : ""}" data-ftab="calc_prop">${icon("percent", 15)} Máy tính Tỷ lệ p</button>
            <button type="button" role="tab" aria-selected="${tab === "tables"}" class="segmented-btn ${tab === "tables" ? "active" : ""}" data-ftab="tables">${icon("table", 15)} Bảng tra z &amp; t</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  const Z_LOOKUP = {
    "0.95": { two: 1.96, one: 1.645 },
    "0.98": { two: 2.326, one: 2.054 },
    "0.99": { two: 2.576, one: 2.326 },
  };

  function parseFrequencyInput(str) {
    const tokens = str.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean);
    const pairs = [];
    for (const tok of tokens) {
      if (tok.includes(":")) {
        const [lhs, rhs] = tok.split(":").map((s) => s.trim());
        const freq = parseFloat(rhs.replace(",", "."));
        if (!Number.isFinite(freq) || freq <= 0) continue;
        const iv = lhs.match(/(-?\d+(?:[.,]\d+)?)\s*[-–]\s*(-?\d+(?:[.,]\d+)?)/);
        if (iv) {
          const a = parseFloat(iv[1].replace(",", "."));
          const b = parseFloat(iv[2].replace(",", "."));
          pairs.push({ x: (a + b) / 2, n: freq });
        } else {
          const val = parseFloat(lhs.replace(",", "."));
          if (Number.isFinite(val)) pairs.push({ x: val, n: freq });
        }
      } else {
        const val = parseFloat(tok.replace(",", "."));
        if (Number.isFinite(val)) pairs.push({ x: val, n: 1 });
      }
    }
    return pairs;
  }

  function computeMeanCalc() {
    const out = document.getElementById("meanCalcOutput");
    const sampleEl = document.getElementById("calcSampleInput");
    const errEl = document.getElementById("calcSampleErr");
    if (!out || !sampleEl) return;

    const pairs = parseFrequencyInput(sampleEl.value);
    const n = pairs.reduce((s, p) => s + p.n, 0);
    if (n < 2) {
      sampleEl.setAttribute("aria-invalid", "true");
      errEl.textContent = "Cần ít nhất 2 quan sát hợp lệ — ví dụ: [6-8): 8, [8-10): 32 hoặc 12: 11, 14: 12.";
      out.innerHTML = "";
      return;
    }
    sampleEl.removeAttribute("aria-invalid");
    errEl.textContent = "";

    const mean = pairs.reduce((s, p) => s + p.x * p.n, 0) / n;
    const ss = pairs.reduce((s, p) => s + p.n * Math.pow(p.x - mean, 2), 0);
    const s2 = ss / (n - 1);
    const s = Math.sqrt(s2);
    const se = s / Math.sqrt(n);

    const confKey = document.getElementById("calcConfSelect").value;
    const zTwo = Z_LOOKUP[confKey].two;
    const zOne = Z_LOOKUP[confKey].one;
    const eTwo = zTwo * se;
    const eOne = zOne * se;

    const targetE = parseFloat(document.getElementById("calcTargetE").value) || 0.25;
    const nMin = Math.ceil(Math.pow((zTwo * s) / targetE, 2));

    const mu0 = parseFloat(document.getElementById("calcMu0").value);
    const alpha = document.getElementById("calcAlphaSelect").value;
    const zAlphaOne = alpha === "0.01" ? 2.326 : 1.645;
    const zAlphaTwo = alpha === "0.01" ? 2.576 : 1.96;
    const uQs = Number.isFinite(mu0) ? (mean - mu0) / se : NaN;

    const fmt = (v) => v.toFixed(4).replace(".", ",");
    let testVerdict = "";
    if (Number.isFinite(uQs)) {
      const rejRight = uQs > zAlphaOne ? "Bác bỏ H₀ (μ > μ₀)" : "Chưa bác bỏ H₀";
      const rejLeft = uQs < -zAlphaOne ? "Bác bỏ H₀ (μ < μ₀)" : "Chưa bác bỏ H₀";
      const rejTwo = Math.abs(uQs) > zAlphaTwo ? "Bác bỏ H₀ (μ ≠ μ₀)" : "Chưa bác bỏ H₀";
      testVerdict = `
        <div class="calc-metric wide">
          <div class="row-between">
            <div class="calc-metric-label">Kiểm định với μ₀ = ${mu0} (mức ý nghĩa α = ${Number(alpha) * 100}%)</div>
            <div class="calc-metric-val" style="margin:0">U<sub>qs</sub> = ${fmt(uQs)}</div>
          </div>
          <div class="verdict-grid">
            <div class="verdict-item"><span class="muted-sm">H₁: μ &gt; μ₀ (z=${zAlphaOne})</span><br><strong>${rejRight}</strong></div>
            <div class="verdict-item"><span class="muted-sm">H₁: μ &lt; μ₀ (−z=−${zAlphaOne})</span><br><strong>${rejLeft}</strong></div>
            <div class="verdict-item"><span class="muted-sm">H₁: μ ≠ μ₀ (±${zAlphaTwo})</span><br><strong>${rejTwo}</strong></div>
          </div>
        </div>
      `;
    }

    out.innerHTML = `
      <div class="calc-result-box">
        <div class="calc-metric">
          <div class="calc-metric-label">Cỡ mẫu n &amp; Trung bình mẫu <span style="text-decoration:overline">x</span></div>
          <div class="calc-metric-val">n = ${n} • <span style="text-decoration:overline">x</span> = ${fmt(mean)}</div>
        </div>
        <div class="calc-metric">
          <div class="calc-metric-label">Phương sai s² &amp; Độ lệch chuẩn s</div>
          <div class="calc-metric-val">s² = ${fmt(s2)} • s = ${fmt(s)}</div>
        </div>
        <div class="calc-metric">
          <div class="calc-metric-label">KTC 2 phía (${Number(confKey) * 100}%, z=${zTwo})</div>
          <div class="calc-metric-val">(${fmt(mean - eTwo)}; ${fmt(mean + eTwo)})</div>
          <div class="muted-sm">Sai số ε = ${fmt(eTwo)}</div>
        </div>
        <div class="calc-metric">
          <div class="calc-metric-label">KTC 1 phía (${Number(confKey) * 100}%, z=${zOne})</div>
          <div class="calc-metric-val">Tối đa: ${fmt(mean + eOne)}<br>Tối thiểu: ${fmt(mean - eOne)}</div>
        </div>
        <div class="calc-metric">
          <div class="calc-metric-label">Cỡ mẫu tối thiểu (ε ≤ ${targetE}, ${Number(confKey) * 100}%)</div>
          <div class="calc-metric-val">n<sub>min</sub> = ${nMin}</div>
          <div class="muted-sm">Cần khảo sát thêm: ${Math.max(0, nMin - n)}</div>
        </div>
        ${testVerdict}
      </div>
    `;
  }

  function computePropCalc() {
    const out = document.getElementById("propCalcOutput");
    const errEl = document.getElementById("propCalcErr");
    const m1El = document.getElementById("propM1");
    const n1El = document.getElementById("propN1");
    if (!out || !m1El || !n1El) return;

    const m1 = parseFloat(m1El.value);
    const n1 = parseFloat(n1El.value);
    if (!Number.isFinite(m1) || !Number.isFinite(n1) || n1 <= 0 || m1 < 0 || m1 > n1) {
      m1El.setAttribute("aria-invalid", "true");
      n1El.setAttribute("aria-invalid", "true");
      errEl.textContent = "Vui lòng nhập m₁ và n₁ hợp lệ sao cho 0 ≤ m₁ ≤ n₁ và n₁ > 0.";
      out.innerHTML = "";
      return;
    }
    m1El.removeAttribute("aria-invalid");
    n1El.removeAttribute("aria-invalid");
    errEl.textContent = "";

    const f = m1 / n1;
    const conf = document.getElementById("propConf").value;
    const zTwo = Z_LOOKUP[conf].two;
    const zOne = Z_LOOKUP[conf].one;
    const se = Math.sqrt((f * (1 - f)) / n1);
    const eps = parseFloat(document.getElementById("propEps").value) || 0.05;
    const nMin = Math.ceil((zTwo * zTwo * f * (1 - f)) / (eps * eps));

    const p0 = parseFloat(document.getElementById("propP0").value);
    const z1 = (Number.isFinite(p0) && p0 > 0 && p0 < 1)
      ? (f - p0) / Math.sqrt((p0 * (1 - p0)) / n1)
      : NaN;

    const m2 = parseFloat(document.getElementById("propM2").value);
    const n2 = parseFloat(document.getElementById("propN2").value);
    let twoPropHtml = "";
    if (Number.isFinite(m2) && Number.isFinite(n2) && n2 > 0 && m2 >= 0 && m2 <= n2) {
      const f2 = m2 / n2;
      const pPool = (m1 + m2) / (n1 + n2);
      const z2 = (f - f2) / Math.sqrt(pPool * (1 - pPool) * (1 / n1 + 1 / n2));
      twoPropHtml = `
        <div class="calc-metric">
          <div class="calc-metric-label">So sánh 2 tỷ lệ (f₁ vs f₂ = ${f2.toFixed(4).replace(".", ",")})</div>
          <div class="calc-metric-val">p̂ gộp = ${pPool.toFixed(4).replace(".", ",")}<br>Z<sub>qs</sub> = ${z2.toFixed(4).replace(".", ",")}</div>
        </div>
      `;
    }

    const fmt = (v) => v.toFixed(4).replace(".", ",");
    out.innerHTML = `
      <div class="calc-result-box">
        <div class="calc-metric">
          <div class="calc-metric-label">Tỷ lệ mẫu f = m₁ / n₁</div>
          <div class="calc-metric-val">${fmt(f)} (${(f * 100).toFixed(2)}%)</div>
        </div>
        <div class="calc-metric">
          <div class="calc-metric-label">KTC 2 phía (${Number(conf) * 100}%, z=${zTwo})</div>
          <div class="calc-metric-val">(${fmt(Math.max(0, f - zTwo * se))}; ${fmt(Math.min(1, f + zTwo * se))})</div>
        </div>
        <div class="calc-metric">
          <div class="calc-metric-label">KTC 1 phía (${Number(conf) * 100}%, z=${zOne})</div>
          <div class="calc-metric-val">Tối đa: ${fmt(Math.min(1, f + zOne * se))}<br>Tối thiểu: ${fmt(Math.max(0, f - zOne * se))}</div>
        </div>
        <div class="calc-metric">
          <div class="calc-metric-label">Cỡ mẫu tối thiểu (ε ≤ ${eps})</div>
          <div class="calc-metric-val">N<sub>min</sub> = ${nMin} (Thêm: ${Math.max(0, nMin - n1)})</div>
        </div>
        ${Number.isFinite(z1) ? `
          <div class="calc-metric">
            <div class="calc-metric-label">Kiểm định 1 tỷ lệ với p₀ = ${p0}</div>
            <div class="calc-metric-val">Z<sub>qs</sub> = ${fmt(z1)}</div>
          </div>
        ` : ""}
        ${twoPropHtml}
      </div>
    `;
  }

  // ---------- VIEW 5: 3D FLIP FLASHCARDS ----------
  function getActiveFlashcards() {
    const fc = ui.flashcards;
    return fc.order
      .map((id) => STUDY.flashcards.find((f) => f.id === id))
      .filter(Boolean)
      .filter((card) => {
        if (fc.category !== "all" && card.category !== fc.category) return false;
        if (fc.unmasteredOnly && persisted.fcMastered[card.id]) return false;
        return true;
      });
  }

  function renderFlashcardsView() {
    const fc = ui.flashcards;
    const list = getActiveFlashcards();
    const masteredTotal = STUDY.flashcards.filter((f) => persisted.fcMastered[f.id]).length;
    const deckPct = Math.round((masteredTotal / STUDY.flashcards.length) * 100);

    if (fc.index >= list.length) fc.index = 0;
    const card = list[fc.index];

    const stageHtml = card
      ? (() => {
          const cat = getCategoryInfo(card.category);
          const isMastered = Boolean(persisted.fcMastered[card.id]);
          return `
            <div class="flashcard-stage">
              <div class="row-between">
                <span class="muted-sm tabular">Thẻ <strong>${fc.index + 1} / ${list.length}</strong> • Đã thuộc <strong>${masteredTotal}/${STUDY.flashcards.length}</strong> (${deckPct}%)</span>
                <div class="row-gap">
                  <button type="button" class="btn btn-ghost btn-sm" id="fcShuffleBtn">${icon("shuffle", 15)} Trộn thẻ</button>
                  <button type="button" class="btn btn-ghost btn-sm" id="fcResetBtn">${icon("rotateCcw", 15)} Đặt lại</button>
                </div>
              </div>

              <div class="progress-bar" aria-hidden="true">
                <div class="progress-fill" style="width:${deckPct}%"></div>
              </div>

              <div class="fc-scene">
                <div class="fc-card-3d ${fc.flipped ? "is-flipped" : ""}" id="flashcardBox" tabindex="0" role="button" aria-pressed="${fc.flipped}" aria-label="${fc.flipped ? "Mặt sau đáp án — nhấn để lật lại câu hỏi" : "Mặt trước câu hỏi — nhấn để xem đáp án"}">
                  <div class="fc-face fc-face-front">
                    <div class="row-between">
                      <span class="flashcard-face-label">${icon("layers", 14)} Câu hỏi nhận dạng</span>
                      <span class="badge ${cat.badgeClass}">${icon(CAT_ICON[cat.id], 13)} ${cat.shortName}</span>
                    </div>
                    <div class="flashcard-body">${renderMathMarkdown(card.front)}</div>
                    <div class="flashcard-hint">
                      <span>Nhấn thẻ hoặc phím <code>Space</code> để lật</span>
                      <span>${isMastered ? "Đã đánh dấu thuộc" : "Chưa thuộc"}</span>
                    </div>
                  </div>
                  <div class="fc-face fc-face-back">
                    <div class="row-between">
                      <span class="flashcard-face-label">${icon("checkCircle", 14)} Đáp án &amp; Công thức chuẩn</span>
                      <span class="badge ${cat.badgeClass}">${icon(CAT_ICON[cat.id], 13)} ${cat.shortName}</span>
                    </div>
                    <div class="flashcard-body">${renderMathMarkdown(card.back)}</div>
                    <div class="flashcard-hint">
                      <span>Phím tắt: <code>1</code> Cần ôn • <code>2</code> Đã thuộc • <code>← / →</code> Chuyển thẻ</span>
                      <span>${isMastered ? "Đã đánh dấu thuộc" : "Chưa thuộc"}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="row-between">
                <button type="button" class="btn btn-secondary" id="fcPrevBtn">${icon("arrowLeft", 16)} Thẻ trước</button>
                <div class="row-gap">
                  <button type="button" class="btn btn-secondary" id="fcMarkReviewBtn">Cần ôn lại</button>
                  <button type="button" class="btn btn-teal" id="fcMarkDoneBtn">${icon("check", 16)} Đã thuộc</button>
                </div>
                <button type="button" class="btn btn-secondary" id="fcNextBtn">Thẻ tiếp ${icon("arrowRight", 16)}</button>
              </div>
            </div>
          `;
        })()
      : `<div class="card empty-state">Bạn đã thuộc hết các thẻ trong bộ lọc này!<br><button type="button" class="btn btn-secondary btn-sm" id="fcShowAllBtn" style="margin-top:14px">Hiện lại tất cả thẻ</button></div>`;

    return `
      <div class="stack">
        <div class="filter-bar">
          <div class="row-between">
            <div class="pill-group" role="group" aria-label="Lọc thẻ theo chuyên đề">
              <button type="button" class="filter-pill ${fc.category === "all" ? "active" : ""}" aria-pressed="${fc.category === "all"}" data-fccat="all">Tất cả (${STUDY.flashcards.length})</button>
              ${STUDY.categories.map((c) => `
                <button type="button" class="filter-pill ${fc.category === c.id ? "active" : ""}" aria-pressed="${fc.category === c.id}" data-fccat="${c.id}">
                  ${icon(CAT_ICON[c.id], 14)}
                  <span>${c.shortName}</span>
                </button>
              `).join("")}
            </div>
            <label class="row-gap muted-sm" style="cursor:pointer;font-weight:600">
              <input type="checkbox" id="fcUnmasteredToggle" ${fc.unmasteredOnly ? "checked" : ""} />
              Chỉ ôn thẻ chưa thuộc
            </label>
          </div>
        </div>
        ${stageHtml}
      </div>
    `;
  }

  // ---------- MAIN RENDER & EVENTS ----------
  function renderMain() {
    const el = document.getElementById("mainContent");
    if (ui.view === "dashboard") el.innerHTML = renderDashboard();
    else if (ui.view === "practice") el.innerHTML = renderPractice();
    else if (ui.view === "exam") el.innerHTML = renderExamView();
    else if (ui.view === "formulas") {
      el.innerHTML = renderFormulasView();
      if (ui.formulas.tab === "calc_mean") computeMeanCalc();
      if (ui.formulas.tab === "calc_prop") computePropCalc();
    } else if (ui.view === "flashcards") el.innerHTML = renderFlashcardsView();

    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    const main = document.getElementById("mainContent");

    // Dashboard
    main.querySelectorAll("[data-bp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.blueprintCourse = btn.dataset.bp;
        renderMain();
      });
    });

    const heroExam = document.getElementById("heroExamBtn");
    if (heroExam) heroExam.addEventListener("click", () => setView("exam"));

    main.querySelectorAll("[data-jump-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.practice.category = btn.dataset.jumpCat;
        ui.practice.semester = "all";
        ui.practice.course = "all";
        ui.practice.status = "all";
        ui.practice.query = "";
        setView("practice");
      });
    });

    main.querySelectorAll("[data-open-question]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.dataset.openQuestion;
        ui.practice.category = "all";
        ui.practice.semester = "all";
        ui.practice.course = "all";
        ui.practice.status = "all";
        ui.practice.query = "";
        setView("practice");
        setTimeout(() => {
          const target = document.getElementById(`qcard-${qId}`);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    });

    const jumpAll = document.getElementById("jumpAllPracticeBtn");
    if (jumpAll) jumpAll.addEventListener("click", () => setView("practice"));

    const clearHist = document.getElementById("clearHistoryBtn");
    if (clearHist) {
      clearHist.addEventListener("click", () => {
        openConfirmDialog({
          title: "Xóa lịch sử thi thử?",
          desc: "Toàn bộ điểm các lần thi thử đã lưu trên trình duyệt này sẽ bị xóa.",
          okLabel: "Xóa lịch sử",
          onConfirm: () => {
            persisted.examHistory = [];
            saveState();
            showToast("Đã xóa lịch sử thi thử");
            renderMain();
          },
        });
      });
    }

    // Practice filters
    main.querySelectorAll("[data-filter-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.practice.category = btn.dataset.filterCat;
        renderMain();
      });
    });

    const searchInput = document.getElementById("practiceSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        ui.practice.query = e.target.value;
        const pos = e.target.selectionStart;
        renderMain();
        const refreshed = document.getElementById("practiceSearchInput");
        if (refreshed) {
          refreshed.focus();
          refreshed.setSelectionRange(pos, pos);
        }
      });
    }

    const semSel = document.getElementById("practiceSemesterSelect");
    if (semSel) semSel.addEventListener("change", (e) => { ui.practice.semester = e.target.value; renderMain(); });

    const courseSel = document.getElementById("practiceCourseSelect");
    if (courseSel) courseSel.addEventListener("change", (e) => { ui.practice.course = e.target.value; renderMain(); });

    const statusSel = document.getElementById("practiceStatusSelect");
    if (statusSel) statusSel.addEventListener("change", (e) => { ui.practice.status = e.target.value; renderMain(); });

    const resetBtn = document.getElementById("resetPracticeFilterBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        ui.practice.category = "all";
        ui.practice.semester = "all";
        ui.practice.course = "all";
        ui.practice.status = "all";
        ui.practice.query = "";
        showToast("Đã đặt lại toàn bộ bộ lọc");
        renderMain();
      });
    }

    const collapseAll = document.getElementById("collapseAllSolBtn");
    if (collapseAll) {
      collapseAll.addEventListener("click", () => {
        ui.practice.openAnswers = {};
        ui.practice.openSolutions = {};
        renderMain();
      });
    }

    const expandAll = document.getElementById("expandAllSolBtn");
    if (expandAll) {
      expandAll.addEventListener("click", () => {
        getFilteredQuestions().forEach((q) => {
          ui.practice.openAnswers[q.id] = true;
          ui.practice.openSolutions[q.id] = true;
        });
        renderMain();
      });
    }

    // Question card actions
    main.querySelectorAll("[data-toggle-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleAns;
        ui.practice.openAnswers[id] = !ui.practice.openAnswers[id];
        renderMain();
      });
    });

    main.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleSol;
        ui.practice.openSolutions[id] = !ui.practice.openSolutions[id];
        renderMain();
      });
    });

    main.querySelectorAll("[data-toggle-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleNote;
        ui.practice.openNotes[id] = !ui.practice.openNotes[id];
        renderMain();
      });
    });

    main.querySelectorAll("[data-set-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = btn.dataset.status;
        setStatus(btn.dataset.setStatus, st);
        const labels = { todo: "Chưa làm", review: "Cần ôn lại", mastered: "Đã nắm vững" };
        showToast(`Đã đánh dấu: ${labels[st]}`);
        renderMain();
      });
    });

    main.querySelectorAll("[data-q-note]").forEach((ta) => {
      ta.addEventListener("input", (e) => {
        persisted.notes[ta.dataset.qNote] = e.target.value;
        saveState();
      });
    });

    // Image zoom lightbox (<dialog>)
    main.querySelectorAll("[data-zoom-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dlg = document.getElementById("imageModal");
        document.getElementById("imageModalImg").src = btn.dataset.zoomSrc;
        document.getElementById("imageModalImg").alt = btn.dataset.zoomAlt || "Hình ảnh đề bài";
        document.getElementById("imageModalCaption").textContent = btn.dataset.zoomAlt || "Hình ảnh đề bài";
        if (typeof dlg.showModal === "function") dlg.showModal();
      });
    });

    // Exam simulator
    const examPicker = document.getElementById("examPickerSelect");
    if (examPicker) {
      examPicker.addEventListener("change", (e) => {
        loadOriginalExam(e.target.value);
        renderMain();
      });
    }

    const r2020 = document.getElementById("randomMI2020Btn");
    if (r2020) r2020.addEventListener("click", () => { buildRandomExam("MI2020"); renderMain(); });

    const r2021 = document.getElementById("randomMI2021Btn");
    if (r2021) r2021.addEventListener("click", () => { buildRandomExam("MI2021"); renderMain(); });

    const tToggle = document.getElementById("examTimerToggleBtn");
    if (tToggle) {
      tToggle.addEventListener("click", () => {
        if (ui.exam.running) stopExamTimer();
        else startExamTimer();
        renderMain();
      });
    }

    const tReset = document.getElementById("examTimerResetBtn");
    if (tReset) {
      tReset.addEventListener("click", () => {
        if (ui.exam.secondsLeft < 90 * 60) {
          openConfirmDialog({
            title: "Đặt lại đồng hồ 90 phút?",
            desc: "Thời gian làm bài hiện tại sẽ được đặt lại về 90:00 (nháp của bạn vẫn được giữ nguyên).",
            okLabel: "Đặt lại 90:00",
            onConfirm: () => {
              stopExamTimer();
              ui.exam.secondsLeft = 90 * 60;
              renderMain();
            },
          });
        } else {
          stopExamTimer();
          ui.exam.secondsLeft = 90 * 60;
          renderMain();
        }
      });
    }

    const submitBtn = document.getElementById("submitExamBtn");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        stopExamTimer();
        ui.exam.submitted = true;
        showToast("Đã nộp bài — mở đáp số & lời giải chi tiết để tự chấm");
        renderMain();
      });
    }

    const retakeBtn = document.getElementById("retakeExamBtn");
    if (retakeBtn) {
      retakeBtn.addEventListener("click", () => {
        stopExamTimer();
        ui.exam.submitted = false;
        ui.exam.secondsLeft = 90 * 60;
        ui.exam.scores = {};
        renderMain();
      });
    }

    const saveAttemptBtn = document.getElementById("saveExamAttemptBtn");
    if (saveAttemptBtn) {
      saveAttemptBtn.addEventListener("click", () => {
        const score = calcCurrentExamScore();
        const usedSec = Math.max(60, 90 * 60 - ui.exam.secondsLeft);
        persisted.examHistory.unshift({
          title: ui.exam.title,
          score,
          durationSec: usedSec,
          date: new Date().toLocaleDateString("vi-VN"),
        });
        saveState();
        saveAttemptBtn.innerHTML = `${icon("check", 15)} Đã lưu điểm`;
        saveAttemptBtn.disabled = true;
        showToast(`Đã lưu kết quả ${score.toFixed(1)}/10 vào lịch sử thi thử`);
      });
    }

    const printBtn = document.getElementById("printExamBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    main.querySelectorAll("[data-exam-draft]").forEach((ta) => {
      ta.addEventListener("input", (e) => {
        ui.exam.drafts[ta.dataset.examDraft] = e.target.value;
      });
    });

    main.querySelectorAll("[data-exam-score]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        ui.exam.scores[inp.dataset.examScore] = e.target.value;
        const lbl = document.getElementById("examTotalScoreLabel");
        if (lbl) lbl.textContent = calcCurrentExamScore().toFixed(2);
      });
    });

    // Formulas & calculators
    main.querySelectorAll("[data-ftab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.formulas.tab = btn.dataset.ftab;
        renderMain();
      });
    });

    main.querySelectorAll("[data-fcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.formulas.categoryFilter = btn.dataset.fcat;
        renderMain();
      });
    });

    const PRESETS = {
      pin2025: { data: "[6-8): 8, [8-10): 32, [10-12): 37, [12-14]: 23", conf: "0.95", e: "0.25", mu0: "10", alpha: "0.05" },
      sp2025: { data: "12: 11, 14: 12, 16: 16, 18: 20, 20: 14, 22: 18, 24: 9", conf: "0.95", e: "0.5", mu0: "20", alpha: "0.01" },
      trung2024: { data: "60: 4, 65: 16, 70: 25, 75: 30, 80: 15, 85: 10", conf: "0.95", e: "1.0", mu0: "75", alpha: "0.01" },
    };

    main.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        document.getElementById("calcSampleInput").value = p.data;
        document.getElementById("calcConfSelect").value = p.conf;
        document.getElementById("calcTargetE").value = p.e;
        document.getElementById("calcMu0").value = p.mu0;
        document.getElementById("calcAlphaSelect").value = p.alpha;
        computeMeanCalc();
      });
    });

    const runMean = document.getElementById("runMeanCalcBtn");
    if (runMean) runMean.addEventListener("click", computeMeanCalc);

    const sampleInput = document.getElementById("calcSampleInput");
    if (sampleInput) {
      sampleInput.addEventListener("input", () => {
        if (sampleInput.getAttribute("aria-invalid") === "true") computeMeanCalc();
      });
    }

    const runProp = document.getElementById("runPropCalcBtn");
    if (runProp) runProp.addEventListener("click", computePropCalc);

    // Flashcards
    main.querySelectorAll("[data-fccat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.flashcards.category = btn.dataset.fccat;
        ui.flashcards.index = 0;
        ui.flashcards.flipped = false;
        renderMain();
      });
    });

    const fcToggle = document.getElementById("fcUnmasteredToggle");
    if (fcToggle) {
      fcToggle.addEventListener("change", (e) => {
        ui.flashcards.unmasteredOnly = e.target.checked;
        ui.flashcards.index = 0;
        ui.flashcards.flipped = false;
        renderMain();
      });
    }

    const fcBox = document.getElementById("flashcardBox");
    if (fcBox) {
      fcBox.addEventListener("click", () => {
        ui.flashcards.flipped = !ui.flashcards.flipped;
        fcBox.classList.toggle("is-flipped", ui.flashcards.flipped);
        fcBox.setAttribute("aria-pressed", String(ui.flashcards.flipped));
      });
    }

    const fcPrev = document.getElementById("fcPrevBtn");
    if (fcPrev) {
      fcPrev.addEventListener("click", () => {
        const list = getActiveFlashcards();
        ui.flashcards.index = (ui.flashcards.index - 1 + list.length) % list.length;
        ui.flashcards.flipped = false;
        renderMain();
      });
    }

    const fcNext = document.getElementById("fcNextBtn");
    if (fcNext) {
      fcNext.addEventListener("click", () => {
        const list = getActiveFlashcards();
        ui.flashcards.index = (ui.flashcards.index + 1) % list.length;
        ui.flashcards.flipped = false;
        renderMain();
      });
    }

    const fcDone = document.getElementById("fcMarkDoneBtn");
    if (fcDone) {
      fcDone.addEventListener("click", () => markFlashcard(true));
    }

    const fcRev = document.getElementById("fcMarkReviewBtn");
    if (fcRev) {
      fcRev.addEventListener("click", () => markFlashcard(false));
    }

    const fcShuffle = document.getElementById("fcShuffleBtn");
    if (fcShuffle) {
      fcShuffle.addEventListener("click", () => {
        const arr = [...ui.flashcards.order];
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        ui.flashcards.order = arr;
        ui.flashcards.index = 0;
        ui.flashcards.flipped = false;
        showToast("Đã trộn ngẫu nhiên bộ thẻ");
        renderMain();
      });
    }

    const fcReset = document.getElementById("fcResetBtn");
    if (fcReset) {
      fcReset.addEventListener("click", () => {
        persisted.fcMastered = {};
        saveState();
        ui.flashcards.unmasteredOnly = false;
        ui.flashcards.index = 0;
        ui.flashcards.flipped = false;
        showToast("Đã đặt lại tiến độ Flashcards");
        renderMain();
      });
    }

    const fcShowAll = document.getElementById("fcShowAllBtn");
    if (fcShowAll) {
      fcShowAll.addEventListener("click", () => {
        ui.flashcards.unmasteredOnly = false;
        ui.flashcards.category = "all";
        ui.flashcards.index = 0;
        renderMain();
      });
    }
  }

  function markFlashcard(isMastered) {
    const list = getActiveFlashcards();
    const cur = list[ui.flashcards.index];
    if (!cur) return;
    persisted.fcMastered[cur.id] = isMastered;
    saveState();
    if (!isMastered || !ui.flashcards.unmasteredOnly) {
      ui.flashcards.index = (ui.flashcards.index + 1) % list.length;
    }
    ui.flashcards.flipped = false;
    showToast(isMastered ? "Đã đánh dấu thuộc thẻ này" : "Giữ lại thẻ để ôn thêm");
    renderMain();
  }

  // ---------- Shell Controls, Native <dialog> Backdrop Dismiss & Deep Linking ----------
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
    document.getElementById("openSidebarBtn").setAttribute("aria-expanded", "false");
  }

  document.getElementById("openSidebarBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarBackdrop").classList.add("open");
    document.getElementById("openSidebarBtn").setAttribute("aria-expanded", "true");
  });
  document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  document.getElementById("brandHomeLink").addEventListener("click", (e) => {
    e.preventDefault();
    setView("dashboard");
  });

  document.querySelectorAll(".nav-item, .bottom-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view, { focusMain: false }));
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    applyTheme(persisted.theme === "dark" ? "light" : "dark");
  });

  function wireDialog(dlgId, closeBtnId) {
    const dlg = document.getElementById(dlgId);
    const closeBtn = document.getElementById(closeBtnId);
    if (!dlg) return;
    if (closeBtn) closeBtn.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  }

  wireDialog("tablesModal", "closeTablesModal");
  wireDialog("imageModal", "closeImageModal");
  wireDialog("confirmModal", "closeConfirmModal");

  document.getElementById("confirmCancelBtn").addEventListener("click", () => {
    document.getElementById("confirmModal").close();
    confirmCallback = null;
  });

  document.getElementById("confirmOkBtn").addEventListener("click", () => {
    const cb = confirmCallback;
    confirmCallback = null;
    document.getElementById("confirmModal").close();
    if (typeof cb === "function") cb();
  });

  function openTablesModal() {
    const dlg = document.getElementById("tablesModal");
    document.getElementById("tablesModalBody").innerHTML = renderCriticalTablesHtml();
    if (typeof dlg.showModal === "function") dlg.showModal();
  }

  document.getElementById("openTablesBtn").addEventListener("click", openTablesModal);
  document.getElementById("quickFormulaBtn").addEventListener("click", openTablesModal);
  document.getElementById("quickExamBtn").addEventListener("click", () => setView("exam"));

  window.addEventListener("hashchange", () => {
    const next = window.location.hash.replace("#", "");
    if (VALID_VIEWS.includes(next) && next !== ui.view) {
      setView(next, { pushHash: false });
    }
  });

  // Keyboard shortcuts for flashcards
  document.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]")) return;
    if (ui.view !== "flashcards") return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    const list = getActiveFlashcards();
    if (!list.length) return;
    if (e.code === "Space") {
      e.preventDefault();
      const box = document.getElementById("flashcardBox");
      ui.flashcards.flipped = !ui.flashcards.flipped;
      if (box) {
        box.classList.toggle("is-flipped", ui.flashcards.flipped);
        box.setAttribute("aria-pressed", String(ui.flashcards.flipped));
      }
    } else if (e.key === "ArrowRight") {
      ui.flashcards.index = (ui.flashcards.index + 1) % list.length;
      ui.flashcards.flipped = false;
      renderMain();
    } else if (e.key === "ArrowLeft") {
      ui.flashcards.index = (ui.flashcards.index - 1 + list.length) % list.length;
      ui.flashcards.flipped = false;
      renderMain();
    } else if (e.key === "1") {
      markFlashcard(false);
    } else if (e.key === "2") {
      markFlashcard(true);
    }
  });

  // Boot
  hydrateShellIcons();
  applyTheme(persisted.theme);
  updateSidebarProgress();
  setView(ui.view, { pushHash: false });
})();
