'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect } from 'react';
import Link from 'next/link';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initProductsStack } from '@/lib/effects/products-stack';

const ARROW = 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69e8ea07f220044019b7fd03_arrow-blue.svg';

const STACK = [
  { tag: 'Custody', title: 'C8 Enterprise Wallet', href: '/products/c8-enterprise-wallet', desc: 'Self-custody wallet designed for institutional operations, enabling multi-asset management, high-throughput transfers and fully configurable workflows.', video: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2%2F6a025db145f7ab64511aac26_Product-Video%201_mp4.mp4', poster: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a04e01e109f5da43a36665b_wallet-stop.avif' },
  { tag: 'Issuance', title: 'C8 Registry', href: '/products/c8-registry', desc: 'Compliant token issuance engine enabling institutions to create, manage and control digital assets with embedded smart contract logic.', video: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2%2F6a025dc3905da521198d43e5_Product-Video%202_mp4.mp4', poster: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a04e01e8943220d58aae92d_registry-stop.avif' },
  { tag: 'Yield', title: 'C8 Vault', href: '/products/c8-vault', desc: 'Staking and yield infrastructure providing access to compliant returns on digital assets within the Canton Network ecosystem.', video: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2%2F6a025dc727ab4dacfb3d7bd3_Product-Video-3_mp4.mp4', poster: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a04e01da8e4aed05d037f8c_vault-stop.avif' },
  { tag: 'Settlement', title: 'Private Transfer Infrastructure', href: '/products/private-transfer-infrastructure', desc: 'Infrastructure enabling institutions to move digital assets with configurable privacy, controlled disclosure and reliable settlement across complex workflows.', video: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2%2F6a025dcb38c049663d47d2a7_Product-Video-4_mp4.mp4', poster: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a04e01d3cbb567171ee23cd_private-transfer-stop.avif' },
  { tag: 'Contracts', title: 'DAML Smart Contract Development', href: '/products/daml-smart-contract-development', desc: 'Custom DAML development enabling institutions to build applications with secure logic, precise control and fully bespoke implementation.', video: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2%2F6a025dcec8ed5cf94dfb84a5_Product-Video-5_mp4.mp4', poster: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a04e01d07bd333c8f19980e_daml-stop.avif' },
  { tag: 'Network', title: 'Validator Nodes', href: '/products/validator-nodes', desc: 'Canton Network infrastructure for institutional validation with reliable performance, secure operations and accelerated deployment.', video: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2%2F6a025dd225e36c3a1b9020b9_Product-Video-6_mp4.mp4', poster: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a04e01d716e80cebd9a2e05_validator-stop.avif' },
  { tag: 'Liquidity', title: 'Swap & Exchange Modules', href: '/products/swap-exchange-modules', desc: 'DeFi-style swap infrastructure enabling institutions to exchange assets with privacy, auditability and final settlement.', video: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2%2F6a025dd635bf32038664322c_Product-Video-7_mp4.mp4', poster: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a04e01d389ed67bb22a3213_swap-stop.avif' },
];

export default function ProductsStack() {
  const rootRef = useEffectBinding<HTMLDivElement>(initProductsStack);

  // Hover-to-play videos on desktop (like the original)
    // Hover-to-play videos on desktop (like the original)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)');
    const slides = Array.from(document.querySelectorAll<HTMLElement>('.tricks-slider_slide'));
    
    const pauseAll = () => slides.forEach((s) => {
      const video = s.querySelector<HTMLVideoElement>('video.video');
      video?.pause();
    });

    const onEnter = (e: Event) => {
      if (!mq.matches) return;
      const v = (e.currentTarget as HTMLElement).querySelector<HTMLVideoElement>('video.video');
      if (!v) return;
      pauseAll();
      v.play().catch(() => {});
    };
    
    const onLeave = (e: Event) => {
      const v = (e.currentTarget as HTMLElement).querySelector<HTMLVideoElement>('video.video');
      v?.pause();
    };

    slides.forEach((s) => {
      s.addEventListener('mouseenter', onEnter);
      s.addEventListener('mouseleave', onLeave);
    });
    
    if (mq.matches) pauseAll();
    
    return () => {
      slides.forEach((s) => {
        s.removeEventListener('mouseenter', onEnter);
        s.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <div ref={rootRef} className="products_stack_wrapper">
      <main className="products_scroll">
        <div className="main-wrapper">
          <div className="products_heading"><h1 className="h1">Institutional Stack</h1></div>

          <div className="section w-dyn-list">
            <div role="list" className="tricks-slider w-dyn-items">
              {STACK.map((p) => (
                <div role="listitem" className="tricks-slider_slide w-dyn-item" key={p.href}>
                  <Link aria-label={p.title} href={p.href} className="link_product w-inline-block">
                    <div className="tricks-slider_wrap">
                      <div className="visual_card">
                        <video className="video" src={p.video} poster={p.poster} loop muted playsInline preload="none" />
                        <div className="overlay_spec" />
                      </div>
                      <div className="content_above">
                        <div className="tag_link products_only">
                          <div className="tagline_product">{p.tag}</div>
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