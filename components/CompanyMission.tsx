'use client';
/* eslint-disable @next/next/no-img-element */
import PixelTransition from '@/components/PixelTransition';

const CARDS = [
  {
    tag: 'Asset Management',
    title: 'Institutional Asset Platforms',
    desc: 'Our work sits within environments where institutions manage and structure assets across complex regulatory frameworks. We design systems that integrate with existing reporting, custody and governance processes, supporting how assets are issued, transferred and maintained without disrupting operational continuity.',
  },
  {
    tag: 'Markets',
    title: 'Trading & Market Infrastructure',
    desc: 'We operate within trading environments where execution speed, control and system behaviour are critical. The systems we build align with existing market infrastructure, supporting workflows that require precise handling of transactions, strict latency constraints and controlled data visibility.',
  },
  {
    tag: 'Operations',
    title: 'Operational Financial Systems',
    desc: 'Artifex Labs works inside large-scale financial operations, where transaction flows, internal processes and system reliability define day-to-day activity. Our infrastructure supports how organisations move value, reconcile activity and maintain consistency across multiple interconnected systems.',
  },
  {
    tag: 'Infrastructure',
    title: 'Custom Institutional Environments',
    desc: 'Every implementation is shaped by the structure of the organisation we work with. Rather than introducing standalone solutions, we design systems that integrate directly into existing workflows, adapting to operational requirements, compliance frameworks and internal architecture.',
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
                We work directly with institutions to build systems on Canton
              </h2>
            </div>
            <div className="p_specific_about">
              <div>
                Our work is shaped by direct collaboration with institutions, focusing on systems that integrate into existing workflows rather than replacing them.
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
              src="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a01cd23146b09ca18e6ba52_about_img.avif"
              loading="lazy"
              sizes="(max-width: 1800px) 100vw, 1800px"
              srcSet="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a01cd23146b09ca18e6ba52_about_img-p-500.avif 500w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a01cd23146b09ca18e6ba52_about_img-p-800.avif 800w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a01cd23146b09ca18e6ba52_about_img.avif 1800w"
              alt="Close-up of modern office building windows reflecting nearby structures with some interior lights visible."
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
                Our focus is on connecting blockchain technology with the realities of traditional financial systems, building infrastructure that is practical, scalable and designed for real-world use.
              </div>
            </div>
            <div className="two_sides">
              <div>
                <div className="p_gen">
                  We design systems that integrate into existing financial environments, supporting how institutions operate rather than replacing established workflows.
                </div>
              </div>
              <div>
                <div className="p_gen">
                  Our work prioritises control, privacy and long-term reliability, ensuring systems behave predictably within complex operational and regulatory contexts.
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