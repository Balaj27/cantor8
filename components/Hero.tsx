'use client';
import Script from 'next/script';
import ArrowButton from '@/components/ui/ArrowButton';

export default function Hero() {
  return (
    <main className="hero">
      <div className="wrapper_hero">
        <div className="flexbox_hero">
          <div className="heading_hero">
            <div className="hero_headline">
              <h1 className="h1">Enterprise-Grade<br />Infrastructure on Canton</h1>
            </div>
            <div className="button_wrap">
              <ArrowButton href="/contact" label="Get in Touch" />
            </div>
          </div>
          <div className="caption"><div>scroll down</div></div>
        </div>
      </div>

      <div className="background_webgl">
        <div className="main webgl_fin w-embed">
          <div
            className="strings-viewport"
            style={{
              width: '100%',
              height: '100%',
              minHeight: 560,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#044ab3',
            }}
          >
            <div id="strings-wrap">
              <canvas
                id="strings-canvas"
                style={{ display: 'block', width: '100%', height: '100%' }}
              />
            </div>
          </div>
        </div>
      </div>

      <Script src="/scripts/hero-strings.js" strategy="afterInteractive" />
    </main>
  );
}