
   main.js
   
const portfolioData = {
  /* ---- BASIC INFO ------------------------------------------------------ */
  name: "Paavki Mahajan",
  tagline: "Statistics and Computer Science Major",
  // Short summary shown in the big hero area at the top of the page.
  heroSummary: "I am a student at the University of Toronto pursuing a bachelors in statistics. I am looking for Summer 2027 internships in AI and Data Analytics.",
  // Longer "About" paragraph.
  about: "[WRITE A FEW SENTENCES ABOUT YOURSELF HERE — your interests, what you're looking for, what you enjoy building.]",

  /* ---- CONTACT / SOCIAL LINKS -----------------------------------------
  ---------------------------------------------------------------------- */
  contact: {
    email: "paavkim07@gmail.com",
    linkedin: "https://www.linkedin.com/in/paavki-m-a7334732",
    github: "https://github.com/PaavkiM",      
  },

  /* ---- PROJECTS --------------------------------------------------------
  ---------------------------------------------------------------------- */
  projects: [
    {
      title: "Family Spending Tracker",
      description: "I built a website that tracks spending for my family members across many different categories which they can add to when needed.",
      tags: ["SQL", "Github", "JavaScript", "HTML/CSS", "Node.js"],
      image: "",            // e.g. "images/project1.png" — leave "" for a placeholder
    },
    {
      title: "Math Tutoring Dashboard",
      description: "I built a dashboard to keep track of the progress of the math tutoring I did for my sister over the summer which displayed homework completion, attendance and quiz grades.",
      tags: ["HTML"],
      image: "",
    },
  ],

  /* ---- SKILLS ----------------------------------------------------------
  ---------------------------------------------------------------------- */
  skills: [
    { category: "Coding Languages", items: ["Python", "JavaScript", "HTML", "SQL", "R"] },
    { category: "Tools", items: ["Github", "R Studio", "Visual Studio Code"] },
    { category: "Skills", items: ["Leadership", "Teamwork", "Communication", "Organization", "Event Planning", "Customer Service", "Problem Solving", "Time Management"] },
  ],

  /* ---- EDUCATION -------------------------------------------------------
  ---------------------------------------------------------------------- */
  education: [
    {
      school: "University Of Toronto",
      credential: "Bachelors in Statistics",
      dates: "September 2025 – current",
    },
    {
      school: "Aldershot High School",
      credential: "High School Diploma",
      dates: "September 2021 – June 2025",
      detail: "Honour Roll - all four years",
    },
  ],

  /* ---- CLUBS / ACTIVITIES / EXTRACURRICULARS ---------------------------
  ---------------------------------------------------------------------- */
  activities: [
    {
      name: "UofT AI Club",
      role: "Community Engagement Associate",
      dates: "September 2026 - Present",
    },
    {
      name: "Indian Student Association",
      role: "Events Associate",
      dates: "September 2026 - Present",
    },
    {
      name: "Aldershot Secondary School Link Crew Team",
      role: "Link Crew Captain",
      dates: "September 2023 – June 2025",
    },
    {
      name: "Burlington Public Library",
      role: "Page(Part-time Job)",
      dates: "October 2022 – August 2025",
    },
    {
      name: "Oakville STEM Learning",
      role: "Math Tutor",
      dates: "September 2026 – Present",
    },
    {
      name: "GEM (Girls e-Mentorship Program)",
      role: "Mentee and Alumni",
      dates: "September 2024 – Present",
    },
  ],
};


// Small helper: create an element with optional text and attributes.
function el(tag, { text, html, attrs, classes } = {}) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (html !== undefined) node.innerHTML = html;
  if (classes) node.className = Array.isArray(classes) ? classes.join(" ") : classes;
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== null && value !== undefined && value !== "") {
        node.setAttribute(key, value);
      }
    }
  }
  return node;
}

// Set the text of an element by id, only if the element exists.
function setText(id, value) {
  const node = document.getElementById(id);
  if (node && value) node.textContent = value;
}

/* ---- Basic info ------------------------------------------------------- */
function renderBasics(data) {
  document.title = `${data.name} — Portfolio`;
  setText("nav-name", data.name);
  setText("hero-name", data.name);
  setText("hero-eyebrow", data.tagline);
  setText("hero-summary", data.heroSummary);
  setText("about-text", data.about);
  setText("footer-name", data.name);
  setText("footer-year", String(new Date().getFullYear()));
}

/* ---- Projects --------------------------------------------------------- */
function renderProjects(projects) {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  grid.innerHTML = "";

  projects.forEach((p) => {
    const card = el("li", { classes: "project-card" });

    // Image (or a neutral placeholder if none provided).
    const img = el("img", {
      classes: "project-card__img",
      attrs: {
        src: p.image || placeholderImage(p.title),
        alt: p.image ? `Screenshot of ${p.title}` : `Placeholder image for ${p.title}`,
        loading: "lazy",
      },
    });
    card.appendChild(img);

    const body = el("div", { classes: "project-card__body" });
    body.appendChild(el("h3", { classes: "project-card__title", text: p.title }));
    body.appendChild(el("p", { classes: "project-card__desc", text: p.description }));

    // Tags
    if (Array.isArray(p.tags) && p.tags.length) {
      const tags = el("ul", { classes: "project-card__tags" });
      p.tags.forEach((t) => tags.appendChild(el("li", { text: t })));
      body.appendChild(tags);
    }

    // Links (live demo + source code)
    const links = el("div", { classes: "project-card__links" });
    if (p.liveUrl) {
      links.appendChild(
        el("a", {
          text: "Live demo ↗",
          attrs: { href: p.liveUrl, target: "_blank", rel: "noopener", "aria-label": `Live demo of ${p.title}` },
        })
      );
    }
    if (p.codeUrl) {
      links.appendChild(
        el("a", {
          text: "Source code ↗",
          attrs: { href: p.codeUrl, target: "_blank", rel: "noopener", "aria-label": `Source code for ${p.title}` },
        })
      );
    }
    if (links.childNodes.length) body.appendChild(links);

    card.appendChild(body);
    grid.appendChild(card);
  });
}

// Builds a tiny inline SVG placeholder so a missing image never looks broken.
function placeholderImage(title) {
  const label = encodeURIComponent((title || "Project").slice(0, 24));
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'>` +
    `<rect width='100%' height='100%' fill='%23c7cdd6'/>` +
    `<text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' ` +
    `font-family='sans-serif' font-size='28' fill='%23404650'>${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${svg}`;
}

/* ---- Skills ----------------------------------------------------------- */
function renderSkills(skills) {
  const wrap = document.getElementById("skills-list");
  if (!wrap) return;
  wrap.innerHTML = "";

  skills.forEach((group) => {
    const box = el("div", { classes: "skill-group" });
    box.appendChild(el("h3", { text: group.category }));
    const list = el("ul", { classes: "skill-tags" });
    (group.items || []).forEach((item) => list.appendChild(el("li", { text: item })));
    box.appendChild(list);
    wrap.appendChild(box);
  });
}

/* ---- Education & Activities (both use the timeline layout) ------------ */
function renderTimeline(targetId, entries, map) {
  const list = document.getElementById(targetId);
  if (!list) return;
  list.innerHTML = "";

  entries.forEach((entry) => {
    const item = el("li");
    const top = el("div", { classes: "timeline__top" });

    top.appendChild(el("h3", { classes: "timeline__title", text: map.title(entry) }));
    const meta = map.meta(entry);
    if (meta) top.appendChild(el("span", { classes: "timeline__meta", text: meta }));
    item.appendChild(top);

    const detail = map.detail(entry);
    if (detail) item.appendChild(el("p", { classes: "timeline__detail", text: detail }));

    list.appendChild(item);
  });
}

function renderEducation(education) {
  renderTimeline("education-list", education, {
    title: (e) => [e.school, e.credential].filter(Boolean).join(" — "),
    meta: (e) => e.dates || "",
    detail: (e) => e.detail || "",
  });
}

function renderActivities(activities) {
  renderTimeline("activities-list", activities, {
    title: (a) => [a.name, a.role].filter(Boolean).join(" — "),
    meta: (a) => a.dates || "",
    detail: (a) => a.detail || "",
  });
}

/* ---- Contact links ---------------------------------------------------- */
function renderContact(contact) {
  const list = document.getElementById("contact-links");
  if (!list) return;
  list.innerHTML = "";

  const buildLink = (label, href) =>
    el("a", {
      classes: "btn btn--ghost",
      text: label,
      attrs: { href, target: href.startsWith("mailto:") ? null : "_blank", rel: "noopener" },
    });

  if (contact.email) {
    list.appendChild(el("li", {})).appendChild(buildLink("Email", `mailto:${contact.email}`));
  }
  if (contact.linkedin) {
    list.appendChild(el("li", {})).appendChild(buildLink("LinkedIn", contact.linkedin));
  }
  if (contact.github) {
    list.appendChild(el("li", {})).appendChild(buildLink("GitHub", contact.github));
  }
  if (contact.website) {
    list.appendChild(el("li", {})).appendChild(buildLink("Website", contact.website));
  }
}

/* ---- Theme (light / dark) toggle -------------------------------------
   Priority: a saved choice in localStorage > the user's system setting.
   The button flips and remembers the choice.
---------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const icon = toggle ? toggle.querySelector(".theme-toggle__icon") : null;

  const saved = localStorage.getItem("theme"); // "light", "dark", or null
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  function currentlyDark() {
    const attr = root.getAttribute("data-theme");
    if (attr) return attr === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function updateIcon() {
    if (icon) icon.textContent = currentlyDark() ? "☀️" : "🌙";
  }
  updateIcon();

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = currentlyDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      updateIcon();
    });
  }
}

/* ---- Mobile navigation toggle ----------------------------------------- */
function initNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });

  // Close the menu after clicking a link (nicer on phones).
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---- Start everything once the page is ready -------------------------- */
function init() {
  renderBasics(portfolioData);
  renderProjects(portfolioData.projects || []);
  renderSkills(portfolioData.skills || []);
  renderEducation(portfolioData.education || []);
  renderActivities(portfolioData.activities || []);
  renderContact(portfolioData.contact || {});
  initTheme();
  initNav();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
