'use client';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initCtaLines } from '@/lib/effects/cta-lines';
import ArrowButton from '@/components/ui/ArrowButton';

const P1 = 'M2174.5 1146.5H1530.5C1519.45 1146.5 1510.5 1137.55 1510.5 1126.5V996C1510.5 984.954 1501.55 976 1490.5 976H1224.5C1213.45 976 1204.5 967.046 1204.5 956V741C1204.5 729.954 1195.55 721 1184.5 721H721C709.954 721 701 729.954 701 741V839C701 850.046 692.046 859 681 859H430C418.954 859 410 850.046 410 839V534C410 522.954 401.046 514 390 514H-98';
const P2 = 'M2154.5 1166.5H1510.5C1499.45 1166.5 1490.5 1157.55 1490.5 1146.5V1016C1490.5 1004.95 1481.55 996 1470.5 996H1204.5C1193.45 996 1184.5 987.046 1184.5 976V761C1184.5 749.954 1175.55 741 1164.5 741H701C689.954 741 681 749.954 681 761V859C681 870.046 672.046 879 661 879H410C398.954 879 390 870.046 390 859V554C390 542.954 381.046 534 370 534H-118';
const P3 = 'M-398 216H246C257.046 216 266 224.954 266 236V406.5C266 417.546 274.954 426.5 286 426.5H547C558.046 426.5 567 435.454 567 446.5V661.5C567 672.546 575.954 681.5 587 681.5H1185.5C1196.55 681.5 1205.5 672.546 1205.5 661.5V563.5C1205.5 552.454 1214.45 543.5 1225.5 543.5H1490.5C1501.55 543.5 1510.5 552.454 1510.5 563.5V868.5C1510.5 879.546 1519.45 888.5 1530.5 888.5H2254.5';
const P4 = 'M-378 236H266C277.046 236 286 244.954 286 256V426.5C286 437.546 294.954 446.5 306 446.5H567C578.046 446.5 587 455.454 587 466.5V681.5C587 692.546 595.954 701.5 607 701.5H1205.5C1216.55 701.5 1225.5 692.546 1225.5 681.5V583.5C1225.5 572.454 1234.45 563.5 1245.5 563.5H1510.5C1521.55 563.5 1530.5 572.454 1530.5 583.5V888.5C1530.5 899.546 1539.45 908.5 1550.5 908.5H2274.5';

export default function CtaSection() {
  const ref = useEffectBinding<HTMLElement>(initCtaLines);
  return (
    <section id="cta-section" ref={ref} className="cta_box">
      <div className="wrapper_cta">
        <div className="flex_cta">
          <div className="tagline blue">
            <div className="tag_txt"><div className="cube_tag blue" /><div>let’s work</div></div>
          </div>
          <div className="heading_cta">
            <h2 className="h2 blue">Start building your tomorrow with Artifex Labs</h2>
            <div className="button_wrap"><ArrowButton href="/contact" label="Get in Touch" blue /></div>
          </div>
        </div>

        <div className="cta-lines">
          <svg className="cta-lines-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1190" fill="none" preserveAspectRatio="xMidYMid meet">
            <defs>
              <style>{`
                .cta-lines-svg .cta-cap { font-size: 13px; letter-spacing: 0.08em; }
                @media (max-width: 991px) { .cta-lines-svg .cta-cap { font-size: 14px; } }
                @media (max-width: 767px) { .cta-lines-svg .cta-cap { font-size: 15px; } .cta-lines-svg .cta-cap--1,.cta-lines-svg .cta-cap--2,.cta-lines-svg .cta-cap--3,.cta-lines-svg .cta-cap--4 { display: none; } }
                @media (max-width: 479px) { .cta-lines-svg .cta-cap { font-size: 11px; } }
              `}</style>
              <linearGradient id="paint0" x1="3.06343" y1="883" x2="1922" y2="883.001" gradientUnits="userSpaceOnUse"><stop stopColor="#047857" stopOpacity="0"/><stop offset="0.5" stopColor="#047857"/><stop offset="1" stopColor="#047857" stopOpacity="0"/></linearGradient>
              <linearGradient id="paint1" x1="-16.9366" y1="903" x2="1902" y2="903.001" gradientUnits="userSpaceOnUse"><stop stopColor="#047857" stopOpacity="0"/><stop offset="0.5" stopColor="#047857"/><stop offset="1" stopColor="#047857" stopOpacity="0"/></linearGradient>
              <linearGradient id="paint2" x1="1917" y1="563.863" x2="4.49983" y2="563.862" gradientUnits="userSpaceOnUse"><stop stopColor="#047857" stopOpacity="0"/><stop offset="0.5" stopColor="#047857"/><stop offset="1" stopColor="#047857" stopOpacity="0"/></linearGradient>
              <linearGradient id="paint3" x1="1937" y1="583.863" x2="24.4998" y2="583.862" gradientUnits="userSpaceOnUse"><stop stopColor="#047857" stopOpacity="0"/><stop offset="0.5" stopColor="#047857"/><stop offset="1" stopColor="#047857" stopOpacity="0"/></linearGradient>
              <clipPath id="clip0"><rect width="1920" height="1190"/></clipPath>
            </defs>
            <g className="cta-base-group" clipPath="url(#clip0)">
              <path className="cta-base" d={P1} stroke="url(#paint0)" strokeWidth="1"/>
              <path className="cta-base" d={P2} stroke="url(#paint1)" strokeOpacity="0.35" strokeWidth="1"/>
              <path className="cta-base" d={P3} stroke="url(#paint2)" strokeWidth="1"/>
              <path className="cta-base" d={P4} stroke="url(#paint3)" strokeOpacity="0.35" strokeWidth="1"/>
            </g>
            <g className="cta-pulse-group" clipPath="url(#clip0)">
              <path className="cta-pulse-path" d={P1} stroke="#047857" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0"/>
              <path className="cta-pulse-path" d={P2} stroke="#047857" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0" strokeOpacity="0.9"/>
              <path className="cta-pulse-path" d={P3} stroke="#047857" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0"/>
              <path className="cta-pulse-path" d={P4} stroke="#047857" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0" strokeOpacity="0.9"/>
            </g>
            <g className="cta-captions-svg" pointerEvents="none" fill="#047857" fontFamily="Fragment Mono, ui-monospace, Menlo, monospace" fontWeight="400">
              <text className="cta-cap cta-cap--1" opacity="0" letterSpacing="0.08em" textAnchor="start" x="216" y="578">
                <tspan x="216" dy="0">SOFTWARE</tspan>
                <tspan x="216" dy="1.2em">ENGINEERING</tspan>
              </text>

              <text className="cta-cap cta-cap--2" opacity="0" letterSpacing="0.08em" textAnchor="start" x="465" y="486">
                <tspan x="465" dy="0">FIRMWARE</tspan>
                <tspan x="465" dy="1.2em">ENGINEERING</tspan>
              </text>

              <text className="cta-cap cta-cap--3" opacity="0" letterSpacing="0.08em" textAnchor="middle" x="1436" y="598">
                <tspan x="1436" dy="0">ROBOTICS</tspan>
                <tspan x="1436" dy="1.2em">ENGINEERING</tspan>
              </text>
              <text className="cta-cap cta-cap--4" opacity="0" letterSpacing="0.08em" textAnchor="middle" x="1346" y="948">EDGE AI</text>
            </g>
          </svg>
        </div>

        <div className="paragraph_last">
          <div className="p_gen blue">A unified infrastructure layer designed for institutions operating at scale. Our team works closely with partners to deliver tailored solutions built for real-world financial systems.</div>
        </div>
      </div>
    </section>
  );
}