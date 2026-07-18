/* App shell / router that wraps the (unchanged) assessment engine with
   Supabase auth, cloud saving, history tracking, profile and theme.
   The engine owns #app; this module owns #topnav, #view and #assessment-actions
   and decides which is visible. */
import { inject } from "@vercel/analytics";
import {
  getSession, onAuthChange, signUp, signIn, signOut,
  getProfile, upsertProfile, saveAssessment, listAssessments, deleteAssessment
} from "./supabase-client.js";

inject();

const A = () => window.Assessment;

const PENDING_KEY = "adhd_pending_save";  // set while an anonymous result waits to be saved after sign-up

let session = null;
let profile = null;
let currentView = "landing";         // landing | auth | assessment | history | profile | settings
let authMode = "signin";             // signin | signup
let savedThisRun = false;            // has the current completed run been saved?
let sawInitialAuth = false;          // has the initial Supabase auth event fired? (guards resume-on-load)
let consentGiven = false;            // consent acknowledged this session
let chart = null;

const el = {
  topnav: () => document.getElementById("topnav"),
  view: () => document.getElementById("view"),
  app: () => document.getElementById("app"),
  actions: () => document.getElementById("assessment-actions")
};

/* ============================ boot ============================ */
init();

async function init() {
  session = await getSession();
  if (session) await loadProfile();
  onAuthChange(async (s) => {
    const wasSignedIn = !!session;
    session = s;
    if (session && !wasSignedIn) {
      await loadProfile();
      // Just signed in with an anonymous result waiting? Save it and stay on the result.
      if (localStorage.getItem(PENDING_KEY)) {
        currentView = "assessment";
        renderShell();
        await doPendingSave();
        return;
      }
      // Only redirect on a genuine sign-in, not the initial-session event fired on
      // load (which would clobber a resumed draft that init() already routed to).
      if (sawInitialAuth) currentView = "history";
    }
    if (!session) {
      profile = null; consentGiven = false; applyTheme(null);
      // Genuine sign-out → landing. Initial load with a draft underway → resume it.
      if (sawInitialAuth) currentView = "landing";
      else if (hasDraftInProgress()) currentView = "assessment";
    }
    sawInitialAuth = true;
    renderShell();
  });
  window.onEngineRender = handleEngineRender;
  window.I18N.onChange(() => renderShell());
  currentView = session ? "history" : "landing";
  // Resume an in-progress draft: if the user reloaded or briefly left the page
  // mid-assessment, drop them back on the exact step they were on (the engine
  // autosaves every answer to localStorage) instead of the landing page.
  if (hasDraftInProgress()) currentView = "assessment";
  renderShell();
}

/* True when a saved draft exists past the gate (an assessment is underway). */
function hasDraftInProgress() {
  try {
    const s = A().getState();
    return !!s && typeof s.stepIndex === "number" && s.stepIndex > 0;
  } catch (e) { return false; }
}

async function loadProfile() {
  try {
    profile = await getProfile();
    applyTheme(profile?.theme);
  } catch (e) { console.warn("profile load failed", e); }
}

/* ============================ theme ============================ */
const THEME_VARS = ["--primary", "--primary-dark", "--primary-light", "--accent", "--bg"];
function applyTheme(theme) {
  const root = document.documentElement;
  THEME_VARS.forEach((v) => root.style.removeProperty(v));
  if (theme && typeof theme === "object") {
    THEME_VARS.forEach((v) => { if (theme[v]) root.style.setProperty(v, theme[v]); });
  }
}

/* ============================ shell ============================ */
function renderShell() {
  if (!session) {
    renderAnonTopnav();
    if (currentView === "auth") {
      el.app().style.display = "none";
      el.actions().innerHTML = "";
      renderAuth();
    } else if (currentView === "assessment") {
      el.view().innerHTML = "";
      el.app().style.display = "";
      A().render();                   // anonymous run; handleEngineRender shows the sign-up CTA
    } else {
      el.app().style.display = "none";
      el.actions().innerHTML = "";
      renderLanding();
    }
    return;
  }
  renderTopnav();
  if (currentView === "assessment") {
    el.view().innerHTML = "";
    el.app().style.display = "";
    A().render();                     // engine draws into #app; handleEngineRender fills #actions
  } else {
    el.app().style.display = "none";
    el.actions().innerHTML = "";
    if (currentView === "history") renderHistory();
    else if (currentView === "profile") renderProfile();
  }
}

function renderTopnav() {
  const email = session.user.email || "";
  const T = window.T;
  const lang = window.I18N.lang;
  const tab = (id, label) =>
    `<button class="nav-tab ${currentView === id ? "active" : ""}" data-view="${id}" type="button">${label}</button>`;
  el.topnav().innerHTML = `
    <div class="appnav">
      <div class="appnav-brand">${brandHtml()}</div>
      <nav class="appnav-tabs">
        ${tab("assessment", T("Assessment"))}
        ${tab("history", T("History"))}
        ${tab("profile", T("Profile"))}
      </nav>
      <div class="appnav-user">
        <div class="lang-toggle" role="group" aria-label="${T("Language")}">
          <button class="lang-opt ${lang === "id" ? "active" : ""}" data-lang="id" type="button">ID</button>
          <button class="lang-opt ${lang === "en" ? "active" : ""}" data-lang="en" type="button">EN</button>
        </div>
        <button class="icon-btn" id="btnDark" type="button" aria-label="${T("Toggle dark mode")}">${isDark() ? "☀" : "🌙"}</button>
        <span class="appnav-email">${escapeHtml(email)}</span>
        <button class="btn ghost btn-sm" id="btnSignOut" type="button">${T("Sign out")}</button>
      </div>
    </div>`;
  el.topnav().querySelectorAll(".nav-tab").forEach((b) =>
    b.addEventListener("click", () => switchView(b.dataset.view)));
  el.topnav().querySelectorAll(".lang-opt").forEach((b) =>
    b.addEventListener("click", () => window.I18N.setLang(b.dataset.lang)));
  document.getElementById("btnDark").addEventListener("click", toggleDark);
  document.getElementById("btnSignOut").addEventListener("click", async () => {
    await signOut();
  });
}

/* Brand logo (leaf mark + wordmark). Rename the wordmark text below to taste. */
function brandHtml() {
  return `<span class="brand-logo">
    <svg class="brand-mark" viewBox="0 0 28 28" width="26" height="26" aria-hidden="true" focusable="false">
      <path d="M5 23 C5 12, 13 5, 23 5 C23 15, 16 23, 5 23 Z" fill="var(--lime)" stroke="var(--primary)" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M8.5 19.5 C11.5 15, 15.5 11, 20 8.5" stroke="var(--primary)" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    </svg>
    <span class="brand-word">Neuro<span class="brand-word-accent">Check</span></span>
  </span>`;
}

function isDark() { return document.documentElement.classList.contains("dark"); }
function toggleDark() {
  const on = !isDark();
  document.documentElement.classList.toggle("dark", on);
  try { localStorage.setItem("adhd_dark", on ? "1" : "0"); } catch (e) {}
  renderShell();
}

function switchView(view) {
  if (view === currentView && view === "assessment") return;
  currentView = view;
  if (view === "assessment") { savedThisRun = false; }
  renderShell();
}

/* -------- logged-out (anonymous) chrome + landing -------- */
function renderAnonTopnav() {
  const T = window.T;
  const lang = window.I18N.lang;
  const inAssessment = currentView === "assessment";
  el.topnav().innerHTML = `
    <div class="appnav">
      ${inAssessment
        ? `<span class="appnav-brand appnav-brand-static" aria-hidden="true">${brandHtml()}</span>`
        : `<button class="appnav-brand appnav-brand-btn" id="brandHome" type="button">${brandHtml()}</button>`}
      <div class="appnav-tabs"></div>
      <div class="appnav-user">
        <div class="lang-toggle" role="group" aria-label="${T("Language")}">
          <button class="lang-opt ${lang === "id" ? "active" : ""}" data-lang="id" type="button">ID</button>
          <button class="lang-opt ${lang === "en" ? "active" : ""}" data-lang="en" type="button">EN</button>
        </div>
        <button class="icon-btn" id="btnDark" type="button" aria-label="${T("Toggle dark mode")}">${isDark() ? "☀" : "🌙"}</button>
        <button class="btn ghost btn-sm" id="btnGoAuth" type="button">${T("Sign in")}</button>
        ${currentView !== "assessment" ? `<button class="btn btn-sm" id="btnNavStart" type="button">${T("Start the test")}</button>` : ""}
      </div>
    </div>`;
  el.topnav().querySelectorAll(".lang-opt").forEach((b) =>
    b.addEventListener("click", () => window.I18N.setLang(b.dataset.lang)));
  document.getElementById("btnDark").addEventListener("click", toggleDark);
  const brand = document.getElementById("brandHome");
  if (brand) brand.addEventListener("click", () => { currentView = "landing"; renderShell(); });
  const ga = document.getElementById("btnGoAuth");
  if (ga) ga.addEventListener("click", () => { authMode = "signin"; currentView = "auth"; renderShell(); });
  const ns = document.getElementById("btnNavStart");
  if (ns) ns.addEventListener("click", startAnonAssessment);
}

function renderLanding() {
  const T = window.T;
  const rawTitle = T("Understand your attention with NeuroCheck");
  const tw = rawTitle.trim().split(" ");
  const heroTitle = tw.length > 1
    ? escapeHtml(tw.slice(0, -1).join(" ")) + ' <span class="hl">' + escapeHtml(tw.slice(-1)[0]) + "</span>"
    : escapeHtml(rawTitle);
  el.view().innerHTML = `
    <div class="landing">
      <section class="hero">
        <div class="hero-left">
          <h1>${heroTitle}</h1>
          <p class="hero-lead">${T("A structured ADHD screening for adults and children — patterns of attention, hyperactivity, and impulsivity. See your result in about 10 minutes; create an account only if you want to save and track it.")}</p>
          <div class="hero-actions">
            <button class="btn" id="btnStartAssess" type="button">${T("Start Assessment")}</button>
            <div class="hero-trust">
              <span class="hero-trust-num">~10<small>${T("min")}</small></span>
              <span>${T("instant, private result")}</span>
            </div>
          </div>
          <p class="hero-note">${T("NeuroCheck is a screening tool and does not provide a medical diagnosis.")}</p>
        </div>
        <div class="hero-right">
          <div class="hero-panel">
            <div class="preview-card" aria-hidden="true">
              <div class="preview-head">${T("Your Screening Result")}</div>
              <div class="preview-ring">
                <svg viewBox="0 0 120 120" width="130" height="130">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" stroke-width="12"/>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="var(--primary)" stroke-width="12" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="86" transform="rotate(-90 60 60)"/>
                </svg>
                <div class="preview-ring-label"><strong>${T("Moderate")}</strong><span>${T("screening")}</span></div>
              </div>
              <div class="preview-bars">
                <div class="pv-bar"><span>${T("Attention Score")}</span><i style="width:82%"></i></div>
                <div class="pv-bar"><span>${T("Hyperactivity & Impulsivity")}</span><i style="width:56%"></i></div>
              </div>
            </div>
          </div>
          <div class="float-card float-a">
            <strong>~10<small>${T("min")}</small></strong>
            <span>${T("Structured screening")}</span>
          </div>
          <div class="float-card float-b">
            <small>${T("Sample question")}</small>
            <p>${T("How often do you have difficulty staying focused during tasks that require sustained attention?")}</p>
            <div class="pv-dots"><i></i><i></i><i class="on"></i><i></i><i></i></div>
          </div>
        </div>
      </section>

      <section class="how">
        <h2>${T("How It Works")}</h2>
        <div class="how-grid">
          <div class="how-step"><span class="how-num">1</span><p>${T("Answer a short set of evidence-based questions (about 5–10 minutes).")}</p></div>
          <div class="how-step"><span class="how-num">2</span><p>${T("Get an instant summary of your attention, hyperactivity, and impulsivity scores.")}</p></div>
          <div class="how-step"><span class="how-num">3</span><p>${T("Optionally create a free account to save your result and compare future assessments.")}</p></div>
        </div>
      </section>

      <section class="band-2col">
        <div class="band-info">
          <h2>${T("Your Privacy Matters")}</h2>
          <p>${T("Your responses remain on your device unless you choose to save them to your account. If you save your assessment, your data is securely stored and can be viewed or deleted at any time.")}</p>
        </div>
        <div class="band-support">
          <h3>${T("Need Immediate Help?")}</h3>
          <p>${T("If you are in a mental health crisis or thinking about harming yourself or others, contact your local emergency services or a crisis hotline right away. NeuroCheck cannot help in an emergency.")}</p>
        </div>
      </section>

      <section class="footer-band">
        <h2>${T("Curious About Your Attention?")}</h2>
        <button class="btn" id="btnStartAssess2" type="button">${T("Start Assessment")}</button>
        <p class="footer-note">${T("Results are available immediately. No account is required unless you want to save your progress.")}</p>
      </section>
    </div>`;
  ["btnStartAssess", "btnStartAssess2"].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener("click", startAnonAssessment);
  });
}

function startAnonAssessment() {
  savedThisRun = false;
  A().resetDraft();          // fresh run
  currentView = "assessment";
  renderShell();
}

/* ============================ auth ============================ */
function renderAuth() {
  const T = window.T;
  const isSignup = authMode === "signup";
  el.view().innerHTML = `
    <div class="card auth-card">
      <h1>ADHD Assessment</h1>
      <p class="subtle">${T("Structured screening aid.")} ${isSignup ? T("Create an account to save and track your results.") : T("Sign in to continue.")}</p>
      <div class="note-box">${T("This tool is <strong>not a diagnosis</strong>. Results are screening indications only and should be discussed with a qualified health professional.")}</div>
      <form id="authForm">
        <div class="field">
          <label class="field-label" for="authEmail">${T("Email")}</label>
          <input type="email" id="authEmail" required autocomplete="email" placeholder="nama@email.com">
        </div>
        <div class="field">
          <label class="field-label" for="authPass">${T("Password")}</label>
          <input type="password" id="authPass" required minlength="6" autocomplete="${isSignup ? "new-password" : "current-password"}" placeholder="${T("min. 6 characters")}">
        </div>
        <div id="authError"></div>
        <div id="authInfo"></div>
        <button class="btn" type="submit" id="authSubmit">${isSignup ? T("Sign up") : T("Sign in")}</button>
      </form>
      <p class="subtle" style="margin-top:16px;">
        ${isSignup ? T("Already have an account?") : T("Don't have an account?")}
        <button class="linklike" id="authToggle" type="button">${isSignup ? T("Sign in") : T("Sign up")}</button>
      </p>
    </div>`;

  document.getElementById("authToggle").addEventListener("click", () => {
    authMode = isSignup ? "signin" : "signup";
    renderAuth();
  });
  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPass").value;
    const errBox = document.getElementById("authError");
    const infoBox = document.getElementById("authInfo");
    const submit = document.getElementById("authSubmit");
    errBox.innerHTML = ""; infoBox.innerHTML = "";
    submit.disabled = true; submit.textContent = T("Processing...");
    try {
      if (isSignup) {
        const { data, error } = await signUp(email, password);
        if (error) throw error;
        if (!data.session) {
          infoBox.innerHTML = `<div class="ok-box">${T("Account created. Check your email for the confirmation link, then sign in.")}</div>`;
          authMode = "signin";
        }
      } else {
        const { error } = await signIn(email, password);
        if (error) throw error;
      }
    } catch (err) {
      errBox.innerHTML = `<div class="error-box">${escapeHtml(err.message || T("Something went wrong"))}</div>`;
    } finally {
      submit.disabled = false;
      submit.textContent = isSignup ? T("Sign up") : T("Sign in");
    }
  });
}

/* ==================== assessment save flow ==================== */
function handleEngineRender(step) {
  if (currentView !== "assessment") { el.actions().innerHTML = ""; return; }
  const isResult = step && (step.id === "brief" || step.id === "guidance");
  if (!isResult) { el.actions().innerHTML = ""; return; }
  const T = window.T;

  // Anonymous run: invite the visitor to create an account to save & track.
  if (!session) {
    el.actions().innerHTML = `<div class="save-bar save-bar-cta">
      <div>
        <strong>${T("Save & track progress")}</strong>
        <div class="subtle">${T("Create a free account to save this result and track changes over time.")}</div>
      </div>
      <button class="btn" id="btnAnonSave" type="button">${T("Create account & save")}</button>
    </div>`;
    document.getElementById("btnAnonSave").addEventListener("click", onAnonSaveIntent);
    return;
  }

  el.actions().innerHTML = savedThisRun
    ? `<div class="save-bar"><span class="ok-pill">${T("✓ Saved to your history")}</span>
         <button class="btn btn-sm" id="btnGoDash" type="button">${T("Go to Dashboard")}</button>
         <button class="btn secondary btn-sm" id="btnNewFromResult" type="button">${T("New Assessment")}</button></div>`
    : `<div class="save-bar">
         <button class="btn" id="btnSaveAssessment" type="button">${T("Save to my history")}</button>
         <span id="saveStatus" class="subtle"></span></div>`;
  const saveBtn = document.getElementById("btnSaveAssessment");
  if (saveBtn) saveBtn.addEventListener("click", onSaveAssessment);
  const newBtn = document.getElementById("btnNewFromResult");
  if (newBtn) newBtn.addEventListener("click", startNewAssessment);
  const dashBtn = document.getElementById("btnGoDash");
  if (dashBtn) dashBtn.addEventListener("click", () => switchView("history"));
}

/* Anonymous visitor wants to save: get consent, stash a pending flag, then send
   them to sign-up. The completed answers already live in the engine's localStorage
   draft, so once a session exists we auto-save (see init/onAuthChange → doPendingSave). */
async function onAnonSaveIntent() {
  const agreed = consentGiven || await showConsentModal();
  if (!agreed) return;
  consentGiven = true;
  localStorage.setItem(PENDING_KEY, "1");
  authMode = "signup";
  currentView = "auth";
  renderShell();
}

async function doPendingSave() {
  try {
    const results = A().computeResults();
    const state = A().getState();
    await saveAssessment(state, results);
  } catch (e) {
    console.warn("pending save failed", e);
  }
  localStorage.removeItem(PENDING_KEY);
  savedThisRun = true;
  A().render();   // repaint results with the "saved" bar (+ Go to Dashboard)
}

async function onSaveAssessment() {
  if (!consentGiven) {
    const agreed = await showConsentModal();
    if (!agreed) return;
    consentGiven = true;
  }
  const status = document.getElementById("saveStatus");
  const btn = document.getElementById("btnSaveAssessment");
  btn.disabled = true; if (status) status.textContent = window.T("Saving...");
  try {
    const results = A().computeResults();
    const state = A().getState();
    await saveAssessment(state, results);
    savedThisRun = true;
    handleEngineRender({ id: "guidance" });   // repaint save bar as "saved"
  } catch (err) {
    btn.disabled = false;
    if (status) status.textContent = window.T("Failed to save: ") + (err.message || err);
  }
}

function startNewAssessment() {
  savedThisRun = false;
  A().clearState();               // wipes draft and re-renders the gate
}

function showConsentModal() {
  return new Promise((resolve) => {
    const T = window.T;
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `<div class="modal">
      <h2>${T("Data storage consent")}</h2>
      <p>${T("You are about to save your answers and screening result to your account on the server (Supabase). This data is private and only accessible by your account.")}</p>
      <ul class="flag-list">
        <li>${T("This result is a <strong>screening indication, not a diagnosis</strong>.")}</li>
        <li>${T("A diagnosis requires a clinical interview by a qualified health professional.")}</li>
        <li>${T("You can delete this data at any time from the History page.")}</li>
      </ul>
      <label class="consent-check"><input type="checkbox" id="consentBox"> ${T("I understand and agree to save this data.")}</label>
      <div class="nav-row" style="margin-top:16px;">
        <button class="btn ghost" id="consentCancel" type="button">${T("Cancel")}</button>
        <div class="spacer"></div>
        <button class="btn" id="consentAgree" type="button" disabled>${T("Agree & save")}</button>
      </div>
    </div>`;
    document.body.appendChild(overlay);
    const box = overlay.querySelector("#consentBox");
    const agree = overlay.querySelector("#consentAgree");
    box.addEventListener("change", () => { agree.disabled = !box.checked; });
    const close = (val) => { overlay.remove(); resolve(val); };
    overlay.querySelector("#consentAgree").addEventListener("click", () => close(true));
    overlay.querySelector("#consentCancel").addEventListener("click", () => close(false));
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(false); });
  });
}

/* ============================ history ============================ */
async function renderHistory() {
  const T = window.T;
  const locale = window.I18N.lang === "id" ? "id-ID" : "en-US";
  el.view().innerHTML = `<div class="card"><h2>${T("Assessment History")}</h2><p class="subtle">${T("Loading...")}</p></div>`;
  let rows;
  try { rows = await listAssessments(); }
  catch (err) { el.view().innerHTML = `<div class="card"><div class="error-box">${T("Failed to load history: ")}${escapeHtml(err.message)}</div></div>`; return; }
  if (currentView !== "history") return;   // navigated away while the query was in flight

  if (!rows.length) {
    el.view().innerHTML = `<div class="card"><h2>${T("Assessment History")}</h2>
      <p class="subtle">${T("No saved assessments yet. Complete an assessment then press \"Save to my history\".")}</p>
      <button class="btn" id="btnGoAssess" type="button">${T("Start assessment")}</button></div>`;
    document.getElementById("btnGoAssess").addEventListener("click", () => switchView("assessment"));
    return;
  }

  const items = rows.slice().reverse().map((r) => {
    const d = new Date(r.created_at).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
    const badge = r.screen_positive ? `<span class="pill pill-warn">${T("Screening positive")}</span>` : `<span class="pill">${T("Screening negative")}</span>`;
    return `<div class="hist-item">
      <div class="hist-main">
        <div class="hist-date">${d}</div>
        <div class="hist-sum">${escapeHtml(r.presentation ? T(r.presentation) : "—")}${r.severity ? " · " + escapeHtml(T(r.severity)) : ""} ${badge}</div>
        <div class="subtle">${T("Inattention")} ${r.ia_count ?? "—"} · ${T("Hyperactivity-Impulsivity")} ${r.hi_count ?? "—"}</div>
      </div>
      <div class="hist-actions">
        <button class="btn secondary btn-sm" data-pdf="${r.id}" type="button">${T("Download PDF")}</button>
        <button class="btn ghost btn-sm" data-del="${r.id}" type="button">${T("Delete")}</button>
      </div>
    </div>`;
  }).join("");

  el.view().innerHTML = `
    <div class="card">
      <h2>${T("Score progression")}</h2>
      <p class="subtle">${T("Number of endorsed inattention & hyperactivity-impulsivity symptoms over time.")}</p>
      <div class="chart-wrap"><canvas id="trendChart"></canvas></div>
    </div>
    <div class="card">
      <h2>${T("Assessment History")}</h2>
      <div class="hist-list">${items}</div>
    </div>`;

  drawTrendChart(rows);

  el.view().querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", () => onDeleteAssessment(b.dataset.del)));
  el.view().querySelectorAll("[data-pdf]").forEach((b) =>
    b.addEventListener("click", () => onDownloadPastPdf(rows.find((r) => r.id === b.dataset.pdf))));
}

function drawTrendChart(rows) {
  const ctx = document.getElementById("trendChart");
  if (!ctx || !window.Chart) return;
  if (chart) { chart.destroy(); chart = null; }
  const labels = rows.map((r) => new Date(r.created_at).toLocaleDateString("id-ID", { day: "2-digit", month: "short" }));
  chart = new window.Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: window.T("Inattention"), data: rows.map((r) => r.ia_count), borderColor: "#2f6f6a", backgroundColor: "rgba(47,111,106,.12)", tension: .25, spanGaps: true },
        { label: window.T("Hyperactivity-Impulsivity"), data: rows.map((r) => r.hi_count), borderColor: "#4f7cac", backgroundColor: "rgba(79,124,172,.12)", tension: .25, spanGaps: true }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
      plugins: { legend: { position: "bottom" } }
    }
  });
}

async function onDeleteAssessment(id) {
  if (!confirm(window.T("Delete this assessment from your history? This cannot be undone."))) return;
  try { await deleteAssessment(id); await renderHistory(); }
  catch (err) { alert(window.T("Failed to delete: ") + (err.message || err)); }
}

/* Re-generate the PDF for a past run without disturbing any in-progress draft:
   snapshot current engine state, load the saved answers, export, then restore. */
function onDownloadPastPdf(row) {
  if (!row) return;
  const snapshot = JSON.parse(JSON.stringify(A().getState()));
  const restored = {
    startedAt: row.created_at,
    respondentId: row.gate?.respondentId || "",
    gate: row.gate || {},
    answers: (row.results && row.results.__state_answers__) || row.answers || {},
    yesno: row.yesno || {},
    text: row.text_answers || {},
    selects: row.selects || {},
    safetyFlag: false,
    stepIndex: 0
  };
  try {
    A().setState(restored);
    A().downloadPdf();
  } catch (err) {
    alert(window.T("Failed to generate PDF: ") + (err.message || err));
  } finally {
    A().setState(snapshot);
  }
}

/* ============================ profile ============================ */
function renderProfile() {
  const T = window.T;
  const p = profile || {};
  el.view().innerHTML = `
    <div class="card">
      <h2>${T("Profile")}</h2>
      <p class="subtle">${T("This data helps personalize results and is only visible to you.")}</p>
      <form id="profileForm">
        <div class="field">
          <label class="field-label" for="pfName">${T("Name")}</label>
          <input type="text" id="pfName" value="${escapeAttr(p.full_name || "")}" placeholder="${T("Name or initials")}">
        </div>
        <div class="field">
          <label class="field-label" for="pfDob">${T("Date of birth")}</label>
          <input type="date" id="pfDob" value="${escapeAttr(p.date_of_birth || "")}">
        </div>
        <div class="field">
          <label class="field-label" for="pfGender">${T("Sex / gender identity")}</label>
          <select id="pfGender">
            ${["", "Male", "Female", "Non-binary", "Other", "Prefer not to say"].map((g) =>
              `<option value="${g}" ${p.gender === g ? "selected" : ""}>${g ? T(g) : T("— choose —")}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="pfNotes">${T("Personal notes")}</label>
          <textarea id="pfNotes" rows="4" placeholder="${T("Notes for yourself or your health professional")}">${escapeHtml(p.notes || "")}</textarea>
        </div>
        <div id="profileStatus" class="subtle"></div>
        <button class="btn" type="submit">${T("Save profile")}</button>
      </form>
    </div>`;
  document.getElementById("profileForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("profileStatus");
    status.textContent = T("Saving...");
    try {
      profile = await upsertProfile({
        full_name: document.getElementById("pfName").value.trim() || null,
        date_of_birth: document.getElementById("pfDob").value || null,
        gender: document.getElementById("pfGender").value || null,
        notes: document.getElementById("pfNotes").value.trim() || null
      });
      status.textContent = T("Saved ✓");
    } catch (err) { status.textContent = T("Failed to save: ") + (err.message || err); }
  });
}


/* ============================ utils ============================ */
function escapeHtml(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function escapeAttr(s) { return escapeHtml(s).replace(/"/g, "&quot;"); }

function hexToRgb(hex) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) } : { r: 47, g: 111, b: 106 };
}
function toHex({ r, g, b }) { return "#" + [r, g, b].map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join(""); }
function shade(hex, amt) { const { r, g, b } = hexToRgb(hex); const f = 1 + amt; return toHex({ r: r * f, g: g * f, b: b * f }); }
function tint(hex, amt) { const { r, g, b } = hexToRgb(hex); return toHex({ r: r + (255 - r) * amt, g: g + (255 - g) * amt, b: b + (255 - b) * amt }); }
