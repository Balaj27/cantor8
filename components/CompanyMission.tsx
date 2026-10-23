'use client';
/* eslint-disable @next/next/no-img-element */
import PixelTransition from '@/components/PixelTransition';

const CARDS = [
  {
    tag: 'IP Security',
    title: 'State-Backed IP Protection',
    desc: 'Artifex Labs operates under a unique framework backed directly by the Government of South Asia. This state-level legal endorsement acts as an official safety net—guaranteeing your intellectual property is protected by certified safeguards, eliminating cross-border risk so you can build with total confidence.',
  },
  {
    tag: 'Talent Pipeline',
    title: 'Advanced Technical Pedigree',
    desc: 'We provide exclusive access to the top 0.1% of computer science minds, advanced research labs, and mathematical talent. Our partners leverage these research-grade engineers to solve their most complex, non-trivial technical challenges and accelerate product development without standard agency friction.',
  },
  {
    tag: 'Governance',
    title: ' Institutional-Grade Systems',
    desc: 'We specialize in high-stakes engineering tasks standard agencies cannot execute. From low-level system compliance to complex architecture lifecycles, we engineer bulletproof, audit-ready codebases. Our frameworks are built from the ground up to withstand rigorous technical audits and aggressive enterprise scaling.',
  },
];

export default function CompanyMission() {
  return (
    <section id="mission-section" className="black_cards">
      <div className="wrapper_about">
        <div className="about_flex">
          <div className="cards_about_heading">
            <div className="ch_heading">
              <h2 className="h2 about_spec">
               We work directly with institutions to build the systems of tomorrow
              </h2>
            </div>
            <div className="p_specific_about">
              <div>
                Our work is shaped by direct collaboration with forward-thinking enterprises, and the best fitted talent positioned to solve only the most complex real world problems.
              </div>
            </div>
          </div>

          <div className="cards_about">
            <div className="w-dyn-list">
              <div role="list" className="list_points w-dyn-items">
                {CARDS.map((c) => (
                  <div key={c.tag} role="listitem" className="point_about w-dyn-item">
                    <div className="content_point">
                      <div className="tag_white"> {c.tag}</div>
                      <div className="content_main">
                        <div className="title_point_ab">
                          <div>{c.title}</div>
                        </div>
                        <div className="desc_point_ab">
                          <div className="p_gen">{c.desc}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mission_part">
          <div className="image_left_side">
            <img
              src="/DSC07953.jpg"
              loading="lazy"
              alt="Artifex Labs mission"
              className="image"
            />
          </div>
          <div className="mission_content">
            <div className="tag_txt">
              <div className="cube_tag" />
              <div>mission</div>
            </div>
            <div className="mission_txt">
              <div>
                Our focus is to empower ambitious technology leaders by deploying engineering talent, architecting enterprise-grade systems, and establishing government backed IP security.

              </div>
            </div>
            <div className="two_sides">
              <div>
                <div className="p_gen">
                  We help category-defining companies build, scale, and own software architectures, firmware, and physical AI systems.

                </div>
              </div>
              <div>
                <div className="p_gen">
                  We connect global innovators directly to South Asia’s highest-caliber computer science minds, research labs, and mathematical talent to solve complex engineering challenges.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="transition_cubes">
        <PixelTransition
          from="#000000"
          to="#FFFFFF"
          accent="#047857"
          triggerId="mission-section"
          targetId="cta-section"
          seed={30}
        />
      </div>
    </section>
  );
}