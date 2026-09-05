import { gsap, ScrollTrigger } from '@/lib/gsap';

export function initCtaLines(root: HTMLElement) {
  const pathLen = (el: SVGPathElement) => {
    try { return el.getTotalLength(); } catch { return 0; }
  };
  let tweens: gsap.core.Animation[] = [];
  let started = false;

  const startPulseLoops = () => {
    const pulses = Array.from(root.querySelectorAll<SVGPathElement>('.cta-pulse-path'));
    pulses.forEach((p, i) => {
      const len = pathLen(p);
      if (!len) return;
      const seg = Math.max(48, len * 0.045);
      p.style.strokeDasharray = seg + ' ' + len;
      p.style.strokeDashoffset = '0';
      gsap.set(p, { opacity: 1 });
      tweens.push(gsap.to(p, { strokeDashoffset: -(len + seg), duration: 3.4 + i * 0.15, ease: 'none', repeat: -1 }));
    });
  };

  const showCaptions = () => {
    const svg = root.querySelector<SVGElement>('.cta-lines-svg');
    const caps = Array.from((svg ?? root).querySelectorAll<SVGTextElement>('.cta-cap'));
    tweens.push(gsap.to(caps, { opacity: 1, duration: 0.55, stagger: 0.1, ease: 'power2.out' }));
  };

  const runOnce = () => {
    if (started) return;
    started = true;
    const svg = root.querySelector<SVGElement>('.cta-lines-svg');
    const basePaths: SVGPathElement[] = svg ? Array.from(svg.querySelectorAll<SVGPathElement>('.cta-base')) : [];
    const instant =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 767px)').matches;

    if (instant) { showCaptions(); startPulseLoops(); return; }

    basePaths.forEach((p) => {
      const len = pathLen(p);
      if (!len) return;
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = String(len);
    });
    const tl = gsap.timeline({
      onComplete: () => {
        basePaths.forEach((p) => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; });
        showCaptions();
        startPulseLoops();
      },
    });
    tweens.push(tl);
    basePaths.forEach((p, i) => {
      const len = pathLen(p);
      if (!len) return;
      tl.to(p, { strokeDashoffset: 0, duration: 2.75, ease: 'power2.inOut' }, i * 0.18);
    });
  };

  const st = ScrollTrigger.create({ trigger: root, start: 'top 85%', once: true, onEnter: runOnce });
  if (root.getBoundingClientRect().top < window.innerHeight * 0.85) runOnce();

  return () => { st.kill(); tweens.forEach((t) => t.kill()); };
}