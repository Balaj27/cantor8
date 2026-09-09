'use client';

export default function CareerHero() {
  return (
    <section className="hero_career" data-section="light">
      <div className="wrapper_hero careers_spec">
        <div className="career_heading">
          <div className="h1_middle">
            <h1 className="h1 blue bigger">
              Starts with People.<br />
              Ends with Infrastructure.
            </h1>
          </div>
          <div className="button_wrap">
            <a href="#positions" className="button blue w-inline-block">
              <div className="flex_button_general">
                <div>
                  <span className="line-inner" data-text="See Opportunities">
                    See Opportunities
                  </span>
                </div>
                <div className="arrow_button white">
                  <div className="arrow_icon blue" />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="svg_bottom">
        <div className="svg_graphs w-embed">
          <svg
            className="cta-lines-svg"
            width="100%"
            height="100%"
            viewBox="0 0 1920 359"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <g clipPath="url(#clip0_374_845)">
              <path
                d="M-92 0.5H336.5C347.546 0.5 356.5 9.45431 356.5 20.5V134.5C356.5 145.546 365.454 154.5 376.5 154.5H901.5C912.546 154.5 921.5 163.454 921.5 174.5V465"
                stroke="url(#paint0_linear_374_845)"
              />
              <path
                d="M-72 15.5H356.5C367.546 15.5 376.5 24.4543 376.5 35.5V149.5C376.5 160.546 385.454 169.5 396.5 169.5H921.5C932.546 169.5 941.5 178.454 941.5 189.5V480"
                stroke="url(#paint1_linear_374_845)"
                strokeOpacity="0.35"
              />
              <path
                d="M2012.5 0H1584C1572.95 0 1564 8.95431 1564 20V134C1564 145.046 1555.05 154 1544 154H1019C1007.95 154 999 162.954 999 174V464.5"
                stroke="url(#paint2_linear_374_845)"
              />
              <path
                d="M1992.5 15H1564C1552.95 15 1544 23.9543 1544 35V149C1544 160.046 1535.05 169 1524 169H999C987.954 169 979 177.954 979 189V479.5"
                stroke="url(#paint3_linear_374_845)"
                strokeOpacity="0.35"
              />
              <path
                className="corner-line-pulse"
                pathLength="1"
                d="M-92 0.5H336.5C347.546 0.5 356.5 9.45431 356.5 20.5V134.5C356.5 145.546 365.454 154.5 376.5 154.5H901.5C912.546 154.5 921.5 163.454 921.5 174.5V465"
              />
              <path
                className="corner-line-pulse"
                pathLength="1"
                d="M-72 15.5H356.5C367.546 15.5 376.5 24.4543 376.5 35.5V149.5C376.5 160.546 385.454 169.5 396.5 169.5H921.5C932.546 169.5 941.5 178.454 941.5 189.5V480"
              />
              <path
                className="corner-line-pulse"
                pathLength="1"
                d="M2012.5 0H1584C1572.95 0 1564 8.95431 1564 20V134C1564 145.046 1555.05 154 1544 154H1019C1007.95 154 999 162.954 999 174V464.5"
              />
              <path
                className="corner-line-pulse"
                pathLength="1"
                d="M1992.5 15H1564C1552.95 15 1544 23.9543 1544 35V149C1544 160.046 1535.05 169 1524 169H999C987.954 169 979 177.954 979 189V479.5"
              />
            </g>
            <defs>
              <linearGradient
                id="paint0_linear_374_845"
                x1="427.168"
                y1="340.5"
                x2="427.168"
                y2="-31"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#047857" stopOpacity="0" />
                <stop offset="0.5" stopColor="#047857" />
                <stop offset="1" stopColor="#047857" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_374_845"
                x1="447.168"
                y1="342"
                x2="447.168"
                y2="3"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#047857" stopOpacity="0" />
                <stop offset="0.5" stopColor="#047857" />
                <stop offset="1" stopColor="#047857" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="paint2_linear_374_845"
                x1="1493.33"
                y1="-31"
                x2="1493.33"
                y2="337.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#047857" stopOpacity="0" />
                <stop offset="0.5" stopColor="#047857" />
                <stop offset="1" stopColor="#047857" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="paint3_linear_374_845"
                x1="1473.33"
                y1="15"
                x2="1473.33"
                y2="337.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#047857" stopOpacity="0" />
                <stop offset="0.5" stopColor="#047857" />
                <stop offset="1" stopColor="#047857" stopOpacity="0" />
              </linearGradient>
              <clipPath id="clip0_374_845">
                <rect width="1920" height="359" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="dots_decs">
          <div className="cube_career" />
          <div className="cube_career" />
        </div>
      </div>
    </section>
  );
}