/* eslint-disable @next/next/no-img-element */
'use client';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initPartnersGrid } from '@/lib/effects/partners-grid';

const PARTNERS = [
  { href: 'https://cambridgeblockchain.org/', alt: 'Cambridge Blockchain Society', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de5c34a0d8053c2ebc0a_2.avif' },
  { href: 'https://www.canton.network/', alt: 'Canton Network', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de61ed786f381e64ddb6_3.avif' },
  { href: 'https://www.toku.com/', alt: 'TOKU', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8dec1f06cbd3381643d42_7.avif' },
  { href: 'https://uk.linkedin.com/company/imperial-blockchain', alt: 'Imperial Blockchain', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de6ee40e9d8c06ec1119_5.avif' },
  { href: 'https://edenacapital.com/', alt: 'Edena Capital', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de737d401bd6037f1007_6.avif' },
  { href: 'https://www.digitalasset.com/', alt: 'Digital Asset', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de687c221489a2664bea_4.avif' },
  { href: 'https://uk.linkedin.com/company/oxford-blockchain-society', alt: 'Oxford', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8de83124c3b6c56184d10_8.avif' },
  { href: 'https://silverlakeaxis.com/', alt: 'Silverlake Axis', src: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a4445c8bacee07d8397ed08_silverlake.png' },
];

export default function PartnersGrid() {
  const ref = useEffectBinding<HTMLDivElement>(initPartnersGrid);
  return (
    <div ref={ref} className="wrapper_general">
      <div className="partners">
        <h2 className="h2 small">Trusted by<br />industry leaders</h2>
        <div className="middle_p">
          <div className="p_gen">Our partnerships extend beyond research. We actively support open-source development, fund innovation initiatives and host lectures, hackathons and events designed to connect technical talent with real-world financial challenges. This approach ensures that the systems we build are grounded in both academic rigour and operational reality.</div>
        </div>
      </div>
      <div className="cms_grid">
        <div className="w-dyn-list">
          <div role="list" className="grid_partners w-dyn-items">
            {PARTNERS.map((p) => (
              <div role="listitem" className="partner_item w-dyn-item" key={p.alt}>
                <a aria-label="Explore partner" href={p.href} target="_blank" className="partner_link_external w-inline-block">
                  <div className="partner_box">
                    <img src={p.src} loading="lazy" alt={p.alt} className="partner_logo partners_home" />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}