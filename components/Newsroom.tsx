'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';

const ARTICLES = [
  { href: '/official-blog/dtcc-repo-on-canton-rationale-current-state', tag: 'Research', date: '5.25.26', dateLong: '5.25.2026', title: 'DTCC & Repo on Canton: Rationale & Current State', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a149dfe863c30159169da62_image-thumb%20(1).avif' },
  { href: '/official-blog/banking-africa-Artifex Labs-moves-deeper-into-africas-mobile-money-sector-via-yiksi-limited', tag: 'Partnership', date: '5.10.26', dateLong: '5.10.2026', title: 'Banking Africa: Artifex Labs Moves Deeper Into Africa’s Mobile Money Sector via Yiksi Limited', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a05fdea622279e38bf49881_Somalia%203%20(1).avif' },
  { href: '/official-blog/worlds-first-private-ai-agent-payment-settles-on-canton-network', tag: 'Research', date: '4.25.26', dateLong: '4.25.2026', title: 'World’s First Private AI Agent Payment Settles on Canton Network', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a06131319a018a779a4dc34_cover-article.avif' },
  { href: '/official-blog/canton-network-the-definitive-blockchain-for-institutional-tokenisation', tag: 'Research', date: '4.21.26', dateLong: '4.21.2026', title: 'Canton Network: The Definitive Blockchain for Institutional Tokenisation', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69ea4d3dad23b76a8c33bd7b_nik-shuliahin-L4JWn8HHJ30-unsplash%20(1).avif' },
  { href: '/official-blog/Artifex Labs-awards-200k-to-cambridge-student-researching-agentic-ai-on-canton', tag: 'Funding', date: '3.18.26', dateLong: '3.18.2026', title: 'Artifex Labs Awards $200k to Cambridge Student Researching Agentic AI on Canton', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69ea0751135f2a301ac4c258_Thumbnail%20Cam%20Grant.avif' },
  { href: '/official-blog/a-new-era-for-sovereign-assets-edena-to-bring-100b-onto-canton-network-via-Artifex Labs', tag: 'Partnership', date: '2.18.26', dateLong: '2.18.2026', title: 'A New Era for Sovereign Assets: EDENA To Bring $100B onto Canton Network via Artifex Labs', img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/69ea4d13892e755d545ed909_conny-schneider-pREq0ns_p_E-unsplash.avif' },
];

const DOT_INACTIVE = 'rgba(4, 74, 179, 0.3)';
const DOT_ACTIVE = '#047857';

export default function Newsroom() {
  const mobileRootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = mobileRootRef.current;
    if (!root) return;
    const track = root.querySelector<HTMLElement>('.newsroom-track');
    const dots = Array.from(root.querySelectorAll<HTMLElement>('[data-dot]'));
    const prevBtn = root.querySelector<HTMLButtonElement>('.newsroom-prev');
    const nextBtn = root.querySelector<HTMLButtonElement>('.newsroom-next');
    if (!track || !dots.length || !prevBtn || !nextBtn) return;

    const cardStep = () => {
      const card = track.querySelector<HTMLElement>('.newsroom-card');
      const gap = parseFloat(getComputedStyle(track).columnGap || '12') || 12;
      return (card ? card.offsetWidth : track.clientWidth * 0.8) + gap;
    };

    const setActive = (i: number) => {
      dots.forEach((d, j) => {
        d.style.background = j === i ? DOT_ACTIVE : DOT_INACTIVE;
      });
    };

    const handleScroll = () => {
      const i = Math.round(track.scrollLeft / cardStep());
      setActive(Math.max(0, Math.min(ARTICLES.length - 1, i)));
    };
    const handlePrev = () => track.scrollBy({ left: -cardStep(), behavior: 'smooth' });
    const handleNext = () => track.scrollBy({ left: cardStep(), behavior: 'smooth' });

    track.addEventListener('scroll', handleScroll, { passive: true });
    prevBtn.addEventListener('click', handlePrev);
    nextBtn.addEventListener('click', handleNext);
    setActive(0);

    return () => {
      track.removeEventListener('scroll', handleScroll);
      prevBtn.removeEventListener('click', handlePrev);
      nextBtn.removeEventListener('click', handleNext);
    };
  }, []);

  return (
    <section className="newsroom">
      <div className="wrapper_general newsroom_f">
        <div className="hewsroom_heading"><h2 className="h2 blue">Newsroom</h2></div>

        {/* DESKTOP GRID */}
        <div className="cms_newsroom desktop_ver">
          <div className="w-dyn-list">
            <div role="list" className="articles_grid general_home w-dyn-items">
              {ARTICLES.slice(0, 3).map((a) => (
                <div role="listitem" className="article_item w-dyn-item" key={a.href}>
                  <a aria-label="Read Article" href={a.href} className="article_link w-inline-block">
                    <div className="image_article"><img src={a.img} loading="lazy" alt={a.title} className="image" /></div>
                    <div className="content_article">
                      <div className="tags_higlight">
                        <div className="news_tag">{a.tag}</div>
                        <div className="news_tag">{a.date}</div>
                      </div>
                      <div className="title_articles"><div className="article_title">{a.title}</div></div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE SWIPE */}
        <div className="cms_newsroom mobile_ver">
          <div className="container newsroom_carousel" ref={mobileRootRef}>
            <div
              className="newsroom-track"
              style={{
                display: 'flex',
                gap: '0.75rem',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                WebkitOverflowScrolling: 'touch',
                padding: '4px 10%',
                scrollbarWidth: 'none',
              }}
            >
              {ARTICLES.map((a) => (
                <a
                  key={a.href}
                  aria-label="Read Article"
                  href={a.href}
                  className="newsroom-card"
                  style={{
                    flex: '0 0 80%',
                    minWidth: 0,
                    scrollSnapAlign: 'center',
                    background: '#f7fafd',
                    borderRadius: 6,
                    padding: 10,
                    display: 'block',
                  }}
                >
                  <div className="image_article"><img src={a.img} loading="lazy" alt={a.title} className="image" /></div>
                  <div className="content_article">
                    <div className="tags_higlight">
                      <div className="news_tag">{a.tag}</div>
                      <div className="news_tag">{a.dateLong}</div>
                    </div>
                    <div className="title_articles"><div className="article_title">{a.title}</div></div>
                  </div>
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', padding: '0 4%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {ARTICLES.map((_, i) => (
                  <span
                    key={i}
                    data-dot={i}
                    style={{
                      display: 'block',
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: i === 0 ? DOT_ACTIVE : DOT_INACTIVE,
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="button" className="newsroom-prev" aria-label="Previous article" />
                <button type="button" className="newsroom-next" aria-label="Next article" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}