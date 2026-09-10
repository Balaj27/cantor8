'use client';
import { useState } from 'react';
import Link from 'next/link';

const MENUS = [
  { title: 'Company', links: [['Home', '/'], ['Products', '/products'], ['Partners', '/partners'], ['Company', '/company']] },
  { title: 'Products', links: [['Edge AI', '/products'], ['Firmware Engineering', '/products/'], ['Software Engineering', '/products/'], ['Robotics Engineering', '/products/'], ['Industrial System Engineering', '/products/']] },
  { title: 'Media', links: [['Newsroom', '/newsroom'], ['Official Blog', '/official-blog']] },
  { title: 'Social Media', links: [['LinkedIn, Artifex Labs', 'https://www.linkedin.com/company/Artifex Labs'], ['X (Twitter), Artifex Labs', 'https://x.com/Artifex Labs'], ['X (Twitter), C8 Wallet', 'https://x.com/C8Wallet']] },
];

export default function Footer() {
  const [status, setStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const year = new Date().getFullYear();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email') as string;
    const res = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
    setStatus(res.ok ? 'done' : 'error');
  }

  return (
    <footer className="footer">
      <div className="wrapper_footer">
        <div className="flex_footer">
          <div className="subscribe_newsletter">
            <div className="w-form">
              <form onSubmit={onSubmit} className="form_subscribe" aria-label="Footer Form">
                <div className="title_subscribe">Talk with<br />an expert at Artifex Labs</div>
                <div className="subscribe_form">
                  <input className="input_field w-input" name="email" placeholder="E-mail Address" type="email" required />
                  <button type="submit" className="subscribe_button w-button"><div><span className="line-inner" data-text="Subscribe">Subscribe</span></div></button>
                </div>
              </form>
              {status === 'done' && (
                <div className="thanks_footer w-form-done" style={{ display: 'block' }}>
                  <div>Thanks for subscribing. You're now connected to the latest Artifex Labs updates, product releases, research, and institutional ecosystem developments.</div>
                </div>
              )}
              {status === 'error' && (
                <div className="error_form w-form-fail" style={{ display: 'block' }}>
                  <div>Something doesn't look right. Please check your email address and try again.</div>
                </div>
              )}
            </div>
          </div>

          <div className="menu_grid">
            {MENUS.map((m) => (
              <div className="menu_box" key={m.title}>
                <div className="title_menu">{m.title}</div>
                <div className="list_links">
                  {m.links.map(([label, href]) =>
                    href.startsWith('http') ? (
                      <a key={label} data-line-reveal="" href={href} target="_blank" className="footer_link w-inline-block">
                        <div><span className="line-inner" data-text={label}>{label}</span></div>
                      </a>
                    ) : (
                      <Link key={label} href={href} data-line-reveal="" className="footer_link w-inline-block">
                        <div><span className="line-inner" data-text={label}>{label}</span></div>
                      </Link>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="last_line">
          <div className="flex_last">
            <div className="logo_footer">
              <img loading="lazy" src="/artifex_labs-nobg.png" alt="Artidex Labs Logotype" className="image" />
            </div>
            <div className="mobile_line">
              <div className="caption_box"><div>©{year} Artifex Labs</div></div>
              <div className="caption_box only_mobile">
                <div>All Rights Reserved.</div>
              </div>
            </div>
          </div>
          <div className="pp_et">
            <div className="last_pp">
              <Link data-line-reveal="" href="/privacy-policy" className="footer_last_link w-inline-block"><div><span className="line-inner" data-text="Privacy Policy">Privacy Policy</span></div></Link>
              <Link data-line-reveal="" href="/terms-and-conditions" className="footer_last_link w-inline-block"><div><span className="line-inner" data-text="Terms & Conditions">Terms &amp; Conditions</span></div></Link>
              <Link data-line-reveal="" href="/cookie-policy" className="footer_last_link w-inline-block"><div><span className="line-inner" data-text="Cookie Policy">Cookie Policy</span></div></Link>
            </div>
            <div className="caption_box only_desktop">
              <div className="all_rights">All Rights Reserved.</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}