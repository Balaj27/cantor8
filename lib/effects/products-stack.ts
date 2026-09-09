export function initProductsStack(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('.products_scroll');
  const slider = root.querySelector<HTMLElement>('.tricks-slider');
  const wraps = Array.from(root.querySelectorAll<HTMLElement>('.tricks-slider_wrap'));
  const bar = root.querySelector<HTMLElement>('.bar_active');
  const slides = Array.from(slider?.querySelectorAll<HTMLElement>('.tricks-slider_slide') ?? []);
  if (!stage || !slider || !wraps.length || !slides.length) return;

  const mq = window.matchMedia('(min-width: 992px)');
  const STEP = 15;
  const SPAN = STEP * (wraps.length - 1);
  const WHEEL_K = 1.2;

  let centers: number[] = [];
  let startX = 0;
  let endX = 0;
  let currentX = 0;
  let targetX = 0;
  let raf = 0;
  let dragging = false;
  let lastPointerX = 0;
  let moved = 0;
  let suppress = false;
  let snapTimer: ReturnType<typeof setTimeout> | undefined;

  const lenisStop = () => { const l = (window as unknown as { lenis?: { stop?: () => void } }).lenis; l?.stop?.(); };
  const lenisStart = () => { const l = (window as unknown as { lenis?: { start?: () => void } }).lenis; l?.start?.(); };

  const measure = () => {
    if (!mq.matches) return;
    centers = slides.map((s) => s.offsetLeft + s.offsetWidth / 2);
    const stageCenter = stage.clientWidth / 2;
    startX = stageCenter - centers[0];
    endX = stageCenter - centers[centers.length - 1];
    targetX = Math.min(startX, Math.max(endX, targetX || startX));
    currentX = currentX || startX;
  };

  const progress = () => (startX === endX ? 0 : (currentX - startX) / (endX - startX));

  const paint = () => {
    raf = 0;
    if (!mq.matches) {
      slider.style.transform = '';
      wraps.forEach((w) => { w.style.transform = ''; });
      if (bar) bar.style.transform = 'scaleX(0)';
      return;
    }
    currentX += (targetX - currentX) * 0.12;
    if (Math.abs(targetX - currentX) < 0.5) currentX = targetX;
    const p = Math.min(1, Math.max(0, progress()));
    slider.style.transform = `translate3d(${currentX.toFixed(2)}px,0,0)`;
    wraps.forEach((w, i) => {
      const y = STEP * i - p * SPAN;
      w.style.transform = `translateY(${y.toFixed(3)}%) rotate(${(y / 10).toFixed(3)}deg)`;
    });
    if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
    if (currentX !== targetX || dragging) raf = requestAnimationFrame(paint);
  };

  const kick = () => { if (!raf) raf = requestAnimationFrame(paint); };

  const snapToNearest = () => {
    const stageCenter = stage.clientWidth / 2;
    let bestX = targetX;
    let bestD = Infinity;
    centers.forEach((c) => {
      const x = stageCenter - c;
      const d = Math.abs(x - targetX);
      if (d < bestD) { bestD = d; bestX = x; }
    });
    targetX = Math.min(startX, Math.max(endX, bestX));
    kick();
  };
  const scheduleSnap = () => {
    clearTimeout(snapTimer);
    snapTimer = setTimeout(snapToNearest, 140);
  };

  const stageInView = () => {
    const rect = stage.getBoundingClientRect();
    return rect.top <= 2 && rect.bottom >= window.innerHeight - 2;
  };

  // WHEEL = the "pin": while the stack is on screen, the wheel drives the carousel
  const onWheel = (e: WheelEvent) => {
    if (!mq.matches) return;
    if (!stageInView()) { lenisStart(); return; }
    const dy = e.deltaY;
    if (dy > 0) {
      if (targetX > endX + 0.5) {           // carousel not finished → consume the wheel
        e.preventDefault();
        lenisStop();
        clearTimeout(snapTimer);
        targetX = Math.min(startX, Math.max(endX, targetX - dy * WHEEL_K));
        kick();
        scheduleSnap();
      } else {
        lenisStart();                        // finished → let the page scroll down
      }
    } else if (dy < 0) {
      if (window.scrollY <= 1 && targetX < startX - 0.5) {  // at top & carousel mid-way → rewind it
        e.preventDefault();
        lenisStop();
        clearTimeout(snapTimer);
        targetX = Math.min(startX, Math.max(endX, targetX - dy * WHEEL_K));
        kick();
        scheduleSnap();
      } else {
        lenisStart();                        // otherwise normal upward scroll
      }
    }
  };

  // DRAG support (mouse + horizontal touch)
  const onPointerDown = (e: PointerEvent) => {
    if (!mq.matches || e.button !== 0) return;
    dragging = true; moved = 0; lastPointerX = e.clientX;
    stage.classList.add('is-dragging');
    lenisStop();
    kick();
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastPointerX;
    lastPointerX = e.clientX;
    moved += Math.abs(dx);
    targetX = Math.min(startX, Math.max(endX, targetX + dx));
    kick();
  };
  const onPointerUp = () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    if (moved > 6) { suppress = true; setTimeout(() => { suppress = false; }, 0); }
    scheduleSnap();
    lenisStart();
  };
  const onClickCapture = (e: MouseEvent) => { if (suppress) { e.preventDefault(); e.stopPropagation(); } };
  const onScroll = () => { if (!stageInView()) lenisStart(); };
  const onResize = () => { measure(); kick(); };

  window.addEventListener('wheel', onWheel, { passive: false, capture: true });
  stage.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  stage.addEventListener('click', onClickCapture, true);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  measure();
  currentX = startX;
  targetX = startX;
  kick();

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(snapTimer);
    window.removeEventListener('wheel', onWheel, true);
    stage.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    stage.removeEventListener('click', onClickCapture, true);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    stage.classList.remove('is-dragging');
    lenisStart();
    slider.style.transform = '';
    wraps.forEach((w) => { w.style.transform = ''; });
  };
}