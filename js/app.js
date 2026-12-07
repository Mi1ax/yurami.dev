import { getDict, getInitialLocale, READY_LOCALES, setLocale } from "./i18n.js?v=4";

const SECTION_ORDER = ["text", "rodata", "data", "symtab"];

const state = {
  lang: getInitialLocale(),
  activeSec: "text",
};

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateTopUi(d) {
  document.title = d.meta.title;
  document.getElementById("ui-binary").textContent = d.ui.binaryName;
  document.getElementById("ui-arch").textContent = d.ui.arch;
  document.getElementById("ui-footer-left").textContent = d.ui.footerLeft;
  document.getElementById("ui-footer-right").textContent = d.ui.footerRight;
  document.getElementById("btn-print").textContent = d.ui.downloadPdf;

  const banner = document.getElementById("fallback-banner");
  if (!READY_LOCALES.has(state.lang)) {
    banner.textContent = `[i18n:${state.lang.toUpperCase()}] ${d.ui.comingSoonLang}`;
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
}

function renderTopNav(d) {
  const nav = document.getElementById("top-nav");
  nav.innerHTML = SECTION_ORDER.map((key) => {
    const s = d.sections[key];
    const active = state.activeSec === key ? " active" : "";
    return `<a class="nav-link${active}" href="#sec-${key}" data-sec="${key}">${esc(s.name)}</a>`;
  }).join("");
}

function highlightActiveNav() {
  document.querySelectorAll(".nav-link").forEach((el) => {
    el.classList.toggle("active", el.dataset.sec === state.activeSec);
  });
}

function sectionHeader(s) {
  return `
    <div class="sec-header">
      <span class="sec-name">${esc(s.name)}</span>
      <span class="sec-flags">[${esc(s.flags)}]</span>
      <span class="sec-title">// ${esc(s.title)}</span>
    </div>
  `;
}

function renderContent(d) {
  const tagsHtml = d.profile.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("");

  const experienceHtml = (d.experience || [])
    .map(
      (x) => `
      <article class="project-card exp-card">
        <div class="project-top">
          <h3 class="project-name">${esc(x.role)}</h3>
          <span class="project-meta">${esc(x.period)}</span>
        </div>
        <div class="exp-company">${esc(x.company)}</div>
        <p class="project-desc">${esc(x.summary)}</p>
        <div class="project-bottom">
          <div class="tag-row" style="margin-top:0">
            ${x.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");

  const projectsHtml = d.projects
    .map((p) => {
      const linkHtml = p.link
        ? `<a class="project-link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(d.ui.repoLink)}</a>`
        : "";
      return `
      <article class="project-card">
        <div class="project-top">
          <div class="project-head-left">
            <h3 class="project-name">${esc(p.name)}</h3>
            ${linkHtml}
          </div>
          <span class="project-meta">${esc(p.kind)} · ${esc(p.year)}</span>
        </div>
        <p class="project-desc">${esc(p.summary)}</p>
        <div class="project-bottom">
          <div class="tag-row" style="margin-top:0">
            ${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  const skillsHtml = d.skills
    .map(
      (g) => `
      <div class="sub-card">
        <div class="sub-card-title">${esc(g.group)}</div>
        <div class="tag-row" style="margin-top:0">
          ${g.items.map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
        </div>
      </div>
    `
    )
    .join("");

  const eduHtml = d.education
    .map(
      (e) => `
      <div class="edu-block">
        <div class="edu-head">
          <span class="edu-inst">${esc(e.institution)}</span>
          <span class="edu-period">${esc(e.period)}</span>
        </div>
        <div class="edu-deg">${esc(e.degree)} · ${esc(e.location)}</div>
      </div>
    `
    )
    .join("");

  const langsHtml = (d.languages || [])
    .map(
      (l) => `
      <div class="lang-pill">
        <span class="lang-name">${esc(l.name)}</span>
        <span class="lang-level">${esc(l.level)}</span>
      </div>
    `
    )
    .join("");

  const contactsHtml = d.contacts
    .map((c) => {
      const valHtml = c.href
        ? `<a class="sym-val" href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.value)}</a>`
        : `<span class="sym-val">${esc(c.value)}</span>`;
      return `
        <div class="sym-row">
          <span class="sym-name">${esc(c.symbol)}</span>
          <span class="sym-label">${esc(c.label)}</span>
          ${valHtml}
        </div>
      `;
    })
    .join("");

  return `
    <section class="elf-section" id="sec-text" data-sec="text">
      ${sectionHeader(d.sections.text)}
      <h1 class="hero-name">${esc(d.profile.name)}<span class="hero-handle">@${esc(d.profile.handle)}</span></h1>
      <div class="hero-role">${esc(d.profile.role)} · ${esc(d.profile.location)}</div>
      <p class="hero-summary">${esc(d.profile.summary)}</p>
      <div class="tag-row">${tagsHtml}</div>
    </section>

    <section class="elf-section" id="sec-rodata" data-sec="rodata">
      ${sectionHeader(d.sections.rodata)}
      ${experienceHtml ? `<div class="sub-heading">${esc(d.ui.experienceTitle)}</div><div class="project-list" style="margin-bottom:20px">${experienceHtml}</div>` : ""}
      <div class="sub-heading">${esc(d.ui.projectsTitle)}</div>
      <div class="project-list">${projectsHtml}</div>
    </section>

    <section class="elf-section" id="sec-data" data-sec="data">
      ${sectionHeader(d.sections.data)}
      <div class="two-col">${skillsHtml}</div>
      <div class="sub-heading" style="margin-top:18px">${esc(d.ui.educationTitle)}</div>
      <div class="edu-list">${eduHtml}</div>
      <div class="sub-heading" style="margin-top:18px">${esc(d.ui.languagesTitle)}</div>
      <div class="lang-row">${langsHtml}</div>
    </section>

    <section class="elf-section" id="sec-symtab" data-sec="symtab">
      ${sectionHeader(d.sections.symtab)}
      <div class="sym-list">${contactsHtml}</div>
    </section>
  `;
}

function render() {
  const d = getDict(state.lang);
  setLocale(state.lang);
  updateTopUi(d);
  renderTopNav(d);
  document.getElementById("main-content").innerHTML = renderContent(d);
  highlightActiveNav();
  bindScrollSpy();
}

let scrollHandler = null;
function bindScrollSpy() {
  if (scrollHandler) window.removeEventListener("scroll", scrollHandler);
  scrollHandler = () => {
    const sections = Array.from(document.querySelectorAll(".elf-section"));
    let current = "text";
    for (const el of sections) {
      if (el.getBoundingClientRect().top <= 130) {
        current = el.dataset.sec;
      }
    }
    if (state.activeSec !== current) {
      state.activeSec = current;
      highlightActiveNav();
    }
  };
  window.addEventListener("scroll", scrollHandler, { passive: true });
}

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    render();
  });
});

document.getElementById("btn-print").addEventListener("click", () => {
  window.print();
});

window.addEventListener("keydown", (e) => {
  if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
  if (e.key === "j") window.scrollBy({ top: 140, behavior: "smooth" });
  else if (e.key === "k") window.scrollBy({ top: -140, behavior: "smooth" });
});

render();
