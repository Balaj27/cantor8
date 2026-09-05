export function initProductsCarousel(root: HTMLElement) {
  const wrapper = root.querySelector<HTMLElement>('.products_wrapper');
  const cardsBox = root.querySelector<HTMLElement>('.cms_products');
  const track = cardsBox?.querySelector<HTMLElement>('.products_list');
  const items = track ? Array.from(track.querySelectorAll<HTMLElement>('.product_item')) : [];

  if (!wrapper || !cardsBox || !track || !items.length) return;

  let currentX = 0;
  let targetX = 0;
  let startX = 0;
  let endX = 0;
  let moveX = 0;
  let raf = 0;
  let ticking = false;

  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const getAutoY = (i: number) => [0, 100, 0, -120][i % 4];

  const getCardScale = (vx: number, cardW: number, vw: number) => {
    const center = vx + cardW * 0.5;
    const fromX = vw + cardW * 0.5;
    const toX = Math.max(120, vw * 0.22);
    const t = clamp((fromX - center) / (fromX - toX), 0, 1);
    return 0.7 + 0.3 * t;
  };

  const measure = () => {
    if (!window.matchMedia('(min-width: 992px)').matches) {
      items.forEach((el) => el.style.removeProperty('transform'));
      return false;
    }
    const third = items[2] || items[items.length - 1];
    const last = items[items.length - 1];
    if (!third || !last) return false;

    const rightPad = 16;
    startX = cardsBox.clientWidth - (third.offsetLeft + third.offsetWidth) - rightPad;
    const rightInset = cardsBox.clientWidth * 0.15;
    endX = cardsBox.clientWidth - rightInset - (last.offsetLeft + last.offsetWidth);
    moveX = Math.max(1, startX - endX);
    currentX = startX;
    targetX = startX;
    return true;
  };

  const updateTargetFromScroll = () => {
    const rect = wrapper.getBoundingClientRect();
    const maxScroll = Math.max(1, wrapper.offsetHeight - window.innerHeight);
    const passed = clamp(-rect.top, 0, maxScroll);
    const progress = clamp(passed / maxScroll, 0, 1);
    targetX = startX - moveX * progress;
  };

  const render = () => {
    ticking = false;
    currentX = lerp(currentX, targetX, 0.14);
    const boxLeft = cardsBox.getBoundingClientRect().left;
    const vw = window.innerWidth;

    items.forEach((el, i) => {
      const y = getAutoY(i);
      const vx = boxLeft + el.offsetLeft + currentX;
      const s = getCardScale(vx, el.offsetWidth, vw);
      el.style.transform = `translate3d(${currentX.toFixed(2)}px,${y}px,0) scale(${s.toFixed(3)})`;
    });

    if (Math.abs(currentX - targetX) > 0.2) {
      raf = requestAnimationFrame(render);
      ticking = true;
    } else {
      raf = 0;
    }
  };

  const requestRender = () => {
    updateTargetFromScroll();
    if (!ticking) {
      ticking = true;
      raf = requestAnimationFrame(render);
    }
  };

  if (!measure()) return;
  requestRender();

  const onScroll = () => requestRender();
  window.addEventListener('scroll', onScroll, { passive: true });

  let resizeTimer: ReturnType<typeof setTimeout>;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { measure(); requestRender(); }, 200);
  };
  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  };
}