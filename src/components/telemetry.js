import { architectureBlueprints } from '../data/portfolio.js';
import { icon } from '../icons.js';

function renderIsoStackSvg(activeLayerIdx) {
  // Crisp geometric 4-layer isometric architecture stack (L4 top -> L1 base)
  const yOffsets = [18, 44, 70, 96];
  const polygons = yOffsets
    .map((y, idx) => {
      const isActive = idx === activeLayerIdx;
      const fill = isActive ? 'rgba(45, 212, 191, 0.22)' : 'rgba(255, 255, 255, 0.04)';
      const stroke = isActive ? '#2dd4bf' : 'rgba(255, 255, 255, 0.22)';
      const strokeW = isActive ? 1.5 : 1;
      return `
        <g data-iso-layer="${idx}" style="cursor: pointer;">
          <polygon
            points="66,${y} 118,${y + 18} 66,${y + 36} 14,${y + 18}"
            fill="${fill}"
            stroke="${stroke}"
            stroke-width="${strokeW}"
          />
          <circle cx="66" cy="${y + 18}" r="${isActive ? 3.5 : 2}" fill="${isActive ? '#2dd4bf' : 'rgba(255,255,255,0.35)'}" />
        </g>
      `;
    })
    .join('');

  return `
    <svg width="132" height="148" viewBox="0 0 132 148" fill="none" aria-hidden="true">
      <line x1="66" y1="36" x2="66" y2="114" stroke="rgba(45, 212, 191, 0.35)" stroke-width="1" stroke-dasharray="2 3" />
      ${polygons}
    </svg>
  `;
}

export function mountTelemetryConsole(container) {
  let activeBlueprintIndex = 0;
  let activeLayerIndex = 0;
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

    const layersHtml = bp.layers
      .map((layer, idx) => {
        const isActive = idx === activeLayerIndex;
        return `
          <button
            type="button"
            class="stage-item ${isActive ? 'active' : ''}"
            data-layer-index="${idx}"
            aria-pressed="${isActive ? 'true' : 'false'}"
          >
            <div class="stage-top">
              <span class="stage-code">${layer.code}</span>
              <span class="stage-name">${layer.name}</span>
            </div>
            <div class="stage-tech">${layer.tech}</div>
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
          <div class="legend-item" title="${seg.label} (${seg.share}%)">
            <span class="legend-swatch stacked-seg ${segClasses[i]}"></span>
            <span>${seg.label} ${seg.share}%</span>
          </div>
        `
      )
      .join('');

    container.innerHTML = `
      <div class="console-panel" aria-label="Interactive production AI architecture stack">
        <div class="console-header">
          <div class="console-tabs" role="tablist" aria-label="Production system blueprints">
            ${tabsHtml}
          </div>
          <span class="console-metric-chip">${bp.metricLabel}: ${bp.metricValue}</span>
        </div>

        <div class="console-title-row">
          <h2 class="console-title">${bp.title}</h2>
          <span class="console-subtitle">${bp.subtitle}</span>
        </div>

        <div class="console-body-grid">
          <div class="iso-stack-box">
            ${renderIsoStackSvg(activeLayerIndex)}
            <span class="iso-caption">${bp.layers[activeLayerIndex].code} active</span>
          </div>

          <div class="stage-list">
            ${layersHtml}
          </div>
        </div>

        <div class="waveform-box">
          <canvas class="waveform-canvas" id="telemetry-canvas" aria-hidden="true"></canvas>
          <span class="waveform-label">Live signal profile · ${bp.tabLabel}</span>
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

        <div class="allocation-block">
          <div class="stacked-bar" aria-hidden="true">${barSegments}</div>
          <div class="allocation-legend">${legendItems}</div>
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
        activeLayerIndex = 0;
        render();
      });
    });

    container.querySelectorAll('[data-layer-index], [data-iso-layer]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.layerIndex ?? el.dataset.isoLayer);
        activeLayerIndex = idx;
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

    const w = rect.width;
    const h = rect.height;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal reference axis
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, Math.round(h * 0.6) + 0.5);
    ctx.lineTo(w, Math.round(h * 0.6) + 0.5);
    ctx.stroke();

    const seed = architectureBlueprints[activeBlueprintIndex].waveformSeed;
    const midY = h * 0.6;

    // Secondary muted trace
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const t = x / w;
      const env = Math.sin(t * Math.PI);
      const y =
        midY +
        Math.sin(t * 14 + phase * 0.8 + seed) * 5 * env +
        Math.cos(t * 27 - phase * 0.5) * 2.5 * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Primary crisp signal teal trace
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const t = x / w;
      const env = Math.pow(Math.sin(t * Math.PI), 0.75);
      let amp = 0;
      if (seed === 1) {
        amp =
          Math.sin(t * 24 + phase * 1.4) * 8 +
          Math.sin(t * 52 - phase * 2.1) * 4 +
          Math.cos(t * 9 + phase * 0.6) * 3;
      } else if (seed === 2) {
        amp = Math.sin(t * 16 + phase * 1.1) * 7 + Math.sin(t * 36 + phase * 1.6) * 3.5;
      } else {
        amp = Math.sin(t * 20 + phase * 0.9) * 6.5 + Math.cos(t * 42 - phase * 1.2) * 3.5;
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
}
