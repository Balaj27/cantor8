'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initPartnersGrid } from '@/lib/effects/partners-grid';

const PARTNERS = [
  { href: 'https://www.astranis.com/', alt: 'Astranis', src: '/astranis.png' },
  { href: 'https://www.globetronics.com.my/', alt: 'Globetronics', src: '/globetronics.png' },
  { href: 'https://www.meb.gov.tr/en/', alt: 'Ministry Of Education Turkiye', src: '/ministry-of-education-turkiye.png' },
  { href: 'https://robogeorgia.org/', alt: 'robogeorgia', src: '/robogeorgia.png' },
  { href: 'https://www.dsatbeesbyaba.com/', alt: 'SAT Bees', src: '/sat-bees-nobg.png' },
  { href: 'https://singularitytechnologies.com.pk/', alt: 'singularity', src: '/singularity.png' },
  { href: 'https://www.wisermachines.com/', alt: 'wiser machines', src: '/wiser-machines-nobg.png' },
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