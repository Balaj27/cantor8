'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import Splide from '@splidejs/splide';

const ARTICLES = [
  { href: '/official-blog/dtcc-repo-on-canton-rationale-current-state', tag: 'Research', date: '5.25.26', dateLong: '5.25.2026', title: 'DTCC & Repo on Canton: Rationale & Current State', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a149dfe863c30159169da62_image-thumb%20(1).avif' },
  { href: '/official-blog/banking-africa-cantor8-moves-deeper-into-africas-mobile-money-sector-via-yiksi-limited', tag: 'Partnership', date: '5.10.26', dateLong: '5.10.2026', title: 'Banking Africa: Cantor8 Moves Deeper Into Africa’s Mobile Money Sector via Yiksi Limited', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a05fdea622279e38bf49881_Somalia%203%20(1).avif' },
  { href: '/official-blog/worlds-first-private-ai-agent-payment-settles-on-canton-network', tag: 'Research', date: '4.25.26', dateLong: '4.25.2026', title: 'World’s First Private AI Agent Payment Settles on Canton Network', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a06131319a018a779a4dc34_cover-article.avif' },
  { href: '/official-blog/canton-network-the-definitive-blockchain-for-institutional-tokenisation', tag: 'Research', date: '4.21.26', dateLong: '4.21.2026', title: 'Canton Network: The Definitive Blockchain for Institutional Tokenisation', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69ea4d3dad23b76a8c33bd7b_nik-shuliahin-L4JWn8HHJ30-unsplash%20(1).avif' },
  { href: '/official-blog/cantor8-awards-200k-to-cambridge-student-researching-agentic-ai-on-canton', tag: 'Funding', date: '3.18.26', dateLong: '3.18.2026', title: 'Cantor8 Awards $200k to Cambridge Student Researching Agentic AI on Canton', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69ea0751135f2a301ac4c258_Thumbnail%20Cam%20Grant.avif' },
  { href: '/official-blog/a-new-era-for-sovereign-assets-edena-to-bring-100b-onto-canton-network-via-cantor8', tag: 'Partnership', date: '2.18.26', dateLong: '2.18.2026', title: 'A New Era for Sovereign Assets: EDENA To Bring $100B onto Canton Network via Cantor8', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69ea4d13892e755d545ed909_conny-schneider-pREq0ns_p_E-unsplash.avif' },
];

function ArticleCard({ a, long }: { a: typeof ARTICLES[number]; long?: boolean }) {
  return (
    <a aria-label="Read Article" href={a.href} className="article_link w-inline-block">
      <div className="image_article"><img src={a.img} loading="lazy" alt={a.title} className="image" /></div>
      <div className="content_article">
        <div className="tags_higlight">
          <div className="news_tag">{a.tag}</div>
          <div className="news_tag">{long ? a.dateLong : a.date}</div>
        </div>
        <div className="title_articles"><div className="article_title">{a.title}</div></div>
      </div>
    </a>
  );
}

export default function Newsroom() {
  const mobileRef = useRef<HTMLDivElement>(null);
   useEffect(() => {
    if (!mobileRef.current) return;
    const splide = new Splide(mobileRef.current, { type: 'slide', perPage: 1, perMove: 1, gap: '0.6rem', pagination: true, arrows: true });
    splide.mount();
    return () => {
      splide.destroy();
    };
  }, []);

  return (
    <section className="newsroom">
      <div className="wrapper_general newsroom_f">
        <div className="hewsroom_heading"><h2 className="h2 blue">Newsroom</h2></div>

        <div className="cms_newsroom desktop_ver">
          <div className="w-dyn-list">
            <div role="list" className="articles_grid general_home w-dyn-items">
              {ARTICLES.slice(0, 3).map((a) => (
                <div role="listitem" className="article_item w-dyn-item" key={a.href}><ArticleCard a={a} /></div>
              ))}
            </div>
          </div>
        </div>

        <div className="cms_newsroom mobile_ver">
          <div className="container newsroom_carousel">
            <div ref={mobileRef} className="splide slider1">
              <div className="splide__track w-dyn-list">
                <ul role="list" className="splide__list w-dyn-items">
                  {ARTICLES.map((a) => (
                    <li role="listitem" className="splide__slide newsroom_carousel w-dyn-item" key={a.href}><ArticleCard a={a} long /></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}