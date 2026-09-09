import { ScrollTrigger } from '@/lib/gsap';

const COLS = 25, ROWS = 6, REVEAL_RATIO = 0.5;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function seededRandom(seed: number) {
  let t = seed % 2147483647;
  if (t <= 0) t += 2147483646;
  return () => ((t = (t * 16807) % 2147483647) - 1) / 2147483646;
}
function shuffle<T>(arr: T[], rnd: () => number) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function buildPattern(rnd: () => number) {
  const pattern: (number | null)[][] = [];
  for (let r = 0; r < ROWS; r++) {
    const row: (number | null)[] = [];
    for (let c = 0; c < COLS; c++) {
      let type: number | null = null;
      if (r >= ROWS - 2) type = 1;
      else {
        const appear = r === 0 ? 0.34 : r === 1 ? 0.5 : 0.7;
        if (rnd() < appear) {
          const p = rnd();
          type = p < 0.55 ? 1 : p < 0.82 ? 2 : 3;
        }
      }
      row.push(type);
    }
    pattern.push(row);
  }
  return pattern;
}
const pxCount = (p: number, len: number) =>
  !len ? 0 : clamp01(p) >= 0.997 ? len : Math.floor(clamp01(p) * len);

export function initPixelTransition(wrap: HTMLElement, seed: number) {
  const grid = wrap.querySelector<HTMLElement>('.pixel-grid');
  const triggerEl = wrap.dataset.triggerId ? document.getElementById(wrap.dataset.triggerId) : null;
  const targetEl = wrap.dataset.targetId ? document.getElementById(wrap.dataset.targetId) : null;
  if (!grid || !triggerEl || !targetEl) return () => {};

  const from = wrap.dataset.from || '#047857';
  const to = wrap.dataset.to || '#FFFFFF';
  const accent = wrap.dataset.accent || '#CACACE';

  const parent = wrap.parentElement!;
  if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
  wrap.style.setProperty('--px-solid', to);
  wrap.style.setProperty('--px-from', from);

  const pattern = buildPattern(seededRandom(100 + seed));
  grid.innerHTML = '';
  wrap.classList.remove('is-solid');

  const all: HTMLDivElement[] = [];
  const active: HTMLDivElement[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const t = pattern[r][c];
      const el = document.createElement('div');
      el.className = 'pixel';
      el.dataset.base = t ? (t === 1 ? to : t === 2 ? from : accent) : from;
      el.style.backgroundColor = from;
      (el as any).__c = from;
      all.push(el);
      if (t) active.push(el);
      grid.appendChild(el);
    }
  }

  function sizeGrid() {
    const w = Math.round(wrap!.clientWidth || parent.clientWidth || window.innerWidth);
    const draw = Math.max(18, Math.ceil(w / COLS));
    const gridW = draw * COLS, gridH = draw * ROWS;
    grid!.style.gridTemplateColumns = `repeat(${COLS},${draw}px)`;
    grid!.style.gridTemplateRows = `repeat(${ROWS},${draw}px)`;
    grid!.style.width = gridW + 'px';
    grid!.style.height = gridH + 'px';
    grid!.style.marginLeft = Math.min(0, Math.round((w - gridW) / 2)) + 'px';
    grid!.style.background = from;
    wrap!.style.height = gridH + 'px';
  }

  const revealOrder = shuffle(active, seededRandom(200 + seed));
  const blackOrder = shuffle(active, seededRandom(300 + seed));
  const state = { revealCount: 0, blackCount: 0, solid: false };

  function render() {
    if (state.solid) { wrap!.classList.add('is-solid'); return; }
    wrap!.classList.remove('is-solid');
    const revealSet = new Set(revealOrder.slice(0, state.revealCount));
    const blackSet = new Set(blackOrder.slice(0, state.blackCount));
    for (const el of all) {
      let color = from;
      if (revealSet.has(el)) color = blackSet.has(el) ? to : el.dataset.base!;
      if ((el as any).__c !== color) {
        el.style.backgroundColor = color;
        (el as any).__c = color;
      }
    }
  }
  function setProgress(pRaw: number) {
    const p = clamp01(pRaw), r = REVEAL_RATIO;
    state.revealCount = pxCount(r > 0 ? p / r : p, revealOrder.length);
    if (p <= r) { state.blackCount = 0; state.solid = false; }
    else {
      const pb = clamp01((p - r) / (1 - r));
      state.blackCount = pxCount(pb, blackOrder.length);
      state.solid = state.solid ? pb >= 0.985 : pb >= 0.997;
    }
    render();
  }

  sizeGrid();
  const st = ScrollTrigger.create({
    trigger: triggerEl,
    endTrigger: targetEl,
    start: 'bottom bottom',
    end: 'top top',
    invalidateOnRefresh: true,
    onUpdate: (self) => setProgress(self.progress),
    onLeave: () => { state.solid = true; render(); },
    onEnterBack: (self) => { state.solid = false; setProgress(self.progress); },
    onLeaveBack: () => { state.solid = false; setProgress(0); },
  });
  setProgress(st.progress);

  const onResize = () => { sizeGrid(); ScrollTrigger.refresh(); };
  window.addEventListener('resize', onResize);
  return () => {
    st.kill();
    window.removeEventListener('resize', onResize);
  };
}