import { architectureBlueprints } from '../data/portfolio.js';
import { icon } from '../icons.js';

export function mountTelemetryConsole(container) {
  let activeBlueprintIndex = 0;
  let activeStageIndex = 0;
  let isPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = null;
  let phase = 0;

  function render() {
    const bp = architectureBlueprints[activeBlueprintIndex];

    const tabsHtml = architectureBlueprints
      .map(
        (item, idx) => `
          <button
            type="button"
            class="console-tab"
            role="tab"
            aria-selected="${idx === activeBlueprintIndex ? 'true' : 'false'}"
            data-bp-index="${idx}"
          >${item.tabLabel}</button>
        `
      )
      .join('');

    const stagesHtml = bp.stages
      .map((stage, idx) => {
        const isActive = idx === activeStageIndex;
        return `
          <button
            type="button"
            class="stage-item ${isActive ? 'active' : ''}"
            data-stage-index="${idx}"
            aria-expanded="${isActive ? 'true' : 'false'}"
          >
            <div class="stage-top">
              <span class="stage-left">
                <span class="stage-num">${stage.step}</span>
                <span class="stage-name">${stage.name}</span>
              </span>
              <span class="stage-tech">${stage.tech}</span>
            </div>
            ${isActive ? `<p class="stage-detail">${stage.detail}</p>` : ''}
          </button>
        `;
      })
      .join('');

    const segClasses = ['lead', 's2', 's3', 's4'];
    const barSegments = bp.breakdown
      .map(
        (seg, i) =>
          `<div class="stacked-seg ${segClasses[i]}" style="width: ${seg.share}%" title="${seg.label}: ${seg.share}%"></div>`
      )
      .join('');

    const legendItems = bp.breakdown
      .map(
        (seg, i) => `
          <div class="legend-item">
            <span class="legend-top">
              <span class="legend-swatch stacked-seg ${segClasses[i]}"></span>
              <span>${seg.label}</span>
            </span>
            <span class="legend-val">${seg.share}% · ${seg.note}</span>
          </div>
        `
      )
      .join('');

    container.innerHTML = `
      <div class="console-panel" aria-label="Interactive system architecture console">
        <div class="console-header">
          <div class="console-tabs" role="tablist" aria-label="Production architecture blueprints">
            ${tabsHtml}
          </div>
          <div class="console-meta-right">
            <span class="console-metric-chip">${bp.metricLabel}: ${bp.metricValue}</span>
          </div>
        </div>

        <div class="console-title-row">
          <h2 class="console-title">${bp.title}</h2>
          <span class="console-subtitle">${bp.statusText}</span>
        </div>

        <div class="waveform-box">
          <canvas class="waveform-canvas" id="telemetry-canvas" aria-hidden="true"></canvas>
          <span class="waveform-label">${bp.subtitle}</span>
          <button
            type="button"
            class="waveform-toggle"
            id="waveform-toggle-btn"
            aria-label="${isPlaying ? 'Pause signal trace' : 'Resume signal trace'}"
            title="${isPlaying ? 'Pause trace' : 'Resume trace'}"
          >
            ${icon(isPlaying ? 'pause' : 'play', 12)}
          </button>
        </div>

        <div class="stage-list" role="list">
          ${stagesHtml}
        </div>

        <div class="allocation-block">
          <div class="allocation-head">
            <span>Pipeline stage budget</span>
            <span class="mono">4 stages · click any row to inspect</span>
          </div>
          <div class="stacked-bar" aria-hidden="true">
            ${barSegments}
          </div>
          <div class="allocation-legend">
            ${legendItems}
          </div>
        </div>
      </div>
    `;

    bindEvents();
    drawFrame();
  }

  function bindEvents() {
    container.querySelectorAll('[data-bp-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBlueprintIndex = Number(btn.dataset.bpIndex);
        activeStageIndex = 0;
        render();
      });
    });

    container.querySelectorAll('[data-stage-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStageIndex = Number(btn.dataset.stageIndex);
        render();
      });
    });

    const toggleBtn = container.querySelector('#waveform-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        toggleBtn.innerHTML = icon(isPlaying ? 'pause' : 'play', 12);
        toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause signal trace' : 'Resume signal trace');
        if (isPlaying) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
    }
  }

  function drawFrame() {
    const canvas = container.querySelector('#telemetry-canvas');
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim() || '#2dd4bf';
    const hairline = styles.getPropertyValue('--hairline').trim() || 'rgba(237,237,237,0.08)';
    const muted = styles.getPropertyValue('--text-muted').trim() || '#85858b';

    const w = rect.width;
    const h = rect.height;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal reference grid
    ctx.strokeStyle = hairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, Math.round(h * 0.56) + 0.5);
    ctx.lineTo(w, Math.round(h * 0.56) + 0.5);
    ctx.stroke();

    const seed = architectureBlueprints[activeBlueprintIndex].waveformSeed;
    const midY = h * 0.56;

    // Secondary baseline trace
    ctx.strokeStyle = muted;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const t = x / w;
      const env = Math.sin(t * Math.PI);
      const y =
        midY +
        Math.sin(t * 14 + phase * 0.8 + seed) * 6 * env +
        Math.cos(t * 27 - phase * 0.5) * 3 * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Primary crisp signal trace
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const t = x / w;
      const env = Math.pow(Math.sin(t * Math.PI), 0.75);
      let amp = 0;
      if (seed === 1) {
        // Full-duplex voice cadence envelope
        amp =
          Math.sin(t * 24 + phase * 1.4) * 10 +
          Math.sin(t * 52 - phase * 2.1) * 5 +
          Math.cos(t * 9 + phase * 0.6) * 4;
      } else if (seed === 2) {
        // Multi-agent token burst cadence
        amp =
          Math.sin(t * 16 + phase * 1.1) * 9 +
          Math.sin(t * 36 + phase * 1.6) * 4;
      } else {
        // Video frame detection cadence
        amp =
          Math.sin(t * 20 + phase * 0.9) * 8 +
          Math.cos(t * 42 - phase * 1.2) * 4;
      }
      const y = midY + amp * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.restore();
  }

  function startLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    function tick() {
      if (!isPlaying) return;
      phase += 0.024;
      drawFrame();
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  render();
  if (isPlaying) {
    startLoop();
  }

  window.addEventListener('resize', drawFrame);
  document.addEventListener('sanwal-theme-changed', drawFrame);
}

