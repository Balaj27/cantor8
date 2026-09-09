'use client';
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

const PARTNERS = [
  { name: 'KB Financial Group', href: 'https://www.kbfg.com/eng/index.jsp', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a4445d532431c49ee8e1033_kb.png' },
  { name: 'SK Securities', href: 'https://www.sks.co.kr/', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a4445cf8abc89a5d21e43f3_sk-securities.png' },
  { name: 'Silverlake Axis', href: 'https://silverlakeaxis.com/', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a4445c8bacee07d8397ed08_silverlake.png' },
  { name: 'Oxford', href: 'https://uk.linkedin.com/company/oxford-blockchain-society', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de83124c3b6c56184d10_8.avif' },
  { name: 'Digital Asset', href: 'https://www.digitalasset.com/', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de687c221489a2664bea_4.avif' },
  { name: 'Edena Capital', href: 'https://edenacapital.com/', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de737d401bd6037f1007_6.avif' },
  { name: 'Imperial Blockchain', href: 'https://uk.linkedin.com/company/imperial-blockchain', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de6ee40e9d8c06ec1119_5.avif' },
  { name: 'TOKU', href: 'https://www.toku.com/', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8dec1f06cbd3381643d42_7.avif' },
  { name: 'Canton Network', href: 'https://www.canton.network/', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de61ed786f381e64ddb6_3.avif' },
  { name: 'Cambridge Blockchain Society', href: 'https://cambridgeblockchain.org/', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de5c34a0d8053c2ebc0a_2.avif' },
];

export default function PartnersMain() {
  return (
    <section id="partners-main" className="partners_main">
      <div className="wrapper_general partners_spec">
        <div className="partners_cms">
          <div className="heading_cms">
            <div className="heading_partners">
              <h2 className="h2 partners_main_heading">
                Institutional<br />
                Ecosystem
              </h2>
            </div>
            <div className="p_partners_gen">
              <div className="p_gen">
                Artifex Labs collaborates with financial institutions, infrastructure providers and academic organisations to build a unified ecosystem on Canton. This network enables partners to issue, manage and transfer digital assets within a shared framework of privacy, compliance and interoperability.
              </div>
            </div>
          </div>
          <div className="partners_fs">
            <div className="cms_partners w-dyn-list">
              <div role="list" className="grid_partners_gen w-dyn-items">
                {PARTNERS.map((p) => (
                  <div key={p.name} role="listitem" className="partner_item_page w-dyn-item">
                    <Link
                      aria-label={p.name}
                      href={p.href}
                      target="_blank"
                      className="partner_link w-inline-block"
                    >
                      <div className="box_logo">
                        <div className="partner_box_logo">
                          <img
                            src={p.img}
                            loading="lazy"
                            alt={p.name}
                            className="image partners_logos"
                          />
                        </div>
                      </div>
                    </Link>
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