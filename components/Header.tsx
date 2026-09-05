'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const LOGO_WHITE = 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69e8ba0bebf2f21a6d102fc5_7dc3c5babcb84e9e1fccd29199ccd246_Cantor8%20Logo.svg';
const LOGO_BLUE = 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69ea732f6cfb9979383b9816_a7b737e5a3dc13e808efd09d2ab824e3_Cantor8%20Logo%20Blue.svg';

function NavLink({ href, label, className }: { href: string; label: string; className: string }) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link href={href} data-line-reveal="" className={`${className} w-inline-block${isActive ? ' w--current' : ''}`}>
      <div><span className="line-inner" data-text={label}>{label}</span></div>
    </Link>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close menu when route changes
  if (menuOpen && pathname) {
     // A simple trick to close menu on navigation without useEffect loops
     setTimeout(() => setMenuOpen(false), 100);
  }

  return (
    <>
      {/* MOBILE MENU */}
      <div className={`mobile_menu${menuOpen ? ' open' : ''}`}>
        <div className="wrapper_mobile_menu">
          <div className="menu_links">
            {['Home', 'Products', 'Company', 'Partners', 'Careers', 'Contact'].map((label) => {
               const href = label === 'Home' ? '/' : `/${label.toLowerCase()}`;
               const isActive = pathname === href;
               return (
                 <Link key={label} href={href} className={`mobile_link w-inline-block${isActive ? ' w--current' : ''}`}>
                   <div className="cube_active" /><div>{label}</div>
                 </Link>
               );
            })}
          </div>
          <div className="bottom_side">
             <div className="box_sub">
                <div className="splitter_mobile" /><div className="title_side"><div>Media</div></div>
                <div className="sub_links">
                   <Link href="/official-blog" className="link_sub w-inline-block"><div>Official Blog</div></Link>
                   <Link href="/newsroom" className="link_sub w-inline-block"><div>Newsroom</div></Link>
                </div>
             </div>
             <div className="box_sub">
                <div className="splitter_mobile" /><div className="title_side"><div>Stay in touch</div></div>
                <div className="sub_links">
                   <a href="https://www.linkedin.com/company/cantor8" target="_blank" className="link_sub w-inline-block"><div className="sub_caption">LinkedIn, <sup>Cantor8</sup></div></a>
                   <a href="https://x.com/cantor8" target="_blank" className="link_sub w-inline-block"><div className="sub_caption">X (Twitter), <sup>Cantor8</sup></div></a>
                   <a href="https://x.com/C8Wallet" target="_blank" className="link_sub w-inline-block"><div className="sub_caption">X (Twitter), <sup>C8 Wallet</sup></div></a>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* HEADER NAV */}
      <header className="header">
        <div className="wrapper_header">
          <div className="flexbox_header">
            <div className="logo_box">
              <Link aria-label="logotype" href="/" className="logotype w-inline-block">
                <div className="svg_logo" style={{ backgroundImage: `url("${LOGO_WHITE}")` }} />
              </Link>
            </div>
            <div className="menu">
              <NavLink href="/" label="Home" className="link_header" />
              <NavLink href="/products" label="Products" className="link_header" />
              <NavLink href="/partners" label="Partners" className="link_header" />
              <NavLink href="/newsroom" label="News" className="link_header" />
              <NavLink href="/official-blog" label="Blog" className="link_header" />
            </div>
            <div className="right_menu">
              <NavLink href="/career" label="Career" className="link_header" />
              <NavLink href="/company" label="Company" className="link_header" />
              <Link href="/contact" className="button_primary w-inline-block">
                <div className="flex_button">
                  <div className="text_header"><span className="line-inner" data-text="Get in Touch">Get in Touch</span></div>
                  <div className="icon_arrow"><div className="arrow_primary" /></div>
                </div>
              </Link>
            </div>
            <div className={`hamburger_link${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
              <div className="close_txt">Close</div>
              <div className="open_txt">Menu</div>
              <div className="hamburger">
                <div className="cube_hamb" /><div className="cube_hamb" />
                <div className="cube_hamb middle_cube" />
                <div className="cube_hamb" /><div className="cube_hamb" />
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}