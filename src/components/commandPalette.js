import { projects, profile } from '../data/portfolio.js';
import { icon } from '../icons.js';

export function mountCommandPalette({ openProject, copyText, toggleTheme }) {
  const backdrop = document.getElementById('cmd-backdrop');
  const input = document.getElementById('cmd-input');
  const list = document.getElementById('cmd-list');
  const modalIcon = document.getElementById('cmd-modal-icon');
  const openBtn = document.getElementById('open-cmd-btn');

  if (modalIcon) modalIcon.innerHTML = icon('search', 16);

  let isOpen = false;
  let selectedIndex = 0;
  let filteredItems = [];

  const actions = [
    {
      label: 'Jump to Featured systems',
      meta: 'Section',
      keywords: 'systems voice architecture featured',
      run: () => scrollToSection('#systems')
    },
    {
      label: 'Jump to Work experience',
      meta: 'Section',
      keywords: 'experience career botmer lums soc fast nurobotx',
      run: () => scrollToSection('#experience')
    },
    {
      label: 'Jump to All projects (13)',
      meta: 'Section',
      keywords: 'projects index archive',
      run: () => scrollToSection('#projects')
    },
    {
      label: 'Jump to Technical stack',
      meta: 'Section',
      keywords: 'skills stack livekit qdrant python docker',
      run: () => scrollToSection('#stack')
    },
    {
      label: 'Jump to Contact & education',
      meta: 'Section',
      keywords: 'contact email phone gcuf education',
      run: () => scrollToSection('#contact')
    },
    {
      label: `Copy email (${profile.email})`,
      meta: 'Action',
      keywords: 'copy email mail contact',
      run: () => copyText(profile.email, 'Email copied to clipboard')
    },
    {
      label: `Copy phone (${profile.phone})`,
      meta: 'Action',
      keywords: 'copy phone call mobile',
      run: () => copyText(profile.phone, 'Phone number copied')
    },
    {
      label: 'Toggle dark / light theme',
      meta: 'Preference',
      keywords: 'theme dark light mode',
      run: () => toggleTheme()
    },
    {
      label: 'Print / save resume as PDF',
      meta: 'Action',
      keywords: 'print pdf resume export download',
      run: () => window.print()
    },
    ...projects.map((p) => ({
      label: p.name,
      meta: `${p.category} · ${p.period}`,
      keywords: `${p.name} ${p.subtitle} ${p.category} ${p.stack.join(' ')}`.toLowerCase(),
      run: () => openProject(p.id)
    }))
  ];

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function renderList(query = '') {
    const q = query.trim().toLowerCase();
    filteredItems = q
      ? actions.filter((a) => a.label.toLowerCase().includes(q) || a.keywords.includes(q))
      : actions.slice(0, 12);

    if (selectedIndex >= filteredItems.length) selectedIndex = 0;

    if (!filteredItems.length) {
      list.innerHTML = `<div class="empty-state">No matching sections, actions, or projects</div>`;
      return;
    }

    list.innerHTML = filteredItems
      .map(
        (item, idx) => `
          <button
            type="button"
            class="cmd-item ${idx === selectedIndex ? 'selected' : ''}"
            role="option"
            aria-selected="${idx === selectedIndex ? 'true' : 'false'}"
            data-cmd-idx="${idx}"
          >
            <span>${item.label}</span>
            <span class="cmd-item-meta">${item.meta}</span>
          </button>
        `
      )
      .join('');

    list.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cmdIdx);
        execute(idx);
      });
    });
  }

  function execute(idx) {
    const item = filteredItems[idx];
    if (!item) return;
    close();
    item.run();
  }

  function open() {
    isOpen = true;
    selectedIndex = 0;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    input.value = '';
    renderList('');
    setTimeout(() => input.focus(), 10);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  openBtn?.addEventListener('click', open);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  input.addEventListener('input', () => {
    selectedIndex = 0;
    renderList(input.value);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) close();
      else open();
      return;
    }

    if (!isOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredItems.length) {
        selectedIndex = (selectedIndex + 1) % filteredItems.length;
        renderList(input.value);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredItems.length) {
        selectedIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
        renderList(input.value);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(selectedIndex);
    }
  });
}

