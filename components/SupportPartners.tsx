'use client';
/* eslint-disable @next/next/no-img-element */

const CARDS = [
  {
    num: 1,
    title: 'Vetted Domain Expertise',
    desc: 'Our talent pool comes with a proven history of shipping award-winning platforms hardware development, MES data stacks, and production AI.',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a8576e1f02f7d1f540af_graphs-1.avif',
  },
  {
    num: 2,
    title: 'Flexibility in Scaling',
    desc: 'Adaptable senior team structures designed to drive critical sprint cycles, architect core systems, or own entire technical verticals',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a85eddd943da81dc22c4_graphs-2.avif',
  },
  {
    num: 3,
    title: 'Complete Vertical Ownership',
    desc: 'Our augmented engineering units are capable of taking full ownership of complex modules from initial system architecture to production deployment.',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a8625e92acff71fb0b32_graphs-3.avif',
  },
  {
    num: 4,
    title: 'Government-Backed IP Security',
    desc: ' Complete IP protection backed by government arbitration frameworks, guaranteeing security and code ownership.',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a86639fdaf7c92b4573a_graphs-4.avif',
  },
];

export default function SupportPartners() {
  return (
    <section id="support-partners" className="support_partners">
      <div className="wrapper_general">
        <div className="support_cards">
          <div className="heading_cards">
            <h2 className="h2 blue">Built to Scale Engineering Teams</h2>
          </div>
          <div className="partners_async_cards">
            <div className="w-dyn-list">
              <div role="list" className="partners_cards_flex w-dyn-items">
                {CARDS.map((c) => (
                  <div key={c.num} role="listitem" className="card_partner w-dyn-item">
                    <div className="wrapper_card">
                      <div className="number_card">
                        <div>{c.num}</div>
                      </div>
                      <div className="card_title">
                        <div>{c.title}</div>
                      </div>
                      <div className="card_desc">
                        <div className="p_gen">{c.desc}</div>
                      </div>
                    </div>
                    <div className="background_visual">
                      <img src={c.img} loading="lazy" alt={c.title} className="image" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}