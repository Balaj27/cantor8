'use client';
import Link from 'next/link';
import Script from 'next/script';

export default function PartnersHero() {
  return (
    <main className="partners_hero">
      <div className="hero_partners">
        <div>
          <h1 className="h1">
            Artifex Labs's<br />
            Industry Partners
          </h1>
        </div>
        <div className="bottom_p">
          <div className="p_partners">
            <div className="p_wrap_partners">
              <div className="p_gen">
                Artifex Labs provides partners with direct access to institutional-grade
                infrastructure on Canton, enabling the development, integration and
                scaling of digital asset workflows within a secure and compliant
                environment.
              </div>
            </div>
            <div className="button_wrap">
              <Link href="/contact" className="button w-inline-block">
                <div className="flex_button_general">
                  <div>
                    <span className="line-inner" data-text="Partner with us">
                      Partner with us
                    </span>
                  </div>
                  <div className="arrow_button">
                    <div className="arrow_icon" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="background_hero">
        <div className="main super-super w-embed">
          <div
            id="strings-wrap"
            style={{ position: 'absolute', inset: 0, background: '#047857', overflow: 'hidden' }}
          >
            <canvas id="strings-canvas" style={{ display: 'block', width: '100%', height: '100%' }} />
          </div>
        </div>
      </div>

      <Script src="/scripts/hero-partners.js" strategy="afterInteractive" />
    </main>
  );
}