export function initShrimpPulse(root: HTMLElement) {
  const heading = root.querySelector<HTMLElement>('.execution_box');
  const pulseMain = document.getElementById('shrimpPulseMain');
  const pulseSub = document.getElementById('shrimpPulseSub');
  if (!pulseMain || !pulseSub) return;

  let rafId = 0;
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

  const getProgressForElement = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const start = window.innerHeight;
    const end = -rect.height;
    return clamp((start - rect.top) / (start - end), 0, 1);
  };
  const getProgressForHeading = (h: HTMLElement) => {
    const rect = h.getBoundingClientRect();
    const vh = window.innerHeight;
    return clamp((vh * 1.05 - rect.top) / (vh * 1.05 - vh * 0.12), 0, 1);
  };

  const animate = () => {
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const progress = isMobile && heading ? getProgressForHeading(heading) : getProgressForElement(root);
    const mainTravel = isMobile ? 1050 : 1000;
    const subTravel = isMobile ? 1020 : 980;
    pulseMain.style.strokeDashoffset = String(-1000 + progress * mainTravel);
    pulseSub.style.strokeDashoffset = String(-1040 + progress * subTravel);
    const fade = progress > 0.82 ? String(1 - (progress - 0.82) / 0.18) : '1';
    pulseMain.style.opacity = fade;
    pulseSub.style.opacity = fade;
    rafId = requestAnimationFrame(animate);
  };
  animate();

  return () => cancelAnimationFrame(rafId);
}