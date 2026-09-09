'use client';
import { useEffect, useRef } from 'react';
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initProductsCarousel } from '@/lib/effects/products-carousel';
import ArrowButton from '@/components/ui/ArrowButton';
import PixelTransition from '@/components/PixelTransition';

const PRODUCTS = [
  { cat: 'Custody', title: 'C8 Enterprise Wallet', desc: 'Self-custody wallet designed for institutional operations, enabling multi-asset management, high-throughput transfers and fully configurable workflows.', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8e7c60a6abb7aa2a22804_1.avif', href: '/products/c8-enterprise-wallet' },
  { cat: 'Issuance', title: 'C8 Registry', desc: 'Compliant token issuance engine enabling institutions to create, manage and control digital assets with embedded smart contract logic.', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8e7e111ff24e3c98f554f_2.avif', href: '/products/c8-registry' },
  { cat: 'Yield', title: 'C8 Vault', desc: 'Staking and yield infrastructure providing access to compliant returns on digital assets within the Canton Network ecosystem.', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8e7fa4812ec414dd4259a_3.avif', href: '/products/c8-vault' },
  { cat: 'Settlement', title: 'Private Transfer Infrastructure', desc: 'Infrastructure enabling institutions to move digital assets with configurable privacy, controlled disclosure and reliable settlement across complex workflows.', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8e81fe098f5b0efd912cb_4.avif', href: '/products/private-transfer-infrastructure' },
  { cat: 'Contracts', title: 'DAML Smart Contract Development', desc: 'Custom DAML development enabling institutions to build applications with secure logic, precise control and fully bespoke implementation.', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8e836bfb42beb22debfda_5.avif', href: '/products/daml-smart-contract-development' },
  { cat: 'Network', title: 'Validator Nodes', desc: 'Canton Network infrastructure for institutional validation with reliable performance, secure operations and accelerated deployment.', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8e850581a392f2a2ade3b_6.avif', href: '/products/validator-nodes' },
  { cat: 'Liquidity', title: 'Swap & Exchange Modules', desc: 'DeFi-style swap infrastructure enabling institutions to exchange assets with privacy, auditability and final settlement.', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69e8e8712b289d1273ca9a19_7.avif', href: '/products/swap-exchange-modules' },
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
          <div className="products_headline"><h2 className="h2 products_heading">Product<br/>Suite</h2></div>
          <div className="p_right_products">
            <div className="p_gen">A complete set of customisable infrastructure products, built to allow institutions to access Canton Network and its advantages. Artifex Labs’s product suite covers the end-to-end process of bringing assets onchain, through compliant issuance, to management, custody, and transfer.</div>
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
              <img src="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69e8edffdc325c65777f3715_side_image.avif" loading="lazy" alt="" className="image" />
            </div>
          </div>
          <div className="right_side">
            <div className="heading_side"><h2 className="h2 smallest">Built for real-world financial systems</h2></div>
            <div className="content_bottom">
              <div className="bottom_flex">
                <div className="p_gen">Artifex Labs enables institutions to operate digital assets within structured, compliant environments. From asset issuance to execution, every component is designed to integrate seamlessly with existing financial systems and workflows.</div>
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