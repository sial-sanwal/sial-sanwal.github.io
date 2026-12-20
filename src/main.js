import { profile, keyStats, experience, projects, skillDomains, education } from './data/portfolio.js';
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
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    if (btn) {
      btn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon', 16);
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sanwal-theme', next);
    syncIcon();
    document.dispatchEvent(new CustomEvent('sanwal-theme-changed', { detail: { theme: next } }));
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
    <div class="identity-row">
      <div class="portrait-frame">
        <img src="${profile.photo}" alt="${profile.name}" width="64" height="64" />
      </div>
      <div class="identity-meta">
        <span class="identity-name">${profile.name}</span>
        <span class="identity-role">${profile.role}</span>
        <span class="identity-loc">
          <span class="status-dot"></span>
          <span>${profile.location} · ${profile.availability}</span>
        </span>
      </div>
    </div>

    <h1 class="hero-headline">${profile.headline}</h1>
    <p class="hero-subhead">${profile.subhead}</p>

    <div class="hero-actions">
      <a href="#systems" class="btn btn-primary">
        <span>Inspect systems</span>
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

function renderStats() {
  const grid = document.getElementById('stats-grid');
  if (!grid) return;
  grid.innerHTML = keyStats
    .map(
      (s) => `
        <div class="stat-card">
          <span class="stat-label">${s.label}</span>
          <span class="stat-value">${s.value}</span>
          <span class="stat-detail ${s.positive ? 'positive' : ''}">${s.detail}</span>
        </div>
      `
    )
    .join('');
}

function renderFeaturedSystems(openProject) {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;

  const featured = projects.filter((p) => p.featured);
  grid.innerHTML = featured
    .map((p) => {
      if (p.spanWide) {
        return `
          <button type="button" class="project-card span-wide" data-open-project="${p.id}">
            <div>
              <div class="card-meta-row">
                <span class="card-category">
                  <span class="status-dot"></span>
                  <span>${p.category} · Flagship platform</span>
                </span>
                <span class="card-period">${p.period}</span>
              </div>
              <h3 class="card-title">${p.name}</h3>
              <p class="card-subtitle">${p.subtitle}</p>
              <div class="card-metric">
                ${icon('layers', 14)}
                <span>${p.metric}</span>
              </div>
              <p class="card-summary">${p.summary}</p>
              <div class="tag-row">
                ${p.stack
                  .slice(0, 8)
                  .map((t) => `<span class="tag">${t}</span>`)
                  .join('')}
              </div>
            </div>

            <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 16px; height: 100%;">
              <ul class="wide-points">
                ${p.architecture
                  .slice(0, 4)
                  .map(
                    (pt, idx) => `
                      <li>
                        <span class="point-idx">0${idx + 1}</span>
                        <span>${pt}</span>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
              <div class="card-footer">
                <span>Inspect full architecture</span>
                ${icon('arrowUpRight', 15)}
              </div>
            </div>
          </button>
        `;
      }

      return `
        <button type="button" class="project-card" data-open-project="${p.id}">
          <div>
            <div class="card-meta-row">
              <span class="card-category">
                <span class="status-dot"></span>
                <span>${p.category}</span>
              </span>
              <span class="card-period">${p.period}</span>
            </div>
            <h3 class="card-title">${p.name}</h3>
            <p class="card-subtitle">${p.subtitle}</p>
            <div class="card-metric">
              ${icon('layers', 14)}
              <span>${p.metric}</span>
            </div>
            <p class="card-summary">${p.summary}</p>
            <div class="tag-row">
              ${p.stack
                .slice(0, 5)
                .map((t) => `<span class="tag">${t}</span>`)
                .join('')}
            </div>
          </div>
          <div class="card-footer">
            <span>Inspect architecture</span>
            ${icon('arrowUpRight', 15)}
          </div>
        </button>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-open-project]').forEach((el) => {
    el.addEventListener('click', () => openProject(el.dataset.openProject));
  });
}

function renderExperience() {
  const list = document.getElementById('experience-list');
  if (!list) return;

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

function setupProjectsIndex(openProject) {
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

function setupSkillsMatrix(onSelectTech) {
  const grid = document.getElementById('skills-grid');
  const input = document.getElementById('skill-search-input');
  const clearBtn = document.getElementById('skill-search-clear');
  const searchIcon = document.getElementById('skill-search-icon');

  if (searchIcon) searchIcon.innerHTML = icon('search', 14);
  if (clearBtn) clearBtn.innerHTML = icon('x', 13);

  function render(filter = '') {
    const q = filter.trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = !filter.length;

    grid.innerHTML = skillDomains
      .map((group) => {
        const itemsHtml = group.items
          .map((item) => {
            const match = q && item.toLowerCase().includes(q);
            const dim = q && !match && !group.domain.toLowerCase().includes(q);
            return `
              <button
                type="button"
                class="skill-chip ${match ? 'matched' : ''} ${dim ? 'dimmed' : ''}"
                data-skill-chip="${item}"
                title="Filter projects using ${item}"
              >${item}</button>
            `;
          })
          .join('');

        return `
          <div class="skill-card">
            <div class="skill-card-head">
              <span class="skill-domain">
                ${group.primary ? '<span class="status-dot"></span>' : ''}
                <span>${group.domain}</span>
              </span>
              <span class="skill-count">${group.items.length}</span>
            </div>
            <div class="tag-row">${itemsHtml}</div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-skill-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        onSelectTech(chip.dataset.skillChip);
      });
    });
  }

  input?.addEventListener('input', () => render(input.value));
  clearBtn?.addEventListener('click', () => {
    if (input) input.value = '';
    render('');
    input?.focus();
  });

  render('');
}

function renderClosing() {
  const container = document.getElementById('closing-grid');
  if (!container) return;

  container.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <div class="panel-card">
        <div class="card-meta-row" style="margin-bottom: 0;">
          <span class="card-category">
            ${icon('graduationCap', 16)}
            <span>Education</span>
          </span>
          <span class="card-period">${education.period}</span>
        </div>
        <div>
          <h3 class="edu-degree">${education.degree}</h3>
          <p class="edu-school">${education.institution}</p>
          <span class="edu-meta">${education.location}</span>
        </div>
      </div>

      <div class="panel-card">
        <div>
          <h3 class="edu-degree" style="font-size: 16px;">Engineering focus</h3>
          <p class="card-summary" style="margin: 8px 0 0;">
            ${profile.summary}
          </p>
        </div>
        <div>
          <button type="button" class="btn btn-secondary btn-sm" id="print-resume-btn">
            ${icon('printer', 15)}
            <span>Print or save PDF</span>
          </button>
        </div>
      </div>
    </div>

    <div class="panel-card">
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

      <form class="inquiry-form" id="inquiry-form">
        <div class="form-grid">
          <div class="field">
            <label for="inq-name">Your name</label>
            <input id="inq-name" type="text" placeholder="Alex Chen" required />
          </div>
          <div class="field">
            <label for="inq-topic">Engagement type</label>
            <input id="inq-topic" type="text" placeholder="Senior AI Role / Voice AI Build" required />
          </div>
        </div>
        <div class="field">
          <label for="inq-message">Project or role brief</label>
          <textarea id="inq-message" placeholder="Share timeline, system requirements, or team scope" required></textarea>
        </div>
        <div class="form-actions">
          <span class="form-hint">Opens prefilled in your default mail client</span>
          <button type="submit" class="btn btn-primary btn-sm">
            ${icon('mail', 14)}
            <span>Draft email</span>
          </button>
        </div>
      </form>
    </div>
  `;

  document.getElementById('copy-email-btn')?.addEventListener('click', () => {
    copyText(profile.email, 'Email copied to clipboard');
  });

  document.getElementById('copy-phone-btn')?.addEventListener('click', () => {
    copyText(profile.phone, 'Phone number copied');
  });

  document.getElementById('print-resume-btn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('inquiry-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inq-name')?.value.trim() || '';
    const topic = document.getElementById('inq-topic')?.value.trim() || 'Engineering Inquiry';
    const message = document.getElementById('inq-message')?.value.trim() || '';
    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
    const body = encodeURIComponent(`Hi Sanwal,\n\n${message}\n\nBest,\n${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    showToast('Opening mail client');
  });
}

function setupScrollSpy() {
  const sections = ['systems', 'experience', 'projects', 'stack', 'contact']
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

  renderStats();
  renderFeaturedSystems(drawer.open);
  renderExperience();

  const projectsApi = setupProjectsIndex(drawer.open);
  setupSkillsMatrix((tech) => projectsApi.filterByTechnology(tech));

  renderClosing();
  setupScrollSpy();

  mountCommandPalette({
    openProject: drawer.open,
    copyText,
    toggleTheme
  });
}

init();

