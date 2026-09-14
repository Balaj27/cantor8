'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initPartnersGrid } from '@/lib/effects/partners-grid';

const PARTNERS = [
  { href: 'https://www.astranis.com/', alt: 'Pasha', src: '/pasha.png' },
  { href: 'https://www.globetronics.com.my/', alt: 'Nust', src: '/nust.png' },
  { href: 'https://www.meb.gov.tr/en/', alt: 'Fast', src: '/fast.png' },
  { href: 'https://robogeorgia.org/', alt: 'robogeorgia', src: '/robogeorgia.png' },
  { href: 'https://www.dsatbeesbyaba.com/', alt: 'AmCham', src: '/amcham.png' },
  { href: 'https://singularitytechnologies.com.pk/', alt: 'ATDC', src: '/atdc.png' },
  { href: 'https://www.wisermachines.com/', alt: 'CyberView', src: '/cyberview.png' },
  { href: 'https://www.xtstech.com/', alt: 'xts technologies', src: '/xts.png' },
];

export default function PartnersMain() {
  const ref = useEffectBinding<HTMLDivElement>(initPartnersGrid);
  return (
    <section id="partners-main" className="partners_main">
      <div ref={ref} className="wrapper_general">
        <div className="partners">
          <h2 className="h2 small">Involved in<br />Global Initiatives</h2>
          <div className="middle_p">
            <div className="p_gen">Our talent has been involved in some of the most prestigious and technically regarded projects globally, with contributions in organisations like.</div>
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
    </section>
  );
}