'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const lightHeaderRoutes = ['/newsroom', '/official-blog', '/contact', '/career', '/company'];
  const isLightHeader = lightHeaderRoutes.includes(pathname);

  const defaultLogo =
    'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69e8ba0bebf2f21a6d102fc5_7dc3c5babcb84e9e1fccd29199ccd246_Cantor8%20Logo.svg';
  const blueLogo =
    'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69ea732f6cfb9979383b9816_a7b737e5a3dc13e808efd09d2ab824e3_Cantor8%20Logo%20Blue.svg';

  const currentLogo = isLightHeader ? blueLogo : defaultLogo;

  return (
    <header className={`header ${isLightHeader ? 'is-light-section' : ''}`}>
      <div className="wrapper_header">
        <div className="flexbox_header">
          <div className="logo_box">
            <Link aria-label="logotype" href="/" className="logotype w-inline-block">
              <div
                className="svg_logo"
                style={{
                  opacity: 1,
                  backgroundImage: `url("${currentLogo}")`,
                }}
              />
            </Link>
          </div>

          <div className="menu">
            <Link data-line-reveal="" href="/" className="link_header w-inline-block">
              <div>
                <span className="line-inner" data-text="Home">
                  Home
                </span>
              </div>
            </Link>
            <Link data-line-reveal="" href="/products" className="link_header w-inline-block">
              <div>
                <span className="line-inner" data-text="Products">
                  Products
                </span>
              </div>
            </Link>
            <Link data-line-reveal="" href="/partners" className="link_header w-inline-block">
              <div>
                <span className="line-inner" data-text="Partners">
                  Partners
                </span>
              </div>
            </Link>
            <Link data-line-reveal="" href="/company" className="link_header w-inline-block">
              <div>
                <span className="line-inner" data-text="Company">
                  Company
                </span>
              </div>
            </Link>
          </div>

          <div className="right_menu">
            <Link href="/contact" className="button_primary w-inline-block">
              <div className="flex_button">
                <div className="text_header">
                  <span className="line-inner" data-text="Get in Touch">
                    Get in Touch
                  </span>
                </div>
                <div className="icon_arrow">
                  <div className="arrow_primary" />
                </div>
              </div>
            </Link>
          </div>

          <div className="hamburger_link">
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
  );
}