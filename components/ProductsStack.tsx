'use client';
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initProductsStack } from '@/lib/effects/products-stack';

const ARROW = 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69e8ea07f220044019b7fd03_arrow-blue.svg';

const PRODUCTS = [
  { cat: 'AI', title: 'Edge AI', desc: 'Advanced artificial intelligence solutions for edge computing environments.', img: '/104.png', href: '/product/edge-ai' },
  { cat: 'Firmware', title: 'Firmware Engineering', desc: 'Custom firmware development for embedded systems and IoT devices.', img: '/102.png', href: '/product/firmware-engineering' },
  { cat: 'Software', title: 'Software Engineering', desc: 'Custom software development for a wide range of applications and use cases.', img: '/105.png', href: '/product/software-engineering' },
  { cat: 'Robotics', title: 'Robotics Engineering', desc: 'Advanced robotics solutions for industrial and commercial applications.', img: '/103.png', href: '/product/robotics-engineering' },
  { cat: 'Industrial', title: 'Industrial System Engineering', desc: 'Comprehensive engineering solutions for industrial systems and processes.', img: '/101.png', href: '/product/industrial-system-engineering' },
  { cat: 'Research', title: 'Artifex Research', desc: 'AI-powered research intelligence connecting enterprise knowledge, external intelligence and R&D workflows.', img: '/artifex-research.png', href: '/product/artifex-research' },
];

export default function ProductsStack() {
  const rootRef = useEffectBinding<HTMLDivElement>(initProductsStack);

  return (
    <div ref={rootRef} className="products_stack_wrapper">
      <main className="products_scroll">
        <div className="main-wrapper">
          <div className="products_heading"><h1 className="h1">Institutional Stack</h1></div>

          <div className="section w-dyn-list">
            <div role="list" className="tricks-slider w-dyn-items">
              {PRODUCTS.map((p) => (
                <div role="listitem" className="tricks-slider_slide w-dyn-item" key={p.href}>
                  <Link aria-label={p.title} href={p.href} className="link_product w-inline-block">
                    <div className="tricks-slider_wrap">
                      {/* Image now sizes the card (no absolute cover, no crop) */}
                      <div className="visual_card">
                        <img src={p.img} alt={p.title} loading="lazy" className="stack_visual" />
                      </div>
                      <div className="content_above">
                        <div className="tag_link products_only">
                          <div className="tagline_product">{p.cat}</div>
                          <div className="product_arrow"><img src={ARROW} loading="lazy" alt="" className="arrow_product_link" /></div>
                        </div>
                        <div className="bottom_product">
                          <div className="product_title product_page"><div className="product_title_card product_page">{p.title}</div></div>
                          <div className="product_desc product_page"><div className="text_desc product_page">{p.desc}</div></div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="bar_progress">
            <div className="bar_wrapper">
              <div className="bar_active" />
              <div className="bar_back" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}