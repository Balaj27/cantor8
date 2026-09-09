'use client';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initCompanyPulse } from '@/lib/effects/company-pulse';

export default function CompanyHero() {
  const ref = useEffectBinding<HTMLDivElement>(() => initCompanyPulse());

  return (
    <main className="hero_about" ref={ref}>
      <div className="wrapper_gen about_hero">
        <div className="about_flex">
          <div>
            <h1 className="h1 about_spec">Artifex Labs</h1>
          </div>
          <div className="part_right">
            <div className="md_ch">
              <div className="md_txt_about">
                Working at the intersection of financial systems and blockchain infrastructure.
              </div>
            </div>
          </div>
        </div>

        <div className="about_cantor">
          <div className="right_gap">
            <div className="box_about">
              <div className="ch_about">
                <h2 className="h2 small_heading">
                  What Artifex Labs<br />
                  is built on
                </h2>
              </div>
              <div className="p_about_ch">
                <div className="p_gen">
                  Artifex Labs was founded by a team of engineers, founders and researchers with experience across financial systems, blockchain infrastructure and applied cryptography.{' '}
                </div>
              </div>
              <div className="p_about_ch">
                <div className="p_gen">
                  The team combines technical depth with a practical understanding of how institutions operate, focusing on building systems that are structured, compliant and designed for real-world use.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="svg_graphs_about">
        <div className="graphs_about all w-embed">
          <svg id="linesSvg" width="100%" height="100%" viewBox="0 0 1920 1690" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="paint0" x1="1998.09" y1="212.665" x2="424.901" y2="680.1" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset="0.5" stopColor="white" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
              <linearGradient id="paint1" x1="2018.09" y1="192.665" x2="444.901" y2="660.1" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset="0.498298" stopColor="white" />
                <stop offset="0.857298" stopColor="white" stopOpacity="0.78" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
              <clipPath id="clip0">
                <rect width="1920" height="1690" fill="white" />
              </clipPath>
            </defs>
            <g clipPath="url(#clip0)">
              <path id="baseLine1" d="M2117 273H1218.5C1207.45 273 1198.5 281.954 1198.5 293V368.5C1198.5 379.546 1189.55 388.5 1178.5 388.5H830C818.954 388.5 810 397.454 810 408.5V762.5C810 773.546 801.046 782.5 790 782.5H635.5C624.454 782.5 615.5 791.454 615.5 802.5V1690" stroke="url(#paint0)" strokeOpacity="0.35" />
              <path id="baseLine2" d="M2137 253H1238.5C1227.45 253 1218.5 261.954 1218.5 273V348.5C1218.5 359.546 1209.55 368.5 1198.5 368.5H850C838.954 368.5 830 377.454 830 388.5V742.5C830 753.546 821.046 762.5 810 762.5H655.5C644.454 762.5 635.5 771.454 635.5 782.5V1690" stroke="url(#paint1)" strokeOpacity="0.15" />
              <path id="pulse1" d="M2117 273H1218.5C1207.45 273 1198.5 281.954 1198.5 293V368.5C1198.5 379.546 1189.55 388.5 1178.5 388.5H830C818.954 388.5 810 397.454 810 408.5V762.5C810 773.546 801.046 782.5 790 782.5H635.5C624.454 782.5 615.5 791.454 615.5 802.5V1690" stroke="white" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.9" strokeDasharray="90 910" strokeDashoffset="1000" pathLength={1000} pointerEvents="none" />
              <path id="pulse2" d="M2137 253H1238.5C1227.45 253 1218.5 261.954 1218.5 273V348.5C1218.5 359.546 1209.55 368.5 1198.5 368.5H850C838.954 368.5 830 377.454 830 388.5V742.5C830 753.546 821.046 762.5 810 762.5H655.5C644.454 762.5 635.5 771.454 635.5 782.5V1690" stroke="white" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.55" strokeDasharray="70 930" strokeDashoffset="1040" pathLength={1000} pointerEvents="none" />
            </g>
          </svg>
        </div>

        <div className="graphs_mobile w-embed">
          <svg id="linesSvg-mobile" width="100%" height="100%" viewBox="0 0 393 1177" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="paint0-mobile" x1="973.404" y1="85.1274" x2="-113.709" y2="408.136" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset="0.5" stopColor="white" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
              <linearGradient id="paint1-mobile" x1="987.225" y1="71.3069" x2="-99.8883" y2="394.316" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset="0.498298" stopColor="white" />
                <stop offset="0.857298" stopColor="white" stopOpacity="0.78" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
              <clipPath id="clip0-mobile">
                <rect width="393" height="1177" fill="white" />
              </clipPath>
            </defs>
            <g clipPath="url(#clip0-mobile)">
              <path id="baseLine1-mobile" d="M1055.57 126.82H434.687C427.054 126.82 420.866 133.008 420.866 140.641V192.813C420.866 200.446 414.679 206.634 407.046 206.634H166.224C158.592 206.634 152.404 212.821 152.404 220.454V465.076C152.404 472.709 146.216 478.897 138.584 478.897H31.8205C24.1876 478.897 18 485.084 18 492.717V1176" stroke="url(#paint0-mobile)" strokeOpacity="0.35" strokeWidth="0.691023" />
              <path id="baseLine2-mobile" d="M1069.39 113H448.507C440.874 113 434.687 119.188 434.687 126.82V178.993C434.687 186.626 428.499 192.813 420.866 192.813H180.045C172.412 192.813 166.224 199.001 166.224 206.634V451.256C166.224 458.889 160.037 465.076 152.404 465.076H45.6408C38.0079 465.076 31.8203 471.264 31.8203 478.897V1177" stroke="url(#paint1-mobile)" strokeOpacity="0.15" strokeWidth="0.691023" />
              <path id="pulse1-mobile" d="M1055.57 126.82H434.687C427.054 126.82 420.866 133.008 420.866 140.641V192.813C420.866 200.446 414.679 206.634 407.046 206.634H166.224C158.592 206.634 152.404 212.821 152.404 220.454V465.076C152.404 472.709 146.216 478.897 138.584 478.897H31.8205C24.1876 478.897 18 485.084 18 492.717V1176" stroke="white" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.9" strokeDasharray="90 910" strokeDashoffset="1000" pathLength={1000} pointerEvents="none" />
              <path id="pulse2-mobile" d="M1069.39 113H448.507C440.874 113 434.687 119.188 434.687 126.82V178.993C434.687 186.626 428.499 192.813 420.866 192.813H180.045C172.412 192.813 166.224 199.001 166.224 206.634V451.256C166.224 458.889 160.037 465.076 152.404 465.076H45.6408C38.0079 465.076 31.8203 471.264 31.8203 478.897V1177" stroke="white" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.55" strokeDasharray="70 930" strokeDashoffset="1040" pathLength={1000} pointerEvents="none" />
            </g>
          </svg>
        </div>
      </div>
    </main>
  );
}