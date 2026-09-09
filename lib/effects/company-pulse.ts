export function initCompanyPulse() {
  let raf = 0;

  const animate = () => {
    const mobile = window.matchMedia('(max-width: 480px)').matches;
    const section = document.getElementById(mobile ? 'linesSvg-mobile' : 'linesSvg');
    const pulse1 = document.getElementById(mobile ? 'pulse1-mobile' : 'pulse1');
    const pulse2 = document.getElementById(mobile ? 'pulse2-mobile' : 'pulse2');

    if (section && pulse1 && pulse2) {
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight;
      const end = -rect.height;
      const speed = mobile ? 1.2 : 1;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.max(0, Math.min(1, raw * speed));
      pulse1.style.strokeDashoffset = String(1000 - progress * 1000);
      pulse2.style.strokeDashoffset = String(1040 - progress * 1000);
    }
    raf = requestAnimationFrame(animate);
  };

  animate();
  return () => cancelAnimationFrame(raf);
}