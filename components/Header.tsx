'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const lightHeaderRoutes = ['/newsroom', '/official-blog', '/contact', '/career', '/company'];
  const isLightHeader = lightHeaderRoutes.includes(pathname);

  // Local logo from public folder
  const logo = '/artifex_labs-nobg.png';

  // Auto-close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* --- MOBILE MENU OVERLAY --- */}
      <div
        className={`mobile_menu ${isMenuOpen ? 'open' : ''}`}
        style={{
          transform: isMenuOpen
            ? 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)'
            : 'translate3d(100%, 0, 0) scale3d(0.78, 0.78, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="wrapper_mobile_menu">
          <div className="menu_links">
            <Link href="/" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>Home</div></Link>
            <Link href="/products" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>Products</div></Link>
            <Link href="/partners" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>Partners</div></Link>
            <Link href="/company" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>Company</div></Link>
            <Link href="/career" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>Careers</div></Link>
            <Link href="/contact" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>Contact</div></Link>
          </div>
          <div className="bottom_side">
            <div className="box_sub">
              <div className="splitter_mobile" />
              <div className="title_side"><div>Media</div></div>
              <div className="sub_links">
                <Link href="/official-blog" className="link_sub w-inline-block" onClick={closeMenu}><div>Official Blog</div></Link>
                <Link href="/newsroom" className="link_sub w-inline-block" onClick={closeMenu}><div>Newsroom</div></Link>
              </div>
            </div>
            <div className="box_sub">
              <div className="splitter_mobile" />
              <div className="title_side"><div>Stay in touch</div></div>
              <div className="sub_links">
                <a href="https://www.linkedin.com/company/Artifex-Labs" target="_blank" rel="noopener noreferrer" className="link_sub w-inline-block" onClick={closeMenu}>
                  <div className="sub_caption">LinkedIn, <sup>Artifex Labs</sup></div>
                </a>
                <a href="https://x.com/Artifex-Labs" target="_blank" rel="noopener noreferrer" className="link_sub w-inline-block" onClick={closeMenu}>
                  <div className="sub_caption">X (Twitter), <sup>Artifex Labs</sup></div>
                </a>
                <a href="https://x.com/C8Wallet" target="_blank" rel="noopener noreferrer" className="link_sub w-inline-block" onClick={closeMenu}>
                  <div className="sub_caption">X (Twitter), <sup>C8 Wallet</sup></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- HEADER --- */}
      <header className={`header ${isLightHeader ? 'is-light-section' : ''}`}>
        <div className="wrapper_header">
          <div className="flexbox_header">
            <div className="logo_box">
              <Link aria-label="logotype" href="/" className="logotype w-inline-block">
                <div
                  className="svg_logo"
                  style={{
                    opacity: 1,
                    backgroundImage: `url("${logo}")`,
                  }}
                />
              </Link>
            </div>

            <div className="menu">
              <Link data-line-reveal="" href="/" className="link_header w-inline-block">
                <div><span className="line-inner" data-text="Home">Home</span></div>
              </Link>
              <Link data-line-reveal="" href="/products" className="link_header w-inline-block">
                <div><span className="line-inner" data-text="Products">Products</span></div>
              </Link>
              <Link data-line-reveal="" href="/partners" className="link_header w-inline-block">
                <div><span className="line-inner" data-text="Partners">Partners</span></div>
              </Link>
              <Link data-line-reveal="" href="/company" className="link_header w-inline-block">
                <div><span className="line-inner" data-text="Company">Company</span></div>
              </Link>
            </div>

            <div className="right_menu">
              <Link href="/contact" className="button_primary w-inline-block">
                <div className="flex_button">
                  <div className="text_header">
                    <span className="line-inner" data-text="Get in Touch">Get in Touch</span>
                  </div>
                  <div className="icon_arrow">
                    <div className="arrow_primary" />
                  </div>
                </div>
              </Link>
            </div>

            {/* Hamburger Button */}
            <div
              className={`hamburger_link ${isMenuOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              role="button"
              tabIndex={0}
              aria-label="Toggle menu"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleMenu();
                }
              }}
            >
              <div className="close_txt">Close</div>
              <div className="open_txt">Menu</div>
              <div className="hamburger">
                <div className="cube_hamb" />
                <div className="cube_hamb" />
                <div className="cube_hamb middle_cube" />
                <div className="cube_hamb" />
                <div className="cube_hamb" />
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}