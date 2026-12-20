import { projects } from '../data/portfolio.js';
import { icon } from '../icons.js';

export function createProjectDrawer() {
  const backdrop = document.getElementById('drawer-backdrop');
  const panel = document.getElementById('project-drawer');
  let currentId = null;
  let lastFocused = null;

  function open(projectId) {
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    const project = projects[idx];
    const prevProject = projects[(idx - 1 + projects.length) % projects.length];
    const nextProject = projects[(idx + 1) % projects.length];

    if (!currentId) {
      lastFocused = document.activeElement;
    }
    currentId = projectId;

    panel.innerHTML = `
      <div class="drawer-head">
        <div>
          <div class="card-meta-row" style="margin-bottom: 8px;">
            <span class="card-category">
              <span class="status-dot"></span>
              <span>${project.category}</span>
            </span>
            <span class="card-period">${project.period}</span>
          </div>
          <h2 class="card-title" id="drawer-title" style="font-size: 22px;">${project.name}</h2>
          <p class="card-subtitle" style="margin-bottom: 0;">${project.subtitle}</p>
        </div>
        <button type="button" class="icon-btn" id="drawer-close-btn" aria-label="Close project details">
          ${icon('x', 16)}
        </button>
      </div>

      <div class="drawer-body">
        <div>
          <div class="card-metric" style="margin-bottom: 12px;">
            ${icon('layers', 14)}
            <span>${project.metric}</span>
          </div>
          <p class="card-summary" style="margin: 0; font-size: 15px;">${project.summary}</p>
        </div>

        <div>
          <h3 class="drawer-section-label">System architecture and delivery</h3>
          <ul class="wide-points">
            ${project.architecture
              .map(
                (point, i) => `
                  <li>
                    <span class="point-idx">0${i + 1}</span>
                    <span>${point}</span>
                  </li>
                `
              )
              .join('')}
          </ul>
        </div>

        <div>
          <h3 class="drawer-section-label">Tools and technologies</h3>
          <div class="tag-row">
            ${project.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="drawer-footer">
        <button type="button" class="btn btn-secondary btn-sm" id="drawer-prev-btn">
          Previous · ${prevProject.name.slice(0, 18)}${prevProject.name.length > 18 ? '…' : ''}
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="drawer-next-btn">
          Next · ${nextProject.name.slice(0, 18)}${nextProject.name.length > 18 ? '…' : ''}
        </button>
      </div>
    `;

    backdrop.classList.add('open');
    panel.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    panel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = panel.querySelector('#drawer-close-btn');
    closeBtn?.addEventListener('click', close);
    closeBtn?.focus();

    panel.querySelector('#drawer-prev-btn')?.addEventListener('click', () => open(prevProject.id));
    panel.querySelector('#drawer-next-btn')?.addEventListener('click', () => open(nextProject.id));
  }

  function close() {
    if (!currentId) return;
    currentId = null;
    backdrop.classList.remove('open');
    panel.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentId) {
      close();
    }
  });

  return { open, close, isOpen: () => Boolean(currentId) };
}

