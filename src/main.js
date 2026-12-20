import {
  profile,
  proofStrip,
  businessOutcomes,
  capabilityLayers,
  caseStudies,
  experience,
  projects,
  processSteps,
  faqs,
  education
} from './data/portfolio.js';
import { icon } from './icons.js';
import { mountTelemetryConsole } from './components/telemetry.js';
import { createProjectDrawer } from './components/drawer.js';
import { mountCommandPalette } from './components/commandPalette.js';

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.innerHTML = `${icon('check', 15)}<span>${message}</span>`;
  toast.classList.add('visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
    showToast(successMsg);
  }
}

function setupTheme() {
  const btn = document.getElementById('theme-toggle-btn');

  function syncIcon() {
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    if (btn) {
      btn.innerHTML = icon(theme === 'light' ? 'moon' : 'sun', 15);
      btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
      btn.setAttribute('title', theme === 'light' ? 'Dark mode' : 'Light mode');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sanwal-theme-v2', next);
    syncIcon();
  }

  btn?.addEventListener('click', toggleTheme);
  syncIcon();
  return toggleTheme;
}

function setupMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  function renderIcon(open) {
    btn.innerHTML = icon(open ? 'x' : 'menu', 16);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  renderIcon(false);
  btn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    renderIcon(open);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      renderIcon(false);
    });
  });
}

function renderHero() {
  const container = document.getElementById('hero-copy');
  if (!container) return;

  container.innerHTML = `
    <div class="status-line">
      <span class="status-dot"></span>
      <span>${profile.role} · ${profile.location}</span>
    </div>

    <h1 class="hero-headline">
      ${profile.headlineLead} <span class="accent-word">${profile.headlineAccent}</span>${profile.headlineEnd}
    </h1>

    <p class="hero-subhead">${profile.subhead}</p>

    <div class="hero-actions">
      <a href="#systems" class="btn btn-primary">
        <span>See production systems</span>
        ${icon('arrowRight', 16)}
      </a>
      <button type="button" class="btn btn-secondary" id="hero-copy-email">
        ${icon('copy', 15)}
        <span>Copy email</span>
      </button>
    </div>

    <div class="hero-links">
      <a href="${profile.github}" target="_blank" rel="noreferrer" class="inline-link">
        ${icon('github', 15)}
        <span>${profile.githubLabel}</span>
      </a>
      <a href="${profile.linkedin}" target="_blank" rel="noreferrer" class="inline-link">
        ${icon('linkedin', 15)}
        <span>${profile.linkedinLabel}</span>
      </a>
      <a href="${profile.phoneHref}" class="inline-link mono">
        ${icon('phone', 15)}
        <span>${profile.phone}</span>
      </a>
    </div>
  `;

  document.getElementById('hero-copy-email')?.addEventListener('click', () => {
    copyText(profile.email, `Copied ${profile.email}`);
  });
}

function renderProofStrip() {
  const grid = document.getElementById('proof-grid');
  if (!grid) return;

  grid.innerHTML = proofStrip
    .map(
      (item) => `
        <div class="proof-item">
          <span class="proof-figure">${item.figure}</span>
          <span class="proof-detail">${item.detail}</span>
        </div>
      `
    )
    .join('');
}

function renderOutcomes() {
  const grid = document.getElementById('outcomes-grid');
  if (!grid) return;

  grid.innerHTML = businessOutcomes
    .map(
      (card) => `
        <article class="outcome-card">
          <div>
            <div class="outcome-icon">${icon(card.icon, 18)}</div>
            <h3 class="outcome-title">${card.title}</h3>
            <p class="outcome-desc">${card.description}</p>
          </div>
          <div class="outcome-metric">${card.metric}</div>
        </article>
      `
    )
    .join('');
}

function renderCapabilityLayers(onSelectTech) {
  const list = document.getElementById('layers-list');
  if (!list) return;

  // Open layer 01 and 02 initially for immediate scannability
  const openSet = new Set([0, 1]);

  function draw() {
    list.innerHTML = capabilityLayers
      .map((layer, idx) => {
        const isOpen = openSet.has(idx);
        return `
          <div class="layer-row ${isOpen ? 'open' : ''}">
            <button
              type="button"
              class="layer-trigger"
              data-layer-toggle="${idx}"
              aria-expanded="${isOpen ? 'true' : 'false'}"
            >
              <span class="layer-step">${layer.step}</span>
              <span class="layer-title">${layer.title}</span>
              <span class="layer-summary">${layer.summary}</span>
              <span class="layer-chevron">${icon('chevronDown', 16)}</span>
            </button>
            <div class="layer-body">
              <div class="tag-row">
                ${layer.skills
                  .map(
                    (skill) =>
                      `<button type="button" class="skill-chip" data-skill-filter="${skill}">${skill}</button>`
                  )
                  .join('')}
              </div>
              <p class="layer-hint">Select any technology to filter matching systems in the project archive.</p>
            </div>
          </div>
        `;
      })
      .join('');

    list.querySelectorAll('[data-layer-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.layerToggle);
        if (openSet.has(idx)) openSet.delete(idx);
        else openSet.add(idx);
        draw();
      });
    });

    list.querySelectorAll('[data-skill-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        onSelectTech(chip.dataset.skillFilter);
      });
    });
  }

  draw();
}

function renderCaseStudies(openProject) {
  const container = document.getElementById('case-list');
  if (!container) return;

  container.innerHTML = caseStudies
    .map((cs, idx) => {
      const reverse = idx % 2 === 1;
      const nodesHtml = cs.diagramNodes
        .map(
          (node) => `
            <div class="diagram-node">
              <span class="diagram-node-step">${node.step}</span>
              <div>
                <span class="diagram-node-label">${node.label}</span>
                <span class="diagram-node-sub">${node.sub}</span>
              </div>
            </div>
          `
        )
        .join('');

      return `
        <article class="case-row ${reverse ? 'reverse' : ''}">
          <div class="case-diagram-col">
            <div class="diagram-card">
              <div class="diagram-head">
                <span class="diagram-title">${cs.diagramTitle}</span>
                <span class="diagram-badge">${cs.diagramBadge}</span>
              </div>
              <div class="diagram-flow">${nodesHtml}</div>
            </div>
          </div>

          <div class="case-copy-col">
            <div class="case-eyebrow">
              <span>${cs.eyebrow}</span>
              <span class="case-period">${cs.period}</span>
            </div>
            <h3 class="case-title">${cs.title}</h3>

            <div class="case-spec-rows">
              <div class="case-spec-row">
                <span class="case-spec-key">Challenge</span>
                <span class="case-spec-val">${cs.challenge}</span>
              </div>
              <div class="case-spec-row">
                <span class="case-spec-key">Built</span>
                <span class="case-spec-val">${cs.built}</span>
              </div>
              <div class="case-spec-row">
                <span class="case-spec-key">Outcome</span>
                <span class="case-spec-val strong">${cs.outcome}</span>
              </div>
            </div>

            <div class="tag-row">
              ${cs.stack.map((t) => `<span class="tag">${t}</span>`).join('')}
            </div>

            <div class="case-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-case="${cs.projectId}">
                <span>Inspect full architecture</span>
                ${icon('arrowUpRight', 15)}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.dataset.openCase));
  });
}

function setupProjectsArchive(openProject) {
  const tabsEl = document.getElementById('project-filter-tabs');
  const tbody = document.getElementById('project-table-body');
  const searchInput = document.getElementById('project-search-input');
  const clearBtn = document.getElementById('project-search-clear');
  const searchIconEl = document.getElementById('project-search-icon');

  if (searchIconEl) searchIconEl.innerHTML = icon('search', 14);
  if (clearBtn) clearBtn.innerHTML = icon('x', 13);

  const categories = ['All', 'Voice AI', 'Agentic & RAG', 'Computer Vision', 'Automation'];
  let activeCategory = 'All';
  let query = '';

  function renderTabs() {
    tabsEl.innerHTML = categories
      .map((cat) => {
        const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
        return `
          <button
            type="button"
            class="filter-tab ${cat === activeCategory ? 'active' : ''}"
            role="tab"
            aria-selected="${cat === activeCategory ? 'true' : 'false'}"
            data-cat="${cat}"
          >
            <span>${cat}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      })
      .join('');

    tabsEl.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderTabs();
        renderRows();
      });
    });
  }

  function renderRows() {
    const q = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.subtitle} ${p.category} ${p.summary} ${p.metric} ${p.stack.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    if (clearBtn) clearBtn.hidden = !query.length;

    if (!list.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="empty-state">No projects match "${query}"</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = list
      .map(
        (p) => `
          <tr tabindex="0" data-row-project="${p.id}" aria-label="Inspect ${p.name}">
            <td class="col-period">${p.period}</td>
            <td>
              <span class="col-name-title">${p.name}</span>
              <span class="col-name-sub">${p.subtitle}</span>
            </td>
            <td class="col-cat">${p.category}</td>
            <td class="col-metric">${p.metric}</td>
            <td class="col-action">${icon('chevronRight', 16)}</td>
          </tr>
        `
      )
      .join('');

    tbody.querySelectorAll('[data-row-project]').forEach((row) => {
      const open = () => openProject(row.dataset.rowProject);
      row.addEventListener('click', open);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    renderRows();
  });

  clearBtn?.addEventListener('click', () => {
    query = '';
    if (searchInput) searchInput.value = '';
    renderRows();
    searchInput?.focus();
  });

  renderTabs();
  renderRows();

  return {
    filterByTechnology(tech) {
      const token = tech.split('(')[0].split('/')[0].trim();
      activeCategory = 'All';
      query = token;
      if (searchInput) searchInput.value = token;
      renderTabs();
      renderRows();
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered archive by ${token}`);
    }
  };
}

function renderExperience() {
  const list = document.getElementById('experience-list');
  if (list) {
    list.innerHTML = experience
      .map(
        (job) => `
          <article class="exp-row">
            <div class="exp-left">
              <span class="exp-period">${job.period}</span>
              <span class="exp-location">${job.location}</span>
              <span class="exp-type">${job.type}</span>
            </div>
            <div>
              <div class="exp-head">
                <h3 class="exp-role">${job.role}</h3>
                <span class="exp-company">${job.company}</span>
              </div>
              <p class="exp-summary">${job.summary}</p>
              <ul class="exp-bullets">
                ${job.highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
              <div class="tag-row">
                ${job.stack.map((t) => `<span class="tag">${t}</span>`).join('')}
              </div>
            </div>
          </article>
        `
      )
      .join('');
  }

  const eduBanner = document.getElementById('edu-banner');
  if (eduBanner) {
    eduBanner.innerHTML = `
      <div class="edu-banner">
        <div class="edu-banner-left">
          <div class="edu-icon-box">${icon('graduationCap', 18)}</div>
          <div>
            <h3 class="edu-degree">${education.degree}</h3>
            <p class="edu-school">${education.institution} · ${education.location}</p>
          </div>
        </div>
        <span class="mono" style="font-size: 13px; color: var(--text-muted);">${education.period}</span>
      </div>
    `;
  }
}

function renderProcess() {
  const grid = document.getElementById('process-grid');
  if (!grid) return;

  grid.innerHTML = processSteps
    .map(
      (p) => `
        <div class="process-card">
          <span class="process-step">${p.step}</span>
          <h3 class="process-title">${p.title}</h3>
          <p class="process-detail">${p.detail}</p>
        </div>
      `
    )
    .join('');
}

function renderAbout() {
  const grid = document.getElementById('about-grid');
  if (!grid) return;

  grid.innerHTML = `
    <div class="about-portrait-card">
      <img src="${profile.photo}" alt="${profile.name}, ${profile.role}" />
      <span class="about-portrait-caption">${profile.name} · ${profile.location}</span>
    </div>

    <div class="about-copy">
      <span class="section-index">06 / Background</span>
      <h2 class="section-title">
        ${profile.aboutHeadlineLead} <span class="accent-word">${profile.aboutHeadlineAccent}</span>
      </h2>
      ${profile.aboutParagraphs.map((p) => `<p>${p}</p>`).join('')}
      <div class="about-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="print-resume-btn">
          ${icon('printer', 15)}
          <span>Print or save PDF resume</span>
        </button>
        <a href="${profile.github}" target="_blank" rel="noreferrer" class="btn btn-secondary btn-sm">
          ${icon('github', 15)}
          <span>GitHub</span>
        </a>
        <a href="${profile.linkedin}" target="_blank" rel="noreferrer" class="btn btn-secondary btn-sm">
          ${icon('linkedin', 15)}
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  `;

  document.getElementById('print-resume-btn')?.addEventListener('click', () => {
    window.print();
  });
}

function renderFaq() {
  const list = document.getElementById('faq-list');
  if (!list) return;

  let openIdx = 0;

  function draw() {
    list.innerHTML = faqs
      .map((item, idx) => {
        const isOpen = idx === openIdx;
        return `
          <div class="faq-item ${isOpen ? 'open' : ''}">
            <button
              type="button"
              class="faq-trigger"
              data-faq-idx="${idx}"
              aria-expanded="${isOpen ? 'true' : 'false'}"
            >
              <span>${item.q}</span>
              <span class="faq-icon">${icon(isOpen ? 'minus' : 'plus', 16)}</span>
            </button>
            <p class="faq-answer">${item.a}</p>
          </div>
        `;
      })
      .join('');

    list.querySelectorAll('[data-faq-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.faqIdx);
        openIdx = openIdx === idx ? -1 : idx;
        draw();
      });
    });
  }

  draw();
}

function renderContact() {
  const grid = document.getElementById('contact-grid');
  if (!grid) return;

  const engagements = [
    'Senior AI Role',
    'Voice AI Platform',
    'Agentic & RAG Build',
    'Computer Vision',
    'Technical Advisory'
  ];
  const timelines = ['Immediate', 'Within 30 days', 'Exploring'];

  let selectedEngagement = engagements[0];
  let selectedTimeline = timelines[0];

  grid.innerHTML = `
    <div class="panel-card">
      <form class="inquiry-form" id="inquiry-form">
        <div>
          <span class="pill-group-label">What are we working on?</span>
          <div class="pill-row" id="engagement-pills">
            ${engagements
              .map(
                (item) => `
                  <button
                    type="button"
                    class="scope-pill ${item === selectedEngagement ? 'selected' : ''}"
                    data-engagement="${item}"
                  >${item}</button>
                `
              )
              .join('')}
          </div>
        </div>

        <div>
          <span class="pill-group-label">Target timeline</span>
          <div class="pill-row" id="timeline-pills">
            ${timelines
              .map(
                (item) => `
                  <button
                    type="button"
                    class="scope-pill ${item === selectedTimeline ? 'selected' : ''}"
                    data-timeline="${item}"
                  >${item}</button>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="inq-name">Your name</label>
            <input id="inq-name" type="text" placeholder="Alex Chen" required />
          </div>
          <div class="field">
            <label for="inq-company">Company or team</label>
            <input id="inq-company" type="text" placeholder="Acme AI" />
          </div>
        </div>

        <div class="field">
          <label for="inq-message">System scope or role summary</label>
          <textarea id="inq-message" placeholder="Share stack, latency goals, or role details" required></textarea>
        </div>

        <div class="form-actions">
          <span class="form-hint">Opens prefilled in your mail client</span>
          <button type="submit" class="btn btn-primary btn-sm">
            ${icon('mail', 15)}
            <span>Draft email</span>
          </button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <div>
        <h3 class="edu-degree" style="font-size: 17px;">Direct channels</h3>
        <p class="edu-school" style="margin-top: 4px;">Fastest response via email or WhatsApp / phone.</p>
      </div>

      <div class="contact-rows">
        <div class="contact-row">
          <div class="contact-row-left">
            ${icon('mail', 16)}
            <div style="min-width: 0;">
              <span class="contact-label">Email</span>
              <a href="mailto:${profile.email}" class="contact-val mono">${profile.email}</a>
            </div>
          </div>
          <button type="button" class="icon-btn" id="copy-email-btn" aria-label="Copy email address">
            ${icon('copy', 14)}
            <span>Copy</span>
          </button>
        </div>

        <div class="contact-row">
          <div class="contact-row-left">
            ${icon('phone', 16)}
            <div style="min-width: 0;">
              <span class="contact-label">Phone / WhatsApp</span>
              <a href="${profile.phoneHref}" class="contact-val mono">${profile.phone}</a>
            </div>
          </div>
          <button type="button" class="icon-btn" id="copy-phone-btn" aria-label="Copy phone number">
            ${icon('copy', 14)}
            <span>Copy</span>
          </button>
        </div>

        <div class="contact-row">
          <div class="contact-row-left">
            ${icon('github', 16)}
            <div style="min-width: 0;">
              <span class="contact-label">GitHub</span>
              <a href="${profile.github}" target="_blank" rel="noreferrer" class="contact-val">${profile.githubLabel}</a>
            </div>
          </div>
          <a href="${profile.github}" target="_blank" rel="noreferrer" class="icon-btn" aria-label="Open GitHub profile">
            ${icon('arrowUpRight', 14)}
          </a>
        </div>

        <div class="contact-row">
          <div class="contact-row-left">
            ${icon('linkedin', 16)}
            <div style="min-width: 0;">
              <span class="contact-label">LinkedIn</span>
              <a href="${profile.linkedin}" target="_blank" rel="noreferrer" class="contact-val">${profile.linkedinLabel}</a>
            </div>
          </div>
          <a href="${profile.linkedin}" target="_blank" rel="noreferrer" class="icon-btn" aria-label="Open LinkedIn profile">
            ${icon('arrowUpRight', 14)}
          </a>
        </div>
      </div>
    </div>
  `;

  grid.querySelectorAll('[data-engagement]').forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedEngagement = pill.dataset.engagement;
      grid.querySelectorAll('[data-engagement]').forEach((p) =>
        p.classList.toggle('selected', p.dataset.engagement === selectedEngagement)
      );
    });
  });

  grid.querySelectorAll('[data-timeline]').forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedTimeline = pill.dataset.timeline;
      grid.querySelectorAll('[data-timeline]').forEach((p) =>
        p.classList.toggle('selected', p.dataset.timeline === selectedTimeline)
      );
    });
  });

  document.getElementById('copy-email-btn')?.addEventListener('click', () => {
    copyText(profile.email, 'Email copied to clipboard');
  });

  document.getElementById('copy-phone-btn')?.addEventListener('click', () => {
    copyText(profile.phone, 'Phone number copied');
  });

  document.getElementById('inquiry-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inq-name')?.value.trim() || '';
    const company = document.getElementById('inq-company')?.value.trim() || '';
    const message = document.getElementById('inq-message')?.value.trim() || '';
    const subject = encodeURIComponent(`[${selectedEngagement}] ${name}${company ? ` · ${company}` : ''}`);
    const body = encodeURIComponent(
      `Hi Sanwal,\n\nEngagement: ${selectedEngagement}\nTimeline: ${selectedTimeline}\n${
        company ? `Team/Company: ${company}\n` : ''
      }\n${message}\n\nBest,\n${name}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    showToast('Opening mail client');
  });
}

function setupScrollSpy() {
  const sections = ['capabilities', 'layers', 'systems', 'experience', 'about']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('.site-header .nav-links .nav-link'));

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const targetHref = `#${visible.target.id}`;
      navLinks.forEach((link) => {
        link.setAttribute('aria-current', link.getAttribute('href') === targetHref ? 'true' : 'false');
      });
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.4] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function init() {
  const cmdSearchIcon = document.getElementById('cmd-search-icon');
  if (cmdSearchIcon) cmdSearchIcon.innerHTML = icon('search', 14);

  const toggleTheme = setupTheme();
  setupMobileMenu();

  const drawer = createProjectDrawer();

  renderHero();
  const consoleEl = document.getElementById('hero-console');
  if (consoleEl) mountTelemetryConsole(consoleEl);

  renderProofStrip();
  renderOutcomes();

  const projectsApi = setupProjectsArchive(drawer.open);
  renderCapabilityLayers((tech) => projectsApi.filterByTechnology(tech));

  renderCaseStudies(drawer.open);
  renderExperience();
  renderProcess();
  renderAbout();
  renderFaq();
  renderContact();
  setupScrollSpy();

  mountCommandPalette({
    openProject: drawer.open,
    copyText,
    toggleTheme
  });
}

init();
