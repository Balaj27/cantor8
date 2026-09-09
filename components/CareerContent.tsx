/* eslint-disable @next/next/no-img-element */
'use client';

const POINTS = [
  {
    num: 1,
    title: 'Clarity in execution',
    desc: 'Work is structured and well-defined. Youre not navigating ambiguity without direction — priorities, context and expectations are clear, so you can focus on solving the problem instead of figuring out what the problem is.',
  },
  {
    num: 2,
    title: 'Real ownership of work',
    desc: 'You are responsible for what you build from start to finish. This includes understanding the context, making decisions, handling edge cases and ensuring that the final result works as expected in production.',
  },
  {
    num: 3,
    title: 'Work that ships and runs',
    desc: 'The systems you work on are not internal experiments. They are deployed, used and relied on. You will see how your work behaves in real environments and be responsible for maintaining that standard.',
  },
  {
    num: 4,
    title: 'Thoughtful, not rushed',
    desc: 'Deadlines exist, but speed is not the only priority. Work is expected to be correct, stable and considered. Decisions are made with an understanding of how they affect the system over time.',
  },
  {
    num: 5,
    title: 'Built for integration',
    desc: 'Nothing exists in isolation. Every component needs to connect with other systems, teams and workflows. You will spend time thinking about how things interact, not just how they function on their own.',
  },
];

export default function CareerContent() {
  return (
    <>
      <div className="fs_image">
        <img
          src="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ec8bf66e0884ebe96385_fs-career.avif"
          loading="lazy"
          sizes="(max-width: 3840px) 100vw, 3840px"
          srcSet="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ec8bf66e0884ebe96385_fs-career-p-500.avif 500w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ec8bf66e0884ebe96385_fs-career-p-800.avif 800w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ec8bf66e0884ebe96385_fs-career-p-1080.avif 1080w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ec8bf66e0884ebe96385_fs-career-p-1600.avif 1600w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ec8bf66e0884ebe96385_fs-career.avif 3840w"
          alt="Open office space with multiple rows of desks where young people work on laptops."
          className="image gen_arrow"
        />
      </div>

      <section>
        <div className="wrapper_general people_car">
          <div className="flex_people">
            <div className="h_people">
              <h2 className="h2 blue people_spec">
                We build with people<br />
                who understand systems.
              </h2>
            </div>
            <div className="p_double">
              <div className="p_double_gap">
                <div className="p_gen blue">
                  We're building infrastructure on Canton designed for real-world financial use, with a focus on clarity, control and long-term reliability. The work is shaped by attention to detail and a thoughtful approach to how systems are structured and used.
                </div>
                <div className="p_gen blue">
                  We work closely, with a strong sense of ownership and responsibility across everything we build. We value people who think carefully, move with intention and want to contribute to systems that are designed to last.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="wrapper_general people_car">
          <div className="heading_means">
            <h1 className="h2 blue">
              What it means<br />
              to work here
            </h1>
          </div>
          <div className="flex_people_work">
            <div className="image_left">
              <img
                src="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ee5dba94eeb3f104a6f4_career_points.avif"
                loading="lazy"
                sizes="(max-width: 2130px) 100vw, 2130px"
                srcSet="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ee5dba94eeb3f104a6f4_career_points-p-500.avif 500w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ee5dba94eeb3f104a6f4_career_points-p-800.avif 800w, https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a00ee5dba94eeb3f104a6f4_career_points.avif 2130w"
                alt="Black and white photo of people in business attire walking and standing near a modern building with glass and metal panels."
                className="image"
              />
            </div>
            <div className="cms_points">
              <div className="points_sticky">
                <div className="w-dyn-list">
                  <div role="list" className="points_list w-dyn-items">
                    {POINTS.map((p) => (
                      <div key={p.num} role="listitem" className="point_item w-dyn-item">
                        <div className="flex_point">
                          <div className="point_number">
                            <div>{p.num}</div>
                          </div>
                          <div className="points_content">
                            <div className="title_point">{p.title}</div>
                            <div className="desc_point">{p.desc}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}