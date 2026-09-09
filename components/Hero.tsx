// components/Hero.tsx
'use client';

import { useEffect, useRef } from 'react';

/*
  6 cursor-driven circuit lines, each rendered as a PAIR (main + offset twin):
  0 — LEFT   : vertical circuit, follows cursor Y
  1 — RIGHT↑ : upper-right circuit, darts outward with cursor X (fast)
  2 — RIGHT↓ : lower-right circuit, drifts inward against cursor X (slow)
  3 — CENTER-TOP: horizontal dart across top, follows X with medium speed
  4 — CENTER-BOTTOM: diagonal sweep from bottom-left, follows Y inverted
  5 — LEFT-MID: small zigzag on far left, follows X with fast lerp
  Twins share the same motion but use a slightly different dash travel,
  exactly like the BuiltFor main/sub line pairs.
*/
const PAIRS = [
  {
    d: 'M140 -40 V160 C140 171.046 148.954 180 160 180 H300 C311.046 180 320 188.954 320 200 V400 C320 411.046 311.046 420 300 420 H180 C168.954 420 160 428.954 160 440 V680 C160 691.046 168.954 700 180 700 H320 C331.046 700 340 708.954 340 720 V955',
    axis: 'y',
    invert: false,
    lerp: 0.1,
    twin: [30, 0],
  },
  {
    d: 'M1980 180 H1560 C1548.95 180 1540 188.954 1540 200 V320 C1540 331.046 1531.05 340 1520 340 H1300 C1288.95 340 1280 348.954 1280 360 V430',
    axis: 'x',
    invert: true,
    lerp: 0.16,
    twin: [0, 30],
  },
  {
    d: 'M1980 700 H1640 C1628.95 700 1620 691.046 1620 680 V560 C1620 548.954 1611.05 540 1600 540 H1360 C1348.95 540 1340 531.046 1340 520 V470',
    axis: 'x',
    invert: false,
    lerp: 0.05,
    twin: [0, -30],
  },
  // NEW: Center-top horizontal dart
  {
    d: 'M600 120 H780 C791.046 120 800 128.954 800 140 V200 C800 211.046 808.954 220 820 220 H1100 C1111.05 220 1120 211.046 1120 200 V160 C1120 148.954 1128.95 140 1140 140 H1320',
    axis: 'x',
    invert: false,
    lerp: 0.12,
    twin: [0, 20],
  },
  // NEW: Center-bottom diagonal sweep
  {
    d: 'M400 900 V780 C400 768.954 408.954 760 420 760 H540 C551.046 760 560 751.046 560 740 V660 C560 648.954 568.954 640 580 640 H700',
    axis: 'y',
    invert: true,
    lerp: 0.08,
    twin: [25, 0],
  },
  // NEW: Far-left zigzag
  {
    d: 'M60 300 V380 C60 391.046 68.9543 400 80 400 H160 C171.046 400 180 408.954 180 420 V500 C180 511.046 171.046 520 160 520 H100 C88.9543 520 80 528.954 80 540 V600',
    axis: 'x',
    invert: false,
    lerp: 0.18,
    twin: [15, 15],
  },
];

export default function Hero() {
  const refs = useRef<(SVGPathElement | null)[]>(Array(PAIRS.length * 2).fill(null));
  const state = useRef({
    tx: 0.5,
    ty: 0.5,
    c: Array(PAIRS.length).fill(0.5),
    active: false,
    raf: 0,
  });

  useEffect(() => {
    const st = state.current;

    const render = () => {
      const vis = st.active ? 1 : 0;
      PAIRS.forEach((pair, i) => {
        const target = pair.axis === 'y' ? st.ty : st.tx;
        st.c[i] += (target - st.c[i]) * pair.lerp;
        const q = pair.invert ? 1 - st.c[i] : st.c[i];

        const main = refs.current[i * 2];
        const sub = refs.current[i * 2 + 1];
        if (main) {
          main.style.strokeDashoffset = String(-q * 1000);
          main.style.opacity = String(0.95 * vis);
        }
        if (sub) {
          sub.style.strokeDashoffset = String(-1040 + q * 980);
          sub.style.opacity = String(0.6 * vis);
        }
      });
      st.raf = requestAnimationFrame(render);
    };
    st.raf = requestAnimationFrame(render);

    const onMove = (e: MouseEvent) => {
      st.active = true;
      st.tx = Math.min(1, Math.max(0, e.clientX / window.innerWidth));
      st.ty = Math.min(1, Math.max(0, e.clientY / window.innerHeight));
    };
    window.addEventListener('mousemove', onMove);

    return () => {
      cancelAnimationFrame(st.raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero__content">
        <div className="hero__text-wrapper">
          <h1 className="hero__title">
            Enterprise-Grade
            <br />
            Infrastructure on Canton
          </h1>
          <a href="/contact" className="button hero__button">
            Get in Touch
            <span className="button__arrow">→</span>
          </a>
        </div>
        
      </div>

      <div className="hero__svg-wrapper">
        <svg
          className="hero__lines-svg"
          viewBox="0 0 1920 915"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          {PAIRS.map((pair, i) => (
            <g key={i}>
              {/* MAIN line — long bright dash, thicker stroke */}
              <path
                ref={(el) => { refs.current[i * 2] = el; }}
                className="hero__pulse-line"
                d={pair.d}
                stroke="white"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1000}
                strokeDasharray="340 660"
                strokeDashoffset="1000"
                style={{ opacity: 0 }}
              />
              {/* TWIN line — offset copy, dimmer, slightly different travel */}
              <path
                ref={(el) => { refs.current[i * 2 + 1] = el; }}
                className="hero__pulse-line"
                d={pair.d}
                transform={`translate(${pair.twin[0]}, ${pair.twin[1]})`}
                stroke="white"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1000}
                strokeDasharray="260 740"
                strokeDashoffset="1040"
                style={{ opacity: 0 }}
              />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}