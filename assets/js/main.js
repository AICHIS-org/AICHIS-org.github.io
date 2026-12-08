/* =========================================================================
   AICHIS — SITE LOGIC
   -------------------------------------------------------------------------
   You normally do NOT need to edit this file. It reads the text and data
   from content.js and renders the page, handles language switching, and
   runs the mobile menu.
   ========================================================================= */

(function () {
  "use strict";

  const SUPPORTED = ["es", "en", "sv"];
  const DEFAULT_LANG = "es";

  /* --- pick initial language: saved choice > browser > default --------- */
  function initialLang() {
    const saved = localStorage.getItem("aichis-lang");
    if (saved && SUPPORTED.includes(saved)) return saved;
    const browser = (navigator.language || "").slice(0, 2);
    if (SUPPORTED.includes(browser)) return browser;
    return DEFAULT_LANG;
  }

  /* --- read a dotted path like "hero.title" from an object ------------- */
  function get(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  }

  /* --- make text from content.js safe to place inside HTML --------------
     Everything in content.js is shown as plain text, never as markup, so a
     stray "<" (or a malicious edit) can't inject tags or scripts. */
  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(value) {
    return value == null ? "" : String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
  }

  // Links may only be web or email addresses (or a local path, for photos).
  // Anything else — e.g. "javascript:..." — is replaced by a harmless "#".
  function safeUrl(url) {
    const value = String(url == null ? "" : url).trim();
    const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(value);
    if (hasScheme && !/^(https?:|mailto:)/i.test(value)) return "#";
    return esc(value);
  }

  /* --- render the About cards ------------------------------------------ */
  function renderAbout(lang) {
    const el = document.getElementById("about-cards");
    const cards = CONTENT[lang].about.cards || [];
    el.innerHTML = cards
      .map(
        (c) => `
        <article class="card">
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.text)}</p>
        </article>`
      )
      .join("");
  }

  /* --- one resource card (Resources section + Explora Nobel tabs) ------ */
  function resourceCardHTML(r, lang) {
    const title = typeof r.title === "object" ? r.title[lang] : r.title;
    const desc =
      typeof r.description === "object" ? r.description[lang] : r.description;
    // mailto: links open the mail app, so they shouldn't spawn a blank tab
    const target = /^mailto:/.test(r.link) ? "" : ` target="_blank" rel="noopener"`;
    return `
        <a class="resource-card" href="${safeUrl(r.link)}"${target}>
          <h3>${esc(title)}</h3>
          <p>${esc(desc)}</p>
          <span class="resource-arrow" aria-hidden="true">&rarr;</span>
        </a>`;
  }

  /* --- one entry of an Explora Nobel year's timeline --------------------- */
  function timelineItemHTML(r, lang) {
    const title = typeof r.title === "object" ? r.title[lang] : r.title;
    const desc =
      typeof r.description === "object" ? r.description[lang] : r.description;
    return `
        <li class="timeline-item">
          <a class="timeline-card" href="${safeUrl(r.link)}" target="_blank" rel="noopener">
            ${r.image ? `<img class="timeline-thumb" src="${safeUrl(r.image)}" alt="" loading="lazy" />` : ""}
            <span class="timeline-text">
              <span class="timeline-title">${esc(title)}</span>
              <span class="timeline-desc">${esc(desc)}</span>
            </span>
            <span class="resource-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </li>`;
  }

  /* --- render the Explora Nobel year tabs + the open year's resources -- */
  // Which year's tab is open. Starts on the most recent edition that has
  // resources, and is remembered when the language changes.
  let exploraYear = null;

  function renderExplora(lang) {
    // the status is plain text, except for the words in statusLink, which
    // become a link (e.g. to a guide for the week)
    const { status, statusLink } = CONTENT[lang].explora;
    const statusEl = document.querySelector(".explora-status-text");
    const at = statusLink && statusLink.text ? String(status).indexOf(statusLink.text) : -1;
    if (statusEl && at >= 0) {
      statusEl.innerHTML = esc(status.slice(0, at)) +
        `<a href="${safeUrl(statusLink.link)}" target="_blank" rel="noopener">${esc(statusLink.text)}</a>` +
        esc(status.slice(at + statusLink.text.length));
    }

    const tabs = document.getElementById("explora-editions");
    const panel = document.getElementById("explora-panel");
    if (!tabs || !panel || !EXPLORA_EDITIONS.length) return;

    let current = EXPLORA_EDITIONS.find((e) => e.year === exploraYear);
    if (!current) {
      const withResources = EXPLORA_EDITIONS.filter((e) => (e.resources || []).length);
      current = withResources.length
        ? withResources[withResources.length - 1]
        : EXPLORA_EDITIONS[EXPLORA_EDITIONS.length - 1];
      exploraYear = current.year;
    }

    tabs.setAttribute("aria-label", CONTENT[lang].explora.editionsLabel);
    tabs.innerHTML = EXPLORA_EDITIONS.map((e) => {
      const label = typeof e.label === "object" ? e.label[lang] : e.label;
      const selected = e === current;
      return `
        <button type="button" role="tab" class="edition edition-${esc(e.state)}"
          id="explora-tab-${esc(e.year)}" data-year="${esc(e.year)}"
          aria-controls="explora-panel" aria-selected="${selected}" tabindex="${selected ? 0 : -1}">
          <span class="edition-body">
            <span class="edition-year">${esc(e.year)}</span>
            <span class="edition-label">${esc(label)}</span>
          </span>
        </button>`;
    }).join("");

    // newest first; the date only sets the order, it isn't shown
    const resources = (current.resources || [])
      .slice()
      .sort((x, y) => String(y.date || "").localeCompare(String(x.date || "")));
    panel.setAttribute("aria-labelledby", `explora-tab-${current.year}`);
    panel.innerHTML = resources.length
      ? `<ol class="timeline">${resources.map((r) => timelineItemHTML(r, lang)).join("")}</ol>`
      : `<p class="empty-note">${esc(CONTENT[lang].explora.noResources)}</p>`;
  }

  // Open a year's tab on click, or move between tabs with the arrow keys.
  function initExploraTabs() {
    const tabs = document.getElementById("explora-editions");
    if (!tabs) return;
    const open = (year, focus) => {
      exploraYear = year;
      renderExplora(document.documentElement.lang);
      if (focus) {
        const tab = Array.from(tabs.querySelectorAll("[role=tab]")).find((t) => t.dataset.year === year);
        if (tab) tab.focus();
      }
    };
    tabs.addEventListener("click", (event) => {
      const tab = event.target.closest("[role=tab]");
      // detail is 0 when the "click" came from the keyboard (Enter/Space):
      // only then put focus back on the tab, so mouse users see no outline.
      if (tab) open(tab.dataset.year, event.detail === 0);
    });
    tabs.addEventListener("keydown", (event) => {
      const years = EXPLORA_EDITIONS.map((e) => e.year);
      const at = years.indexOf(exploraYear);
      const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: years.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      open(years[(next + years.length) % years.length], true);
    });
  }

  /* --- small inline icons used on member cards --------------------------- */
  const ICONS = {
    email: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13zm2.2.5 7.8 6.15L19.8 6H4.2zM20 8.1l-7.4 5.84a1 1 0 0 1-1.24 0L4 8.1v10.4c0 .28.22.5.5.5h15a.5.5 0 0 0 .5-.5V8.1z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>`,
    university: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#0d3b8c" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5 12 5l9 4.5-9 4.5z"/><path d="M7 11.6V16c1.4 1.3 3 2 5 2s3.6-.7 5-2v-4.4"/><path d="M21 9.5V14"/></svg>`,
    webpage: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.9 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.9-3.8-9s1.3-6.3 3.8-9z"/></svg>`,
  };

  /* --- shared helpers for PROFILES-based sections ----------------------- */
  function initialsOf(name) {
    return name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  function linkedName(p) {
    return p.link
      ? `<a href="${safeUrl(p.link)}" target="_blank" rel="noopener">${esc(p.name)}</a>`
      : esc(p.name);
  }

  // Board cards show a person's current Members-profile info (position +
  // institution) alongside their board role, when they have one on file.
  function currentMemberInfoOf(name) {
    const p = PROFILES.find((p) => p.name === name && p.member);
    return p ? p.member : null;
  }

  function boardCardHTML({ name, roleText, photo, link, member }, lang, extraClass = "") {
    const avatar = photo
      ? `<img class="board-photo" src="${safeUrl(photo)}" alt="${esc(name)}" />`
      : `<div class="board-avatar" aria-hidden="true">${esc(initialsOf(name))}</div>`;
    const nameHTML = link
      ? `<a href="${safeUrl(link)}" target="_blank" rel="noopener">${esc(name)}</a>`
      : esc(name);
    const field = member && (typeof member.field === "object" ? member.field[lang] : member.field);
    const institution = member && member.institution;
    return `
      <article class="board-card${extraClass ? " " + esc(extraClass) : ""}">
        ${avatar}
        <h4 class="board-name">${nameHTML}</h4>
        <p class="board-role">${esc(roleText)}</p>
        <p class="board-field">${esc(field)}</p>
        <p class="board-inst">${esc(institution)}</p>
      </article>`;
  }

  // A person's info counts as "confirmed" once their member institution is
  // filled in (TBD profiles are seeded with institution: "").
  function hasConfirmedInfo(p) {
    return !!(p.member && p.member.institution);
  }

  // Last name, for sorting. Prefers the profile's explicit `lastName`
  // (needed whenever the first, paternal surname should be used — e.g.
  // "Morales" in "Rodrigo Morales Castro" — rather than the final word).
  // Falls back to the final word of `name`, plus a leading particle (e.g.
  // "San Juan", "de la Cruz") so compound surnames stay together.
  const SURNAME_PARTICLES = new Set([
    "de", "del", "la", "las", "los", "san", "santa", "von", "van", "da", "do", "dos",
  ]);
  function lastNameOf(p) {
    if (p.lastName) return p.lastName;
    const parts = p.name.trim().split(/\s+/);
    let start = parts.length - 1;
    while (start > 0 && SURNAME_PARTICLES.has(parts[start - 1].toLowerCase())) start--;
    return parts.slice(start).join(" ");
  }

  // Board order: President, then Treasurer, then everyone else with
  // confirmed info (alphabetically), then anyone still "to be confirmed".
  function boardSortRank(p) {
    const role = p.board.role;
    if (role === ROLES.president || role === ROLES.presidentM) return 0;
    if (role === ROLES.treasurer || role === ROLES.treasurerF) return 1;
    return hasConfirmedInfo(p) ? 2 : 3;
  }

  function sortedBoard() {
    return PROFILES.filter((p) => p.board)
      .slice()
      .sort((a, b) => boardSortRank(a) - boardSortRank(b) || lastNameOf(a).localeCompare(lastNameOf(b), "es"));
  }

  /* --- render the Board grid --------------------------------------------- */
  function renderBoard(lang) {
    const el = document.getElementById("board-grid");
    if (!el) return;
    const board = sortedBoard();
    if (!board.length) {
      el.innerHTML = `<p class="empty-note">—</p>`;
      return;
    }
    el.innerHTML = board.map((p) => {
      const roleText = typeof p.board.role === "object" ? p.board.role[lang] : p.board.role;
      return boardCardHTML(
        { name: p.name, roleText, photo: p.photo, link: p.link, member: p.member },
        lang
      );
    }).join("");
  }

  /* --- render previous boards (Board section, "Previous boards") -------- */
  function renderBoardHistory(lang) {
    const el = document.getElementById("board-history");
    if (!el) return;
    el.innerHTML = BOARD_HISTORY.map((entry) => {
      const body = entry.members.length
        ? `<div class="board-history-grid">${entry.members.map((m) => {
            const roleText = typeof m.role === "object" ? m.role[lang] : m.role;
            return boardCardHTML(
              { name: m.name, roleText, photo: m.photo, link: "", member: currentMemberInfoOf(m.name) },
              lang,
              "board-history-card"
            );
          }).join("")}</div>`
        : `<p class="empty-note">—</p>`;
      return `
        <div class="board-history-group">
          <h4 class="board-history-year">${esc(entry.year)}</h4>
          ${body}
        </div>`;
    }).join("");
  }

  /* --- render the Members roster ---------------------------------------- */
  function renderMembers(lang) {
    const el = document.getElementById("members-grid");
    if (!el) return;
    const members = PROFILES.filter((p) => p.member)
      .slice()
      .sort((a, b) => (hasConfirmedInfo(b) - hasConfirmedInfo(a)) || lastNameOf(a).localeCompare(lastNameOf(b), "es"));
    if (!members.length) {
      el.innerHTML = `<p class="empty-note">—</p>`;
      return;
    }
    el.innerHTML = members.map((p) => {
      const m = p.member;
      const role = typeof m.role === "object" ? m.role[lang] : m.role;
      const field = typeof m.field === "object" ? m.field[lang] : m.field;
      const avatar = p.photo
        ? `<img class="member-photo" src="${safeUrl(p.photo)}" alt="${esc(p.name)}" />`
        : `<div class="member-avatar" aria-hidden="true">${esc(initialsOf(p.name))}</div>`;

      const contact = (m.email || m.linkedin || m.webpage)
        ? `
          <p class="member-contact">
            ${m.email ? `<a href="mailto:${esc(m.email)}" class="member-contact-icon" aria-label="Email">${ICONS.email}</a>` : ""}
            ${m.linkedin ? `<a href="${safeUrl(m.linkedin)}" target="_blank" rel="noopener" class="member-contact-icon" aria-label="LinkedIn">${ICONS.linkedin}</a>` : ""}
            ${m.webpage ? `<a href="${safeUrl(m.webpage)}" target="_blank" rel="noopener" class="member-contact-icon" aria-label="Website">${ICONS.webpage}</a>` : ""}
          </p>`
        : "";

      return `
        <article class="member-card">
          <div class="member-head">
            ${avatar}
            <div>
              <h3 class="member-name">${linkedName(p)}</h3>
              <p class="member-role">${esc(role)}</p>
            </div>
          </div>
          <p class="member-field">${esc(field)}</p>
          <p class="member-inst">${esc(m.institution)}</p>
          ${contact}
        </article>`;
    }).join("");
  }

  /* --- Chileans in Sweden: map of current and past members -------------- */
  // Same projection that drew assets/img/sweden-map.svg — keep them in sync.
  const SWEDEN_MAP = { width: 128, height: 284, lon0: 10.8, latTop: 69.3, k: 20, cosLat: Math.cos((62 * Math.PI) / 180) };

  function projectCity([lat, lon]) {
    return [(lon - SWEDEN_MAP.lon0) * SWEDEN_MAP.cosLat * SWEDEN_MAP.k, (SWEDEN_MAP.latTop - lat) * SWEDEN_MAP.k];
  }

  // One plant per career stage, drawn in a 24x24 box.
  const STAGES = ["student", "phd", "postdoc", "pi", "researcher", "professional"];
  const PLANTS = {
    student: `<ellipse cx="12" cy="13" rx="5" ry="6.5" fill="#a86b32" transform="rotate(-25 12 13)"/><path d="M10 9.5c1.5 1 2.5 3 2.6 6" stroke="#6e4219" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
    phd: `<path d="M12 20.5V12" stroke="#3f7d3a" stroke-width="1.8" stroke-linecap="round"/><path d="M12 13C12 8.5 8.5 6.5 4.5 7c.2 4 3.3 6.5 7.5 6z" fill="#5aa64b"/><path d="M12 11c0-4 3-6 7-5.6-.3 3.7-3 6-7 5.6z" fill="#7cc35e"/><path d="M8 20.5h8" stroke="#8a5a2b" stroke-width="1.6" stroke-linecap="round"/>`,
    postdoc: `<path d="M12 21v-8.5" stroke="#7a4e2d" stroke-width="2" stroke-linecap="round"/><path d="M12 15.5l-2.6-2.4" stroke="#7a4e2d" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="9" r="5.5" fill="#5aa64b"/>`,
    pi: `<path d="M10.4 23h3.2l-.45-8.5h-2.3z" fill="#7a4e2d"/><circle cx="6.4" cy="12.2" r="5" fill="#3f8a3a"/><circle cx="17.6" cy="12.2" r="5" fill="#3f8a3a"/><circle cx="12" cy="13.2" r="5" fill="#4f9e45"/><circle cx="12" cy="7" r="6.3" fill="#4f9e45"/><g fill="#d52b1e"><circle cx="8.6" cy="9.4" r="1.15"/><circle cx="15" cy="5.6" r="1.15"/><circle cx="16.8" cy="12.6" r="1.15"/><circle cx="11.2" cy="14.6" r="1.15"/><circle cx="6.2" cy="14" r="1.15"/><circle cx="13.2" cy="9.8" r="1.15"/></g>`,
    researcher: `<path d="M11.1 21.5h1.8l-.25-7.5h-1.3z" fill="#7a4e2d"/><circle cx="8.8" cy="12.4" r="3.9" fill="#3f8a3a"/><circle cx="15.2" cy="12.4" r="3.9" fill="#3f8a3a"/><circle cx="12" cy="9" r="4.8" fill="#4f9e45"/>`,
    professional: `<path d="M12 21.5V11" stroke="#3f7d3a" stroke-width="1.6" stroke-linecap="round"/><path d="M12 18c-2.6 0-4.2-1.5-4.7-3.6 2.6 0 4.2 1.4 4.7 3.6z" fill="#5aa64b"/><g fill="#f8c300"><circle cx="12" cy="4.6" r="2.5"/><circle cx="15.3" cy="7.2" r="2.5"/><circle cx="14" cy="10.9" r="2.5"/><circle cx="10" cy="10.9" r="2.5"/><circle cx="8.7" cy="7.2" r="2.5"/></g><circle cx="12" cy="8" r="1.9" fill="#d52b1e"/>`,
  };
  const plantIcon = (stage, size = 22) =>
    `<svg class="plant-icon" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${PLANTS[stage] || ""}</svg>`;

  const pickLang = (v, lang) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);

  // Map state survives language changes: who is pinned, which groups are
  // hidden, and how far in the map is zoomed (k) around which point (x, y).
  let mapPinned = null;
  let mapWorldOff = false; // the visitor went back to the Sweden map while someone is pinned
  const mapSelected = new Set(); // filter chips that are pressed
  const MAP_MAX_ZOOM = 64;
  const MAP_SPOT_ZOOM = 32; // from this zoom on, the places inside a city are named
  // County outlines from assets/img/sweden-map.svg, drawn into the map itself
  // (instead of as a picture) so borders stay thin however far we zoom in.
  let swedenPaths = null;
  let mapView = { k: 1, x: SWEDEN_MAP.width / 2, y: SWEDEN_MAP.height / 2 };
  // Set by each render, for drawing a person's path on top: where every pin
  // ended up, and the zoom it was drawn with.
  let mapDrawn = { pins: {}, k: 1 };

  function mapPeople() {
    return MEMBER_MAP.filter((m) => STAGES.includes(m.stage) && CITIES[m.city]).map((m, i) => {
      const profile = PROFILES.find((p) => p.name === m.name);
      return { ...m, i, profile, member: (profile && profile.member) || {}, photo: m.photo || (profile && profile.photo) || "" };
    });
  }

  // Where a person is drawn: at their faculty's address when their entry names
  // one, otherwise at their university's, otherwise in their city.
  function anchorOf(p) {
    const uni = UNIVERSITIES[p.university];
    const faculty = uni && uni.faculties && uni.faculties[p.faculty];
    if (faculty && faculty.at) return { key: `${p.university}/${p.faculty}`, label: `${uni.name} · ${p.faculty}`, owner: uni.name, at: faculty.at };
    if (uni && uni.at) return { key: "uni:" + p.university, label: uni.name, owner: uni.name, at: uni.at };
    return { key: "city:" + p.city, label: p.city, owner: p.city, at: CITIES[p.city] };
  }

  // Filter keys: the stage, "current"/"past", and "uni:<key>" ("uni:" for
  // people with no university listed). Pressing chips narrows the map down to
  // them: chips of the same kind add up (KTH + SU), different kinds combine
  // (KTH + PhD = PhD students at KTH). Nothing pressed shows everyone.
  const uniKeyOf = (p) => "uni:" + (UNIVERSITIES[p.university] ? p.university : "");
  const keysOf = (p) => [p.stage, p.current ? "current" : "past", uniKeyOf(p)];
  const kindOf = (key) => (STAGES.includes(key) ? 0 : key === "current" || key === "past" ? 1 : 2);
  const isHiddenOnMap = (p) =>
    keysOf(p).some((own) => {
      const pressed = [...mapSelected].filter((key) => kindOf(key) === kindOf(own));
      return pressed.length > 0 && !pressed.includes(own);
    });

  // Board roles a person has held: the current one (PROFILES) and past ones (BOARD_HISTORY).
  function boardRolesOf(name, lang) {
    const roles = [];
    const current = PROFILES.find((p) => p.name === name && p.board);
    if (current) roles.push({ when: CONTENT[lang].nav.board, role: pickLang(current.board.role, lang) });
    BOARD_HISTORY.forEach((entry) => {
      const m = entry.members.find((x) => x.name === name);
      if (m) roles.push({ when: String(entry.year), role: pickLang(m.role, lang) });
    });
    return roles;
  }

  /* --- a person's journey on a small world map (shown on their card) ------ */
  // Same projection that drew assets/img/world-map.svg — keep them in sync.
  const WORLD_MAP = { width: 360, height: 145, latTop: 85 };
  let worldPaths = null; // [{ name, d }], loaded from the SVG file
  const projectWorld = ([lat, lon]) => [lon + 180, WORLD_MAP.latTop - lat];

  // The countries of a path, oldest first: one stop per run of steps in the
  // same country. Stops in Sweden sit on the person's city.
  function worldStops(person) {
    const stops = [];
    (person.history || []).slice().reverse().forEach((step) => {
      const country = COUNTRIES[step.country];
      if (!country) return;
      const last = stops[stops.length - 1];
      if (last && last.country === step.country) last.steps.push(step);
      else stops.push({ country: step.country, at: (step.country === "Sweden" && CITIES[step.city]) || country.at, steps: [step] });
    });
    return stops;
  }

  const hasWorldPath = (person) => !!person && worldStops(person).some((s) => s.country !== "Sweden");

  // The person whose journey fills the main map: whoever is pinned, if their
  // path leaves Sweden (and the visitor hasn't gone back to the Sweden map).
  function worldPerson() {
    if (mapPinned == null || mapWorldOff || !worldPaths) return null;
    const person = mapPeople().find((p) => p.i === mapPinned);
    return hasWorldPath(person) ? person : null;
  }

  // "2025 – now" -> "2025 – hoy" / "2025 – nu"
  const yearsText = (years, lang) => String(years || "").replace(/\bnow\b/i, CONTENT[lang].researchers.now);

  // The journey as an SVG: `big` for the main map, small for the card.
  // `widthPx` is how wide it will be shown, so markers and text get a
  // readable size whatever part of the world is in view.
  function worldJourneySVG(person, lang, { big = false, widthPx = 420 } = {}) {
    const stops = worldStops(person);
    if (!worldPaths || stops.length < 2) return "";
    const f = (v) => v.toFixed(2);
    const { width: W, height: H } = WORLD_MAP;
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const pts = stops.map((s) => projectWorld(s.at));
    const size = big
      ? { r: clamp(widthPx / 55, 8, 15), font: clamp(widthPx / 70, 9, 13), line: clamp(widthPx / 250, 1.4, 2.4), head: clamp(widthPx / 70, 5, 9), maxH: 520, minAspect: 1.7 }
      : { r: 8, font: 8.5, line: 1.6, head: 5, maxH: Infinity, minAspect: W / H };

    // show just the part of the world the journey covers
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    const spanX = Math.max(...xs) - Math.min(...xs), spanY = Math.max(...ys) - Math.min(...ys);
    const w = clamp(Math.max(spanX + 64, (spanY + 50) * size.minAspect, 130), 0, W);
    const h = clamp(Math.max(spanY + 50, (w * H) / W), 0, H);
    const vx = clamp((Math.max(...xs) + Math.min(...xs)) / 2 - w / 2, 0, W - w);
    const vy = clamp((Math.max(...ys) + Math.min(...ys)) / 2 - h / 2, 0, H - h);
    const px = (n) => n / Math.min(widthPx / w, size.maxH / h); // screen px -> map units
    const R = px(size.r), font = px(size.font);

    const visited = new Set(stops.map((s) => s.country));
    const land = worldPaths
      .map((c) => `<path${visited.has(c.name) ? ' class="is-visited"' : ""} d="${esc(c.d)}" />`)
      .join("");

    // a curved arrow from each stop to the next
    const busy = []; // points labels should keep clear of: arrowheads and the curves
    const arrows = pts.slice(1).map((to, n) => {
      const from = pts[n];
      const dx = to[0] - from[0], dy = to[1] - from[1];
      const len = Math.hypot(dx, dy);
      if (len < 0.01) return "";
      const bend = 0.18;
      const cx = (from[0] + to[0]) / 2 - dy * bend, cy = (from[1] + to[1]) / 2 + dx * bend;
      const at = (t) => [
        (1 - t) * (1 - t) * from[0] + 2 * (1 - t) * t * cx + t * t * to[0],
        (1 - t) * (1 - t) * from[1] + 2 * (1 - t) * t * cy + t * t * to[1],
      ];
      // arrowhead where the curve reaches the edge of the next stop's marker
      const t = Math.max(0.5, 1 - (R * 1.2) / len);
      const tip = at(t), back = at(t - 0.02);
      const ux = (tip[0] - back[0]) / Math.hypot(tip[0] - back[0], tip[1] - back[1]);
      const uy = (tip[1] - back[1]) / Math.hypot(tip[0] - back[0], tip[1] - back[1]);
      const a = px(size.head);
      busy.push([tip[0] - ux * a * 0.5, tip[1] - uy * a * 0.5]);
      for (let k = 0.15; k < 0.9; k += 0.1) busy.push(at(k));
      const head = [tip, [tip[0] - ux * a - uy * a * 0.55, tip[1] - uy * a + ux * a * 0.55], [tip[0] - ux * a + uy * a * 0.55, tip[1] - uy * a - ux * a * 0.55]];
      return `<path class="world-arrow" d="M${f(from[0])} ${f(from[1])}Q${f(cx)} ${f(cy)} ${f(to[0])} ${f(to[1])}" />
        <polygon class="world-arrow-head" points="${head.map((q) => f(q[0]) + "," + f(q[1])).join(" ")}" />`;
    }).join("");

    // one marker per country: the plant of the latest step there, its name
    // and (on the big map) the years spent there
    const spanOf = (steps) => {
      const parts = (step) => String(step.years || "").split(/\s*[–-]\s*/);
      const a = parts(steps[0])[0], b = parts(steps[steps.length - 1]).pop();
      return yearsText(a === b ? a : `${a} – ${b}`, lang);
    };
    const markers = [];
    stops.forEach((s, n) => {
      const prev = markers.find((m) => m.country === s.country);
      if (prev) {
        prev.stage = s.steps[s.steps.length - 1].stage;
        prev.spans.push(spanOf(s.steps));
      } else markers.push({ country: s.country, xy: pts[n], stage: s.steps[s.steps.length - 1].stage, spans: [spanOf(s.steps)] });
    });

    // labels go below, above or beside the marker — wherever they don't collide
    const boxes = markers
      .map((m) => [m.xy[0] - R, m.xy[1] - R, m.xy[0] + R, m.xy[1] + R])
      .concat(busy.map(([x, y]) => [x - px(4), y - px(4), x + px(4), y + px(4)]));
    const hits = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    const gap = px(3);
    const labels = markers.map((m) => {
      const name = COUNTRIES[m.country].name[lang];
      const years = big && widthPx >= 480 ? m.spans.join(", ") : ""; // no room for years on phones
      const tw = Math.max(name.length * font * 0.6, years.length * font * 0.5);
      const th = font * (years ? 2.3 : 1.15);
      const [x, y] = m.xy;
      const options = [
        { anchor: "middle", box: [x - tw / 2, y + R + gap, x + tw / 2, y + R + gap + th] },
        { anchor: "middle", box: [x - tw / 2, y - R - gap - th, x + tw / 2, y - R - gap] },
        { anchor: "start", box: [x + R + gap, y - th / 2, x + R + gap + tw, y + th / 2] },
        { anchor: "end", box: [x - R - gap - tw, y - th / 2, x - R - gap, y + th / 2] },
      ];
      const inView = (b) => b[0] > vx && b[2] < vx + w && b[1] > vy && b[3] < vy + h;
      const pick = options.find((o) => inView(o.box) && !boxes.some((b) => hits(o.box, b)))
        || options.find((o) => inView(o.box)) || options[0];
      boxes.push(pick.box);
      const tx = pick.anchor === "middle" ? (pick.box[0] + pick.box[2]) / 2 : pick.anchor === "start" ? pick.box[0] : pick.box[2];
      return `<text x="${f(tx)}" y="${f(pick.box[1] + font * 0.9)}" text-anchor="${pick.anchor}">${esc(name)}${
        years ? `<tspan class="world-years" x="${f(tx)}" dy="${f(font * 1.15)}">${esc(years)}</tspan>` : ""}</text>`;
    }).join("");

    const route = stops.map((s) => COUNTRIES[s.country].name[lang]).join(" → ");
    return `
        <svg class="${big ? "world-big" : "world-mini"}" viewBox="${f(vx)} ${f(vy)} ${f(w)} ${f(h)}" role="img" aria-label="${esc(route)}">
          <g class="world-land" stroke-width="${f(px(0.5))}">${land}</g>
          <g stroke-width="${f(px(size.line))}">${arrows}</g>
          ${markers.map((m) => `
          <g class="world-stop" transform="translate(${f(m.xy[0] - R)} ${f(m.xy[1] - R)}) scale(${f((2 * R) / 24)})">
            <circle cx="12" cy="12" r="12" /><g>${PLANTS[m.stage] || ""}</g>
          </g>`).join("")}
          <g class="world-labels" font-size="${f(font)}" stroke-width="${f(px(3))}">${labels}</g>
        </svg>`;
  }

  // The main map as a world viewer, for the pinned person's journey.
  function worldViewHTML(person, lang, widthPx) {
    const t = CONTENT[lang].researchers;
    const route = worldStops(person).map((s) => COUNTRIES[s.country].name[lang]).join(" → ");
    return `
      <div class="world-view">
        <div class="world-view-head">
          <p class="world-title"><strong>${esc(person.name)}</strong><span>${esc(route)}</span></p>
          <button type="button" class="world-back" data-world="close">&larr; ${esc(t.backToSweden)}</button>
        </div>
        ${worldJourneySVG(person, lang, { big: true, widthPx })}
      </div>`;
  }

  // `world`: how the card shows the journey — "figure" (a small world map),
  // "button" (the same, opening the big one) or "none" (the big one is open).
  function mapDetailHTML(person, lang, pinned, world = "figure") {
    const t = CONTENT[lang].researchers;
    if (!person) return `<p class="map-hint">${esc(t.hint)}</p>`;
    const m = person.member;
    const avatar = person.photo
      ? `<img class="member-photo" src="${safeUrl(person.photo)}" alt="" />`
      : `<div class="member-avatar" aria-hidden="true">${esc(initialsOf(person.name))}</div>`;
    const field = pickLang(person.field || m.field, lang);
    const institution = person.institution || m.institution;
    const place = [institution, person.city].filter(Boolean).join(" · ");
    const board = boardRolesOf(person.name, lang);
    const history = person.history || [];
    const list = (items) =>
      `<ol class="map-timeline">${items.map((h) => `
          <li><span class="map-when">${esc(h.when)}</span><span class="map-what">${h.stage ? plantIcon(h.stage, 16) : ""}<span>${esc(h.what)}</span></span></li>`).join("")}</ol>`;
    const whereOf = (h) => [h.place, h.city, COUNTRIES[h.country] ? COUNTRIES[h.country].name[lang] : h.country].filter(Boolean).join(", ");
    const panel = document.getElementById("map-detail");
    const miniSVG = world !== "none" && hasWorldPath(person)
      ? worldJourneySVG(person, lang, { widthPx: Math.max(240, ((panel && panel.clientWidth) || 470) - 50) })
      : "";
    const miniWorld = !miniSVG ? ""
      : world === "button"
        ? `<button type="button" class="map-world" data-world="open" title="${esc(t.openWorld)}">${miniSVG}<span class="map-world-open">${esc(t.openWorld)}</span></button>`
        : `<figure class="map-world">${miniSVG}</figure>`;

    return `
      <article class="map-card${person.current ? "" : " is-past"}">
        <div class="member-head">
          ${avatar}
          <div>
            <h3 class="member-name">${esc(person.name)}</h3>
            <p class="map-stage">${plantIcon(person.stage, 18)} ${esc(t.stages[person.stage])}</p>
          </div>
          ${pinned ? `<button type="button" class="map-close" aria-label="${esc(t.close)}">&times;</button>` : ""}
        </div>
        <p class="map-badge">${esc(person.current ? t.currentBadge : t.pastBadge)}</p>
        ${m.role ? `<p class="member-role">${esc(pickLang(m.role, lang))}</p>` : ""}
        ${field ? `<p class="member-field">${esc(field)}</p>` : ""}
        <p class="member-inst">${esc(place)}</p>
        ${board.length ? `<h4 class="map-subtitle">${esc(t.aichisTitle)}</h4>${list(board.map((b) => ({ when: b.when, what: b.role })))}` : ""}
        <h4 class="map-subtitle">${esc(t.historyTitle)}</h4>
        ${miniWorld}
        ${history.length
          ? list(history.map((h) => ({ when: yearsText(h.years, lang), stage: h.stage, what: [pickLang(h.role, lang), whereOf(h)].filter(Boolean).join(" — ") })))
          : `<p class="map-empty">${esc(t.noHistory)}</p>`}
      </article>`;
  }

  function renderMapFilters(filters, people, t) {
    const count = (pred) => people.filter(pred).length;
    const filterBtn = (key, label, icon, n) => `
      <button type="button" class="map-filter" data-key="${key}" aria-pressed="${mapSelected.has(key)}">
        ${icon}<span>${esc(label)}</span><span class="map-count">${n}</span>
      </button>`;
    filters.setAttribute("aria-label", t.filterLabel);
    // one chip per university that has someone on the map, most people first
    const uniKeys = [...new Set(people.map(uniKeyOf))]
      .map((key) => ({ key, n: count((p) => uniKeyOf(p) === key) }))
      .sort((a, b) => b.n - a.n || (a.key === "uni:") - (b.key === "uni:") || a.key.localeCompare(b.key));
    const uniName = (key) => (key === "uni:" ? t.otherUniversity : UNIVERSITIES[key.slice(4)].name);
    filters.innerHTML = `
      <div class="map-filter-row">
        ${STAGES.map((s) => filterBtn(s, t.stages[s], plantIcon(s), count((p) => p.stage === s))).join("")}
      </div>
      <div class="map-filter-row map-filter-status">
        ${filterBtn("current", t.current, `<span class="map-dot"></span>`, count((p) => p.current))}
        ${filterBtn("past", t.past, `<span class="map-dot is-past"></span>`, count((p) => !p.current))}
      </div>
      <div class="map-filter-row">
        ${uniKeys.map(({ key, n }) => filterBtn(key, uniName(key), ICONS.university, n)).join("")}
      </div>
      ${mapSelected.size ? `<button type="button" class="map-show-all" data-clear>${esc(t.showAll)}</button>` : ""}`;
  }

  function renderMemberMap(lang) {
    const canvas = document.getElementById("member-map");
    const filters = document.getElementById("map-filters");
    if (!canvas || !filters) return;
    const t = CONTENT[lang].researchers;
    const people = mapPeople();

    // someone with an international path is pinned: the map becomes a world
    // viewer for their journey (full width, see .member-map.is-world)
    const traveller = worldPerson();
    const wrap = canvas.closest(".member-map");
    if (wrap) wrap.classList.toggle("is-world", !!traveller);
    if (traveller) {
      const pad = parseFloat(getComputedStyle(canvas).paddingLeft) || 0;
      canvas.innerHTML = worldViewHTML(traveller, lang, Math.max(240, canvas.clientWidth - 2 * pad));
      mapDrawn = { pins: {}, k: 1 };
      renderMapFilters(filters, people, t);
      showOnMap(mapPinned, lang);
      return;
    }

    // The visible part of the map. Pins, dots and labels keep the same size on
    // screen at every zoom, so zooming in spreads crowded cities apart.
    const { k } = mapView;
    const viewW = SWEDEN_MAP.width / k, viewH = SWEDEN_MAP.height / k;
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const viewX = clamp(mapView.x - viewW / 2, 0, SWEDEN_MAP.width - viewW);
    const viewY = clamp(mapView.y - viewH / 2, 0, SWEDEN_MAP.height - viewH);

    // Each pin starts on its real spot (see anchorOf) and is nudged just far
    // enough to stop overlapping the others, so it stays as close to its real
    // place as it can (a crowded Stockholm doesn't spill over Uppsala). A dot
    // marks the real spot, with a thin line to every pin that had to move.
    const PIN_R = (12 * 0.42) / k; // matches .map-pin .pin-body scale in styles.css
    const visible = people.filter((p) => !isHiddenOnMap(p));
    const perPlace = {};
    const pins = visible.map((p) => {
      const place = anchorOf(p);
      const n = (perPlace[place.key] = (perPlace[place.key] || 0) + 1) - 1;
      const [cx, cy] = projectCity(place.at);
      const a = n * 2.39996; // golden angle: a tidy, deterministic first guess
      const r = (PIN_R / 3) * Math.sqrt(n);
      return { p, place, cx, cy, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    });
    for (let step = 0; step < 300; step++) {
      for (let i = 0; i < pins.length; i++) {
        for (let j = i + 1; j < pins.length; j++) {
          const a = pins[i], b = pins[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.01;
          const overlap = 2 * PIN_R + 0.6 / k - d;
          if (overlap > 0) {
            a.x -= (dx / d) * overlap / 2; a.y -= (dy / d) * overlap / 2;
            b.x += (dx / d) * overlap / 2; b.y += (dy / d) * overlap / 2;
          }
        }
      }
      pins.forEach((pin) => { pin.x += (pin.cx - pin.x) * 0.04; pin.y += (pin.cy - pin.y) * 0.04; });
    }
    // lower pins drawn on top, and the selected person above everyone
    pins.sort((a, b) => (a.p.i === mapPinned) - (b.p.i === mapPinned) || a.y - b.y);

    // every real spot that has someone on it
    const spots = Object.keys(perPlace).map((key) => {
      const group = pins.filter((pin) => pin.place.key === key);
      const { cx, cy, place, p } = group[0];
      return { name: place.label, owner: place.owner, city: p.city, cx, cy, pins: group };
    });
    // Names go to the left of their pins, level with the real spot. Zoomed out
    // there is one per city. Zoomed in on a city, spots far enough from each
    // other are named on their own (KTH, SLU…); the ones still too close to
    // tell apart share a name: their universities', or else the city's.
    const apart = k >= MAP_SPOT_ZOOM ? 3 * PIN_R : Infinity;
    const nameOf = (g) => {
      if (k < MAP_SPOT_ZOOM) return g[0].city;
      if (g.length === 1) return g[0].name;
      const count = (owner) => g.filter((s) => s.owner === owner).reduce((n, s) => n + s.pins.length, 0);
      const owners = [...new Set(g.map((s) => s.owner))].sort((a, b) => count(b) - count(a));
      return owners.length <= 2 ? owners.join(" · ") : g[0].city;
    };
    const groups = [];
    spots.forEach((s) => {
      const joins = groups.filter((g) => g[0].city === s.city && g.some((o) => Math.hypot(o.cx - s.cx, o.cy - s.cy) < apart));
      joins.forEach((g) => groups.splice(groups.indexOf(g), 1));
      groups.push([s].concat(...joins));
    });
    const cities = groups.map((g) => {
      const cy = g.reduce((sum, s) => sum + s.cy, 0) / g.length;
      const left = Math.min(...g.map((s) => s.cx), ...g.flatMap((s) => s.pins.map((pin) => pin.x)));
      return { name: nameOf(g), cy, labelY: cy, labelX: left - PIN_R - 1.5 / k };
    });
    // labels close to each other: push the lower one down until they don't overlap
    const lineH = 5.6 / k;
    cities.sort((a, b) => a.cy - b.cy).forEach((c, i) => {
      for (let j = 0; j < i; j++) {
        const o = cities[j];
        const nameW = (n) => n.length * 2.6 / k; // rough text width
        const overlapX = c.labelX - nameW(c.name) < o.labelX && o.labelX - nameW(o.name) < c.labelX;
        if (overlapX && Math.abs(c.labelY - o.labelY) < lineH) c.labelY = o.labelY + lineH;
      }
    });
    const f = (v) => v.toFixed(3);

    // remember which zoom button had focus, so keyboard users keep their place
    const focused = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.zoom;
    canvas.innerHTML = `
      <svg viewBox="${f(viewX)} ${f(viewY)} ${f(viewW)} ${f(viewH)}"${k > 1 ? ' class="is-zoomed"' : ""} role="group" aria-label="${esc(t.mapLabel)}">
        ${swedenPaths
          ? `<g class="map-land" stroke-width="${f(0.45 / k)}">${swedenPaths.map((d) => `<path d="${esc(d)}" />`).join("")}</g>`
          : `<image href="assets/img/sweden-map.svg" width="${SWEDEN_MAP.width}" height="${SWEDEN_MAP.height}" />`}
        <g class="map-leaders" aria-hidden="true" stroke-width="${f(0.35 / k)}">
          ${pins.map(({ x, y, cx, cy }) => `<line x1="${f(cx)}" y1="${f(cy)}" x2="${f(x)}" y2="${f(y)}" />`).join("")}
        </g>
        <g class="map-cities" aria-hidden="true">
          ${spots.map((s) => `<circle cx="${f(s.cx)}" cy="${f(s.cy)}" r="${f(1.1 / k)}" />`).join("")}
        </g>
        <g class="map-path" aria-hidden="true"></g>
        ${pins.map(({ p, x, y }) => `
        <g class="map-pin${p.current ? "" : " is-past"}${p.i === mapPinned ? " is-active" : ""}"
           transform="translate(${f(x)} ${f(y)}) scale(${f(1 / k)})" data-i="${p.i}"
           role="button" tabindex="0" aria-label="${esc(p.name)} — ${esc(t.stages[p.stage])} — ${esc([...new Set([anchorOf(p).label, p.city])].join(", "))}">
          <g class="pin-body">
            <circle class="pin-bg" r="12" />
            <g transform="translate(-12 -12)">${PLANTS[p.stage]}</g>
          </g>
        </g>`).join("")}
        ${k > 1 ? `
        <g class="map-labels" aria-hidden="true" font-size="${f(4.6 / k)}" stroke-width="${f(1.2 / k)}">
          ${cities.map((c) => `<text x="${f(c.labelX)}" y="${f(c.labelY + 1.6 / k)}" text-anchor="end">${esc(c.name)}</text>`).join("")}
        </g>` : ""}
      </svg>
      <div class="map-zoom">
        <button type="button" data-zoom="in" aria-label="${esc(t.zoomIn)}" title="${esc(t.zoomIn)}"${k >= MAP_MAX_ZOOM ? " disabled" : ""}>+</button>
        <button type="button" data-zoom="out" aria-label="${esc(t.zoomOut)}" title="${esc(t.zoomOut)}"${k <= 1 ? " disabled" : ""}>&minus;</button>
        ${k > 1 ? `<button type="button" data-zoom="reset" class="map-zoom-reset">${esc(t.zoomReset)}</button>` : ""}
      </div>
      <p class="map-zoom-hint">${esc(t.zoomHint)}</p>`;
    const again = focused && canvas.querySelector(`[data-zoom="${focused}"]:not([disabled])`);
    if (again) again.focus();
    mapDrawn = { pins: Object.fromEntries(pins.map((pin) => [pin.p.i, [pin.x, pin.y]])), k };

    renderMapFilters(filters, people, t);
    showOnMap(mapPinned, lang);
  }

  // Fill the side panel with a person (or the hint when `i` is null).
  function showOnMap(i, lang = document.documentElement.lang) {
    const detail = document.getElementById("map-detail");
    if (!detail) return;
    drawMapPath(i);
    // mouseover fires for every part of a pin, so skip redrawing the same card
    const inWorld = !!worldPerson();
    const key = `${i}|${lang}|${mapPinned}|${inWorld}|${!!worldPaths}`;
    if (detail.dataset.shown === key) return;
    detail.dataset.shown = key;
    const person = i == null ? null : mapPeople().find((p) => p.i === i);
    const pinned = !!person && i === mapPinned;
    detail.innerHTML = mapDetailHTML(person, lang, pinned, !pinned ? "figure" : inWorld ? "none" : "button");
  }

  /* --- a person's path, drawn on the map ---------------------------------- */
  // Groups a path (oldest first) into stops: one per run of steps in the same
  // Swedish city, and one per run of steps abroad.
  function pathStops(person) {
    const stops = [];
    (person.history || []).slice().reverse().forEach((step) => {
      const inSweden = step.country === "Sweden" && CITIES[step.city];
      const key = inSweden ? "se:" + step.city : "abroad";
      const last = stops[stops.length - 1];
      if (last && last.key === key) last.steps.push(step);
      else stops.push({ key, city: inSweden ? step.city : null, steps: [step] });
    });
    return stops;
  }

  function drawMapPath(i) {
    const layer = document.querySelector("#member-map .map-path");
    if (!layer) return;
    const svg = layer.ownerSVGElement;
    const person = i == null ? null : mapPeople().find((p) => p.i === i);
    const pinXY = person && mapDrawn.pins[person.i];
    // mouseover fires for every part of a pin: draw each path only once. (And
    // never move a pin in the page here — doing that mid-click loses the click.)
    const key = pinXY ? String(i) : "";
    if ((layer.dataset.key || "") === key) return;
    layer.dataset.key = key;
    // Only the part of a path inside Sweden is drawn here; the journey between
    // countries is the world viewer's job. Nothing to draw, nothing fades.
    const path = pinXY ? mapPathSVG(person, pinXY) : "";
    svg.classList.toggle("has-path", !!path);
    svg.querySelectorAll(".map-pin").forEach((g) => g.classList.toggle("is-on-path", !!path && Number(g.dataset.i) === i));
    layer.innerHTML = path;
  }

  function mapPathSVG(person, pinXY) {
    const { k } = mapDrawn;
    const f = (v) => v.toFixed(3);
    const PIN_R = (12 * 0.42) / k;
    const MINI = PIN_R * 1.1; // size of the small plants for each step
    const out = [];

    // where each stop in Sweden is drawn: on the person's own pin when it's
    // their city, otherwise on that city
    const stops = [];
    pathStops(person).filter((stop) => stop.city).forEach((stop) => {
      const last = stops[stops.length - 1];
      // back in the same city after time abroad: still one place on this map
      if (last && last.city === stop.city) last.steps.push(...stop.steps);
      else stops.push({ city: stop.city, steps: stop.steps.slice() });
    });
    // someone who stayed in one place in Sweden: nothing to draw, the map
    // stays as it is (their steps are on the card)
    if (stops.length < 2) return "";
    const pointOf = (stop) => (stop.city === person.city ? pinXY : projectCity(CITIES[stop.city]));
    const minis = (steps, x, y) =>
      steps.map((s, j) => `<g class="map-path-plant" transform="translate(${f(x + j * MINI)} ${f(y - MINI / 2)}) scale(${f(MINI / 24)})">
          <circle cx="12" cy="12" r="12" /><g>${PLANTS[s.stage] || ""}</g></g>`).join("");

    // a line for each move between two places in Sweden
    stops.forEach((stop, n) => {
      const prev = stops[n - 1];
      if (!prev) return;
      const [x1, y1] = pointOf(prev), [x2, y2] = pointOf(stop);
      out.push(`<line class="map-path-line" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke-dasharray="${f(2 / k)} ${f(1.4 / k)}" />`);
    });
    // the steps in each place, as one row of small plants (also when the person
    // came back to it later); their latest step is the pin itself
    const byCity = new Map();
    stops.forEach((stop) => byCity.set(stop.city, (byCity.get(stop.city) || []).concat(stop.steps)));
    byCity.forEach((all, city) => {
      const steps = all.filter((s) => s !== person.history[0]);
      const [x, y] = pointOf({ city });
      if (steps.length) out.push(minis(steps, x + PIN_R * 1.2, y));
    });
    return out.length ? `<g stroke-width="${f(0.8 / k)}">${out.join("")}</g>` : "";
  }

  function initMemberMap() {
    fetch("assets/img/sweden-map.svg")
      .then((res) => (res.ok ? res.text() : Promise.reject(res.status)))
      .then((text) => {
        const svg = new DOMParser().parseFromString(text, "image/svg+xml");
        swedenPaths = Array.from(svg.querySelectorAll("path"), (path) => path.getAttribute("d") || "");
        renderMemberMap(document.documentElement.lang);
      })
      .catch(() => {}); // keep the picture version
    fetch("assets/img/world-map.svg")
      .then((res) => (res.ok ? res.text() : Promise.reject(res.status)))
      .then((text) => {
        const svg = new DOMParser().parseFromString(text, "image/svg+xml");
        worldPaths = Array.from(svg.querySelectorAll("path"), (path) => ({
          name: path.getAttribute("data-name") || "",
          d: path.getAttribute("d") || "",
        }));
        // redraw, now that journeys can be shown
        renderMemberMap(document.documentElement.lang);
      })
      .catch(() => {}); // cards simply show no world map
    const canvas = document.getElementById("member-map");
    const filters = document.getElementById("map-filters");
    const detail = document.getElementById("map-detail");
    if (!canvas || !filters || !detail) return;
    const pinOf = (event) => event.target.closest && event.target.closest(".map-pin");
    const wrap = canvas.closest(".member-map");
    const inWorldView = () => !!wrap && wrap.classList.contains("is-world");
    // Redraw after the pinned person or the world view changed. The layout
    // jumps between the Sweden map and the world viewer, so bring the map back
    // into view; `keyboard` moves focus along with it.
    const redraw = (wasWorld, keyboard) => {
      renderMemberMap(document.documentElement.lang);
      const isWorld = inWorldView();
      if (wasWorld !== isWorld && wrap) {
        const top = wrap.getBoundingClientRect().top;
        if (top < 80 || top > window.innerHeight * 0.6) wrap.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (mapPinned != null && window.matchMedia("(max-width: 760px)").matches) {
        // on narrow screens the panel sits below the map
        detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (!keyboard) return;
      const target = isWorld
        ? canvas.querySelector(".world-back")
        : canvas.querySelector(`.map-pin[data-i="${mapPinned}"]`);
      if (target) target.focus({ preventScroll: true });
    };

    const pin = (i, keyboard = false) => {
      const wasWorld = inWorldView();
      const closed = mapPinned === i ? i : null;
      mapPinned = mapPinned === i ? null : i;
      mapWorldOff = false;
      redraw(wasWorld, keyboard);
      if (keyboard && closed != null) {
        const again = canvas.querySelector(`.map-pin[data-i="${closed}"]`);
        if (again) again.focus({ preventScroll: true });
      }
    };
    const setWorld = (on, keyboard) => {
      const wasWorld = inWorldView();
      mapWorldOff = !on;
      redraw(wasWorld, keyboard);
    };

    canvas.addEventListener("mouseover", (event) => {
      const g = pinOf(event);
      if (g) showOnMap(Number(g.dataset.i));
    });
    canvas.addEventListener("mouseleave", () => showOnMap(mapPinned));
    canvas.addEventListener("focusin", (event) => {
      const g = pinOf(event);
      if (g) showOnMap(Number(g.dataset.i));
    });
    const zoomTo = (k, x = mapView.x, y = mapView.y) => {
      mapView = { k: Math.min(Math.max(k, 1), MAP_MAX_ZOOM), x, y };
      if (mapView.k === 1) mapView = { k: 1, x: SWEDEN_MAP.width / 2, y: SWEDEN_MAP.height / 2 };
      renderMemberMap(document.documentElement.lang);
    };
    // the centre of a view that stays inside the map at zoom k
    const clampCentre = (x, y, k = mapView.k) => {
      const w = SWEDEN_MAP.width / k / 2, h = SWEDEN_MAP.height / k / 2;
      return [Math.min(Math.max(x, w), SWEDEN_MAP.width - w), Math.min(Math.max(y, h), SWEDEN_MAP.height - h)];
    };

    // Zoomed in, dragging the map moves it around. While the pointer moves only
    // the view changes (pins sit where they were drawn, and their places only
    // depend on the zoom); letting go keeps the new view. A press that hardly
    // moves is still a click, on a pin or on the map.
    let drag = null;
    let dragged = false; // the click that ends a drag must not zoom or pin
    canvas.addEventListener("pointerdown", (event) => {
      dragged = false;
      const svg = event.target.closest && event.target.closest("svg");
      if (!svg || mapView.k <= 1 || inWorldView() || event.button !== 0) return;
      const box = svg.viewBox.baseVal;
      drag = { svg, id: event.pointerId, x0: event.clientX, y0: event.clientY, scale: 1 / svg.getScreenCTM().a, box: { x: box.x, y: box.y, w: box.width, h: box.height } };
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x0, dy = event.clientY - drag.y0;
      if (!drag.moving) {
        if (Math.hypot(dx, dy) < 5) return;
        drag.moving = true;
        // captured only now, so a plain click still reaches the pin under it
        drag.svg.setPointerCapture(event.pointerId);
        drag.svg.classList.add("is-dragging");
      }
      const { box, scale } = drag;
      const [x, y] = clampCentre(box.x + box.w / 2 - dx * scale, box.y + box.h / 2 - dy * scale);
      drag.centre = [x, y];
      drag.svg.setAttribute("viewBox", `${(x - box.w / 2).toFixed(3)} ${(y - box.h / 2).toFixed(3)} ${box.w.toFixed(3)} ${box.h.toFixed(3)}`);
    });
    const endDrag = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (drag.moving) {
        drag.svg.classList.remove("is-dragging");
        if (drag.centre) mapView = { k: mapView.k, x: drag.centre[0], y: drag.centre[1] };
        dragged = true;
      }
      drag = null;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    canvas.addEventListener("click", (event) => {
      if (dragged) return (dragged = false);
      if (event.target.closest('[data-world="close"]')) return setWorld(false, event.detail === 0);
      if (inWorldView()) return;
      const g = pinOf(event);
      if (g) return pin(Number(g.dataset.i));
      const btn = event.target.closest("[data-zoom]");
      if (btn) {
        const action = btn.dataset.zoom;
        if (action === "in") {
          // zoom in on the selected person, if there is one
          const person = mapPeople().find((p) => p.i === mapPinned);
          const [x, y] = person ? projectCity(anchorOf(person).at) : [mapView.x, mapView.y];
          return zoomTo(mapView.k * 2, x, y);
        }
        return zoomTo(action === "out" ? mapView.k / 2 : 1);
      }
      // a click on the map itself zooms in there (or just moves there, once fully zoomed in)
      const svg = event.target.closest("svg");
      if (!svg) return;
      const point = svg.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const at = point.matrixTransform(svg.getScreenCTM().inverse());
      zoomTo(mapView.k * 2, at.x, at.y);
    });
    const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    canvas.addEventListener("keydown", (event) => {
      const g = pinOf(event);
      if (g && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        pin(Number(g.dataset.i), true);
        return;
      }
      // zoomed in, the arrow keys move the map by a quarter of the view
      const arrow = ARROWS[event.key];
      if (!arrow || mapView.k <= 1 || inWorldView()) return;
      event.preventDefault();
      const { k } = mapView;
      const [x, y] = clampCentre(mapView.x + (arrow[0] * SWEDEN_MAP.width) / k / 4, mapView.y + (arrow[1] * SWEDEN_MAP.height) / k / 4);
      mapView = { k, x, y };
      renderMemberMap(document.documentElement.lang);
      // the map is redrawn, so give keyboard users their pin back
      const again = g && canvas.querySelector(`.map-pin[data-i="${g.dataset.i}"]`);
      if (again) again.focus({ preventScroll: true });
    });
    detail.addEventListener("click", (event) => {
      if (event.target.closest(".map-close")) return pin(mapPinned, event.detail === 0);
      if (event.target.closest('[data-world="open"]')) setWorld(true, event.detail === 0);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mapPinned != null) pin(mapPinned, true);
    });

    filters.addEventListener("click", (event) => {
      if (event.target.closest("[data-clear]")) {
        mapSelected.clear();
        renderMemberMap(document.documentElement.lang);
        return;
      }
      const btn = event.target.closest(".map-filter");
      if (!btn) return;
      const key = btn.dataset.key;
      if (mapSelected.has(key)) mapSelected.delete(key);
      else mapSelected.add(key);
      const person = mapPeople().find((p) => p.i === mapPinned);
      if (person && isHiddenOnMap(person)) mapPinned = null;
      renderMemberMap(document.documentElement.lang);
      // the chips are redrawn, so give keyboard users their place back
      const again = filters.querySelector(`.map-filter[data-key="${key}"]`);
      if (again && event.detail === 0) again.focus();
    });
  }

  /* --- render the Collaborations (partner cards) ------------------------ */
  // Same card as the Members roster, with the partner's logo instead of a photo.
  function renderPartners(lang) {
    const el = document.getElementById("partners-list");
    if (!el) return;
    if (!PARTNERS.length) {
      el.innerHTML = `<p class="empty-note">—</p>`;
      return;
    }
    const pick = (v) => (v && typeof v === "object" ? v[lang] : v);
    el.innerHTML = PARTNERS.map((p) => {
      const name = pick(p.name);
      const logo = p.logo
        ? `<img class="partner-logo" src="${safeUrl(p.logo)}" alt="" loading="lazy" />`
        : `<div class="member-avatar" aria-hidden="true">${esc(initialsOf(name))}</div>`;
      const nameHTML = p.link
        ? `<a href="${safeUrl(p.link)}" target="_blank" rel="noopener">${esc(name)}</a>`
        : esc(name);
      const contact = p.link
        ? `
          <p class="member-contact">
            <a href="${safeUrl(p.link)}" target="_blank" rel="noopener" class="member-contact-icon" aria-label="Website">${ICONS.webpage}</a>
          </p>`
        : "";
      return `
        <article class="member-card partner-card">
          <div class="member-head">
            ${logo}
            <div>
              <h3 class="member-name">${nameHTML}</h3>
              <p class="member-role">${esc(pick(p.place))}</p>
            </div>
          </div>
          <p class="member-field">${esc(pick(p.description))}</p>
          ${contact}
        </article>`;
    }).join("");
  }

  /* --- render the Resources list --------------------------------------- */
  function renderResources(lang) {
    const el = document.getElementById("resources-list");
    if (!RESOURCES.length) {
      el.innerHTML = `<p class="empty-note">—</p>`;
      return;
    }
    el.innerHTML = RESOURCES.map((r) => resourceCardHTML(r, lang)).join("");
  }

  /* --- apply a language across the whole page -------------------------- */
  function setLanguage(lang) {
    if (!SUPPORTED.includes(lang)) lang = DEFAULT_LANG;

    // static text nodes marked with data-i18n
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = get(CONTENT[lang], node.getAttribute("data-i18n"));
      if (value !== undefined) node.textContent = value;
    });

    // dynamic sections
    renderAbout(lang);
    renderExplora(lang);
    renderMembers(lang);
    renderBoard(lang);
    renderBoardHistory(lang);
    renderMemberMap(lang);
    renderPartners(lang);
    renderResources(lang);

    // reflect state
    document.documentElement.lang = lang;
    localStorage.setItem("aichis-lang", lang);
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
  }

  /* --- wire up controls ------------------------------------------------- */
  function init() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".nav-links");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initExploraTabs();
    initMemberMap();
    setLanguage(initialLang());
  }

  document.addEventListener("DOMContentLoaded", init);
})();
