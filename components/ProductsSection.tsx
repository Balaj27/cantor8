'use client';
import { useEffect, useRef } from 'react';
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initProductsCarousel } from '@/lib/effects/products-carousel';
import ArrowButton from '@/components/ui/ArrowButton';
import PixelTransition from '@/components/PixelTransition';

const PRODUCTS = [
  { cat: 'AI', title: 'Edge AI', desc: 'Advanced artificial intelligence solutions for edge computing environments.', img: '/104.png', href: '/product/edge-ai' },
  { cat: 'Firmware', title: 'Firmware Engineering', desc: 'Custom firmware development for embedded systems and IoT devices.', img: '/102.png', href: '/product/firmware-engineering' },
  { cat: 'Software', title: 'Software Engineering', desc: 'Custom software development for a wide range of applications and use cases.', img: '/105.png', href: '/product/software-engineering' },
  { cat: 'Robotics', title: 'Robotics Engineering', desc: 'Advanced robotics solutions for industrial and commercial applications.', img: '/103.png', href: '/product/robotics-engineering' },
  { cat: 'Industrial', title: 'Industrial System Engineering', desc: 'Comprehensive engineering solutions for industrial systems and processes.', img: '/101.png', href: '/product/industrial-system-engineering' },
  { cat: 'Research', title: 'Artifex Research', desc: 'AI-powered research intelligence connecting enterprise knowledge, external intelligence and R&D workflows.', img: '/artifex-research.png', href: '/product/artifex-research' },
];
const ARROW = 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69e8ea07f220044019b7fd03_arrow-blue.svg';

function ProductCard({ p }: { p: typeof PRODUCTS[number] }) {
  return (
    <a href={p.href} className="product_card w-inline-block">
      <div className="tag_link">
        <div className="tagline_product">{p.cat}</div>
        <div className="product_arrow"><img src={ARROW} loading="lazy" alt="" className="arrow_product_link" /></div>
      </div>
      <div className="product_content">
        <div className="product_visual"><img src={p.img} loading="lazy" alt={p.title} className="image" /></div>
      </div>
      <div className="about_product">
        <div className="product_title"><div className="product_title_card">{p.title}</div></div>
        <div className="product_desc"><div className="text_desc">{p.desc}</div></div>
      </div>
    </a>
  );
}

export default function ProductsSection() {
  const wrapperRef = useEffectBinding<HTMLElement>(initProductsCarousel);
  const mobileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
    if (!mobileRef.current) return;
    const splide = new Splide(mobileRef.current, {
      type: 'slide',
      perPage: 1,
      perMove: 1,
      gap: '0.6rem',
      pagination: true,
      arrows: true,
    });
    splide.mount();
    return () => {
      splide.destroy();
    };
  }, []);

  return (
    <section id="products" className="products" ref={wrapperRef as any}>
         <PixelTransition from="#047857" to="#000000" triggerId="built-for" targetId="products" seed={0} />
      <div className="products_wrapper">
        <div className="flex_products">
          <div className="products_headline"><h2 className="h2 products_heading">Solutions<br/>Suite</h2></div>
          <div className="p_right_products">
            <div className="p_gen">A complete set of sophisticated solution sets, designed to allow institutions to access the very best of South Asia’s IT talent and its advantages. Artifex Labs’s solutions suite covers the end-to-end process of research, staff augmentation and delivery, through compliant issuance, to management.</div>
            <div className="button_wrap">
              <ArrowButton href="/products" label="Discover Products" />
            </div>
          </div>
        </div>

        <div className="cms_products only_desktop">
          <div className="collection_products w-dyn-list">
            <div role="list" className="products_list w-dyn-items">
              {PRODUCTS.map((p) => (
                <div key={p.title} role="listitem" className="product_item w-dyn-item">
                  <ProductCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container">
          <div ref={mobileRef} className="splide slider1">
            <div className="splide__track w-dyn-list">
              <ul role="list" className="splide__list w-dyn-items">
                {PRODUCTS.map((p) => (
                  <li key={p.title} role="listitem" className="splide__slide w-dyn-item">
                    <ProductCard p={p} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="wrapper_general sides">
        <div className="sides_company">
          <div className="left_side">
            <div className="image_box">
              <img src="/home-page-photo.png" loading="lazy" alt="" className="image" />
            </div>
          </div>
          <div className="right_side">
            <div className="heading_side"><h2 className="h2 smallest">Curated for the founders who are building-tomorrow.</h2></div>
            <div className="content_bottom">
              <div className="bottom_flex">
                <div className="p_gen">Artifex Labs leverages the robust infrastructure built through our partnerships with premier universities to deploy and operate virtual teams under regulatory frameworks. Bridging the gap between frontier tech and talent, our teams integrate flawlessly into the most sophisticated dev workflows.</div>
                <div className="button_wrap">
                  <ArrowButton href="/partners" label="Partners" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}