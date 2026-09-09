/* eslint-disable @next/next/no-img-element */
'use client';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initPartnersGrid } from '@/lib/effects/partners-grid';

const PARTNERS = [
  { name: 'Wiser Machines' },
  { name: 'Singularity Polymers' },
  { name: 'Astranis' },
  { name: 'RoboGeorgia' },
  { name: 'XTS Technologies' },
  { name: 'Ministry of Education Turkiye' },
  { name: 'Globetronics' },
  { name: 'SAT Bees' },
];

export default function PartnersGrid() {
  const ref = useEffectBinding<HTMLDivElement>(initPartnersGrid);
  return (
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
              <div role="listitem" className="partner_item w-dyn-item" key={p.name}>
                <div className="partner_link_external w-inline-block">
                  <div className="partner_box">
                    <div className="partner_name">{p.name}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}