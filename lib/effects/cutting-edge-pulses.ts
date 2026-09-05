export function initCuttingEdgePulses(root: HTMLElement) {
  const SCROLL_STRETCH = 6.0;
  const SCROLL_SLOW_PAD = 1200;
  const MOTION_DELAY = 0.15;
  const PULSE_EDGE = 0.25;

  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
  const edgeK = () => Math.min(PULSE_EDGE, 0.499);
  const motionProg = (prog: number) => {
    if (MOTION_DELAY <= 0) return prog;
    return clamp((prog - MOTION_DELAY) / (1 - MOTION_DELAY), 0, 1);
  };

  const getProgressForElement = (el: Element) => {
    const rect = el.getBoundingClientRect();
    const h = Math.max(1, rect.height || 1);
    const start = window.innerHeight;
    const end = -(h * SCROLL_STRETCH + SCROLL_SLOW_PAD);
    return clamp((start - rect.top) / (start - end), 0, 1);
  };

  const getProgressForHeading = (heading: Element) => {
    const rect = heading.getBoundingClientRect();
    const vh = window.innerHeight;
    return clamp((vh * 1.05 - rect.top) / (vh * 1.05 - vh * 0.12), 0, 1);
  };

  const dashP = (progress: number, dashDir: number) => (dashDir === -1 ? 1 - progress : progress);
  const pulseOpacityFromP = (p: number, dashDir: number) => {
    const k = edgeK();
    if (dashDir === 1) {
      if (p < k) return clamp(p / k, 0, 1);
      if (p > 1 - k) return clamp((1 - p) / k, 0, 1);
      return 1;
    }
    if (p > 1 - k) return clamp((1 - p) / k, 0, 1);
    if (p < k) return clamp(p / k, 0, 1);
    return 1;
  };

  const wrapTop = root.querySelector<HTMLElement>('.flow2-wrap:not(.flow2-wrap--bottom)');
  const wrapBottom = root.querySelector<HTMLElement>('.flow2-wrap.flow2-wrap--bottom');
  const topSvg = wrapTop?.querySelector<SVGElement>('svg.c8-flow.c8-flow--top');
  const bottomSvg = wrapBottom?.querySelector<SVGElement>('svg.c8-flow.c8-flow--bottom');
  const heading = root.querySelector<HTMLElement>('.heading_cutting');

  const topMain = topSvg?.querySelector<SVGPathElement>('#c8pulseTopMain');
  const topSub = topSvg?.querySelector<SVGPathElement>('#c8pulseTopSub');
  const botMain = bottomSvg?.querySelector<SVGPathElement>('#c8pulseBottomMain');
  const botSub = bottomSvg?.querySelector<SVGPathElement>('#c8pulseBottomSub');

  if ((!topMain || !topSub) && (!botMain || !botSub)) return;

  let rafId = 0;
  const animate = () => {
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const mainOffsetStart = 1000;
    const subOffsetStart = 1040;
    const mainTravel = isMobile ? 1050 : 1000;
    const subTravel = isMobile ? 1020 : 980;

    if (topMain && topSub) {
      const rootTop: Element = wrapTop || topSvg || root;
      const progTop = isMobile && heading ? getProgressForHeading(heading) : getProgressForElement(rootTop);
      const mTop = motionProg(progTop);
      const pTop = dashP(mTop, 1);
      const fadeTop = pulseOpacityFromP(pTop, 1);
      topMain.style.strokeDashoffset = String(-mainOffsetStart + pTop * mainTravel);
      topSub.style.strokeDashoffset = String(-subOffsetStart + pTop * subTravel);
      topMain.style.opacity = String(fadeTop);
      topSub.style.opacity = String(fadeTop);
    }

    if (botMain && botSub) {
      const rootBot: Element = wrapBottom || bottomSvg || root;
      const progBot = isMobile && heading ? getProgressForHeading(heading) : getProgressForElement(rootBot);
      const mBot = motionProg(progBot);
      const pBot = dashP(mBot, -1);
      const fadeBot = pulseOpacityFromP(pBot, -1);
      botMain.style.strokeDashoffset = String(-mainOffsetStart + pBot * mainTravel);
      botSub.style.strokeDashoffset = String(-subOffsetStart + pBot * subTravel);
      botMain.style.opacity = String(fadeBot);
      botSub.style.opacity = String(fadeBot);
    }

    rafId = requestAnimationFrame(animate);
  };

  animate();
  return () => cancelAnimationFrame(rafId);
}