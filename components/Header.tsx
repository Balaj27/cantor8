'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    // The exact sections that have light backgrounds
    const lightSelectors = [
      '#light--theme',    // Wraps Newsroom, CTA, Footer on Home
      '.testimonials',    // Testimonials section
      '.newsroom',       // Newsroom section
      '.cta_box',        // CTA section
      '.news_page',      // Newsroom page
      '.articles',       // Blog/Articles
      '.career_light',   // Career page light sections
      '.support_partners' // Partners light sections
    ];

    const updateLightState = () => {
      if (window.innerWidth <= 991) {
        setIsOverLight(false);
        return;
      }

      const headerHeight = header.getBoundingClientRect().height || 80;
      let isOverLight = false;

      const sections = document.querySelectorAll(lightSelectors.join(','));
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // If the section's top edge has crossed the header's bottom edge,
        // AND the section's bottom edge is still below the top of the screen
        if (rect.top <= headerHeight && rect.bottom > 0) {
          isOverLight = true;
        }
      });

      setIsOverLight(isOverLight);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateLightState);
    };

    // Initial checks
    updateLightState();
    const timeout = setTimeout(updateLightState, 300);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Auto-close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  // Dynamic logo based on what section is behind the header
  const logo = isOverLight ? '/artifex_labs-green-nobg.png' : '/artifex_labs-nobg.png';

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
              <Link href="/newsroom" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>News</div></Link>
            <Link href="/contact" className="mobile_link w-inline-block" onClick={closeMenu}><div className="cube_active" /><div>Contact</div></Link>
          </div>
          <div className="bottom_side">
            <div className="box_sub">
              <div className="splitter_mobile" />
              <div className="title_side"><div>Media</div></div>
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
      <header ref={headerRef} className={`header ${isOverLight ? 'is-light-section' : ''}`}>
        <div className="wrapper_header">
          <div className="flexbox_header">
            <div className="logo_box">
              <Link aria-label="logotype" href="/" className="logotype w-inline-block">
                <div
                  className="svg_logo"
                  style={{
                    opacity: 1,
                    backgroundImage: `url("${logo}")`,
                    transition: 'background-image 0.3s ease',
                  }}
                />
              </Link>
            </div>

                        {/* Helper to check if the link is the current page */}
            {(() => {
              const isActive = (href: string) => {
                if (href === '/') return pathname === '/';
                return pathname.startsWith(href);
              };

              return (
                <div className="menu">
                  <Link data-line-reveal="" href="/" className={`link_header w-inline-block ${isActive('/') ? 'w--current' : ''}`}>
                    <div><span className="line-inner" data-text="Home">Home</span></div>
                  </Link>
                  <Link data-line-reveal="" href="/products" className={`link_header w-inline-block ${isActive('/products') || pathname.startsWith('/product/') ? 'w--current' : ''}`}>
                    <div><span className="line-inner" data-text="Products">Products</span></div>
                  </Link>
                  <Link data-line-reveal="" href="/partners" className={`link_header w-inline-block ${isActive('/partners') ? 'w--current' : ''}`}>
                    <div><span className="line-inner" data-text="Partners">Partners</span></div>
                  </Link>
                  <Link data-line-reveal="" href="/company" className={`link_header w-inline-block ${isActive('/company') ? 'w--current' : ''}`}>
                    <div><span className="line-inner" data-text="Company">Company</span></div>
                  </Link>
                  <Link data-line-reveal="" href="/newsroom" className={`link_header w-inline-block ${isActive('/newsroom') ? 'w--current' : ''}`}>
                    <div><span className="line-inner" data-text="Newsroom">News</span></div>
                  </Link>
                </div>
              );
            })()}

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