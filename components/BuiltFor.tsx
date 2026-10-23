'use client';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initShrimpPulse } from '@/lib/effects/shrimp-pulse';
import ArrowButton from '@/components/ui/ArrowButton';
import PartnersGrid from '@/components/PartnersGrid';

const SUB_PATH = 'M-10 913H634C645.046 913 654 904.046 654 893V482.5C654 471.454 662.954 462.5 674 462.5H935C946.046 462.5 955 453.546 955 442.5V227.5C955 216.454 963.954 207.5 975 207.5H1573.5C1584.55 207.5 1593.5 216.454 1593.5 227.5V325.5C1593.5 336.546 1602.45 345.5 1613.5 345.5H1734.5C1745.55 345.5 1754.5 336.546 1754.5 325.5V20.5C1754.5 9.4543 1763.45 0.5 1774.5 0.5H2092.5';
const MAIN_PATH = 'M-40 913.5H604C615.046 913.5 624 904.546 624 893.5V483C624 471.954 632.954 463 644 463H905C916.046 463 925 454.046 925 443V228C925 216.954 933.954 208 945 208H1543.5C1554.55 208 1563.5 216.954 1563.5 228V326C1563.5 337.046 1572.45 346 1583.5 346H1704.5C1715.55 346 1724.5 337.046 1724.5 326V21C1724.5 9.9543 1733.45 1 1744.5 1H2062.5';

export default function BuiltFor() {
  const ref = useEffectBinding<HTMLDivElement>(initShrimpPulse);
  return (
    <section id="built-for" className="built_for">
      <div ref={ref} className="wrapper_general">
        <div className="box_heading">
          <div className="tagline">
            <div className="tag_txt">
              <div className="cube_tag" />
              <div>FOUNDATION</div>
            </div>
          </div>
          <div className="heading">
            <h2 className="h2">Built by the best in South Asia</h2>
          </div>
        </div>

        <div className="shrimp-flow shrimp-flow--rtl">
          <svg className="shrimp-svg shrimp-svg--sub" viewBox="0 0 1920 914" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="shrimpGradSub" x1="1926" y1="-47.4999" x2="43.5" y2="937" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset="0.5" stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={SUB_PATH} stroke="url(#shrimpGradSub)" strokeOpacity="0.15" />
            <path id="shrimpPulseSub" className="shrimp-pulse" d={SUB_PATH} stroke="white" pathLength={1000} strokeDasharray="90 910" strokeDashoffset={1040} />
          </svg>
          <svg className="shrimp-svg shrimp-svg--main" viewBox="0 0 1920 915" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="shrimpGradMain" x1="1896" y1="-46.9999" x2="13.5" y2="937.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset="0.5" stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={MAIN_PATH} stroke="url(#shrimpGradMain)" strokeOpacity="0.35" strokeWidth="1" />
            <path id="shrimpPulseMain" className="shrimp-pulse" d={MAIN_PATH} stroke="white" pathLength={1000} strokeDasharray="120 880" strokeDashoffset={1000} />
          </svg>
        </div>

        <div className="execution_box">
          <div className="content_inside">
            <div className="heading_wrap">
              <div className="md_txt">Get help from the best tech talent in South Asia</div>
            </div>
            <div className="p_wrap lines_box">
              <div className="p_gen">Artifex Labs is an initiative with a core focus to provide organisations working on frontier technology with access to the highest achieving talent from South Asia, our initiative is backed by the ministry of special initiatives and further supported with laboratory and workspace access by the National University of Sciences & Technology. Our mission is to bring South Asiai talent at the forefront by bridging the gaps in deeptech hiring globally.</div>
            </div>
            <div className="button_wrap">
              <ArrowButton href="/company" label="The Company" />
            </div>
          </div>
        </div>
      </div>

      <PartnersGrid />
    </section>
  );
}