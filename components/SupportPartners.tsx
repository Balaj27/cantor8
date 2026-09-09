'use client';
/* eslint-disable @next/next/no-img-element */

const CARDS = [
  {
    num: 1,
    title: 'Institutional-Grade Infrastructure',
    desc: 'Built on Canton, enabling secure, private and compliant digital asset operations across complex financial environments.',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a8576e1f02f7d1f540af_graphs-1.avif',
  },
  {
    num: 2,
    title: 'Modular Product Architecture',
    desc: 'A composable stack of wallets, token issuance and transfer infrastructure, allowing partners to build tailored solutions without rigid constraints.',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a85eddd943da81dc22c4_graphs-2.avif',
  },
  {
    num: 3,
    title: 'Privacy & Control by Design',
    desc: 'Granular control over data visibility, execution logic and settlement flows, ensuring compliance without compromising operational flexibility.',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a8625e92acff71fb0b32_graphs-3.avif',
  },
  {
    num: 4,
    title: 'Seamless Integration Layer',
    desc: 'Designed to integrate with existing systems and workflows, enabling adoption of on-chain infrastructure without disruption to core operations.',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a00a86639fdaf7c92b4573a_graphs-4.avif',
  },
];

export default function SupportPartners() {
  return (
    <section id="support-partners" className="support_partners">
      <div className="wrapper_general">
        <div className="support_cards">
          <div className="heading_cards">
            <h2 className="h2 blue">Built to Support Partners at Scale</h2>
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