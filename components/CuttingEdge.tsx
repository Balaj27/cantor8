'use client';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initCuttingEdgePulses } from '@/lib/effects/cutting-edge-pulses';
import PixelTransition from '@/components/PixelTransition';

export default function CuttingEdge() {
     const ref = useEffectBinding<HTMLDivElement>(initCuttingEdgePulses);
  return (
    <section id="cutting-edge" className="cutting_edge">
         <PixelTransition from="#151515" to="#044AB3" triggerId="products" targetId="cutting-edge" seed={1} />
      <div ref={ref} className="wrapper_general cutting_edge_wrap">
        <div className="heading_cutting">
          <h2 className="h2">At the cutting-edge <br/>of Institutional Workflows</h2>
        </div>

        <div className="flow2-wrap">
          <div className="svg_flow w-embed">
            <svg className="c8-flow c8-flow--top" width="100%" viewBox="0 0 1919 960" fill="none" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="c8gradTopMain" x1="74.5" y1="-16.9999" x2="1957" y2="967.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white" stopOpacity="0"/>
                  <stop offset="0.5" stopColor="white"/>
                  <stop offset="1" stopColor="white" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="c8gradTopSub" x1="101.5" y1="-33.9999" x2="1984" y2="950.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white" stopOpacity="0"/>
                  <stop offset="0.5" stopColor="white"/>
                  <stop offset="1" stopColor="white" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path id="c8flowTopMain" d="M2010.5 943.5H1366.5C1355.45 943.5 1346.5 934.546 1346.5 923.5V513C1346.5 501.954 1337.55 493 1326.5 493H1065.5C1054.45 493 1045.5 484.046 1045.5 473V258C1045.5 246.954 1036.55 238 1025.5 238H427C415.954 238 407 246.954 407 258V356C407 367.046 398.046 376 387 376H266C254.954 376 246 367.046 246 356V51C246 39.9543 237.046 31 226 31H-92" stroke="url(#c8gradTopMain)" strokeOpacity="0.35" strokeWidth="1"/>
              <path id="c8flowTopSub" d="M2037.5 926.5H1393.5C1382.45 926.5 1373.5 917.546 1373.5 906.5V496C1373.5 484.954 1364.55 476 1353.5 476H1092.5C1081.45 476 1072.5 467.046 1072.5 456V241C1072.5 229.954 1063.55 221 1052.5 221H454C442.954 221 434 229.954 434 241V339C434 350.046 425.046 359 414 359H293C281.954 359 273 350.046 273 339V34C273 22.9543 264.046 14 253 14H-65" stroke="url(#c8gradTopSub)" strokeOpacity="0.15"/>
              <path id="c8pulseTopMain" className="c8-flow-pulse" d="M2010.5 943.5H1366.5C1355.45 943.5 1346.5 934.546 1346.5 923.5V513C1346.5 501.954 1337.55 493 1326.5 493H1065.5C1054.45 493 1045.5 484.046 1045.5 473V258C1045.5 246.954 1036.55 238 1025.5 238H427C415.954 238 407 246.954 407 258V356C407 367.046 398.046 376 387 376H266C254.954 376 246 367.046 246 356V51C246 39.9543 237.046 31 226 31H-92" stroke="white" fill="none" pathLength={1000} strokeDasharray="120 880" strokeDashoffset={1000} strokeWidth="0.5"/>
              <path id="c8pulseTopSub" className="c8-flow-pulse" d="M2037.5 926.5H1393.5C1382.45 926.5 1373.5 917.546 1373.5 906.5V496C1373.5 484.954 1364.55 476 1353.5 476H1092.5C1081.45 476 1072.5 467.046 1072.5 456V241C1072.5 229.954 1063.55 221 1052.5 221H454C442.954 221 434 229.954 434 241V339C434 350.046 425.046 359 414 359H293C281.954 359 273 350.046 273 339V34C273 22.9543 264.046 14 253 14H-65" stroke="white" fill="none" pathLength={1000} strokeDasharray="90 910" strokeDashoffset={1040} strokeWidth="0.5"/>
            </svg>
          </div>
        </div>

        <div className="content_ed">
          <div className="box_align is-first">
            <div className="content_box">
              <div className="cube_tag"/>
              <div className="flex_content">
                <div><div className="txt_title">Tokenised Assets</div></div>
                <div className="p_ch"><div className="p_gen smaller">Issuance and lifecycle management of digital securities and real-world assets with embedded compliance, permissions and control at the smart contract level. Designed to support complex ownership structures, transfers and regulatory requirements across jurisdictions.</div></div>
              </div>
            </div>
          </div>
          <div className="box_align is-second">
            <div className="content_box">
              <div className="cube_tag"/>
              <div className="flex_content">
                <div><div className="txt_title">Treasury Operations</div></div>
                <div className="p_ch"><div className="p_gen smaller">Secure and private movement of funds across internal systems, counterparties and jurisdictions. Enables institutions to manage liquidity, settlements and treasury flows with full control over visibility, execution and reporting.</div></div>
              </div>
            </div>
          </div>
          <div className="box_align is-third">
            <div className="content_box">
              <div className="cube_tag"/>
              <div className="flex_content">
                <div><div className="txt_title">Payments & Payroll</div></div>
                <div className="p_ch"><div className="p_gen smaller">Automated distribution of digital assets across employees, partners and global entities. Supports recurring payments, permissioned access and configurable workflows tailored to institutional operations.</div></div>
              </div>
            </div>
          </div>
          <div className="box_align is-fourth">
            <div className="content_box">
              <div className="cube_tag"/>
              <div className="flex_content">
                <div><div className="txt_title">Trading & Settlement</div></div>
                <div className="p_ch"><div className="p_gen smaller">High-performance infrastructure for asset exchange, execution and final settlement. Designed to handle high-volume workflows with deterministic execution, auditability and integration into existing trading environments.</div></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flow2-wrap flow2-wrap--bottom">
          <div className="svg_flow w-embed">
            <svg className="c8-flow c8-flow--bottom" width="100%" viewBox="0 0 1919 933" fill="none" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="c8gradBottomMain" x1="74.5" y1="980.5" x2="1957" y2="-4.00009" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white" stopOpacity="0"/>
                  <stop offset="0.5" stopColor="white"/>
                  <stop offset="1" stopColor="white" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="c8gradBottomSub" x1="47.5" y1="997.5" x2="1930" y2="12.9999" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white" stopOpacity="0"/>
                  <stop offset="0.5" stopColor="white"/>
                  <stop offset="1" stopColor="white" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path id="c8flowBottomMain" d="M2010.5 20H1366.5C1355.45 20 1346.5 28.9543 1346.5 40V450.5C1346.5 461.546 1337.55 470.5 1326.5 470.5H1065.5C1054.45 470.5 1045.5 479.454 1045.5 490.5V705.5C1045.5 716.546 1036.55 725.5 1025.5 725.5H427C415.954 725.5 407 716.546 407 705.5V607.5C407 596.454 398.046 587.5 387 587.5H266C254.954 587.5 246 596.454 246 607.5V912.5C246 923.546 237.046 932.5 226 932.5H-92" stroke="url(#c8gradBottomMain)" strokeOpacity="0.35" strokeWidth="1"/>
              <path id="c8flowBottomSub" d="M1983.5 37H1339.5C1328.45 37 1319.5 45.9543 1319.5 57V467.5C1319.5 478.546 1310.55 487.5 1299.5 487.5H1038.5C1027.45 487.5 1018.5 496.454 1018.5 507.5V722.5C1018.5 733.546 1009.55 742.5 998.5 742.5H400C388.954 742.5 380 733.546 380 722.5V624.5C380 613.454 371.046 604.5 360 604.5H239C227.954 604.5 219 613.454 219 624.5V929.5C219 940.546 210.046 949.5 199 949.5H-119" stroke="url(#c8gradBottomSub)" strokeOpacity="0.15"/>
              <path id="c8pulseBottomMain" className="c8-flow-pulse" d="M2010.5 20H1366.5C1355.45 20 1346.5 28.9543 1346.5 40V450.5C1346.5 461.546 1337.55 470.5 1326.5 470.5H1065.5C1054.45 470.5 1045.5 479.454 1045.5 490.5V705.5C1045.5 716.546 1036.55 725.5 1025.5 725.5H427C415.954 725.5 407 716.546 407 705.5V607.5C407 596.454 398.046 587.5 387 587.5H266C254.954 587.5 246 596.454 246 607.5V912.5C246 923.546 237.046 932.5 226 932.5H-92" stroke="white" fill="none" pathLength={1000} strokeDasharray="120 880" strokeDashoffset={1000} strokeWidth="0.5"/>
              <path id="c8pulseBottomSub" className="c8-flow-pulse" d="M1983.5 37H1339.5C1328.45 37 1319.5 45.9543 1319.5 57V467.5C1319.5 478.546 1310.55 487.5 1299.5 487.5H1038.5C1027.45 487.5 1018.5 496.454 1018.5 507.5V722.5C1018.5 733.546 1009.55 742.5 998.5 742.5H400C388.954 742.5 380 733.546 380 722.5V624.5C380 613.454 371.046 604.5 360 604.5H239C227.954 604.5 219 613.454 219 624.5V929.5C219 940.546 210.046 949.5 199 949.5H-119" stroke="white" fill="none" pathLength={1000} strokeDasharray="90 910" strokeDashoffset={1040} strokeWidth="0.5"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}