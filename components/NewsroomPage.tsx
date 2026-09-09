/* eslint-disable @next/next/no-img-element */

const NEWS = [
  {
    tag: 'Partnership',
    date: '5.13.2026',
    title: 'Banking Africa: Artifex Labs Moves Deeper Into Africa’s Mobile Money Sector via Yiksi Limited',
    href: 'https://markets.businessinsider.com/news/currencies/banking-africa-Artifex Labs-moves-deeper-into-africa-s-mobile-money-sector-via-yiksi-limited-1036144365',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a05fdea622279e38bf49881_Somalia%203%20(1).avif',
    alt: 'Banking Africa: Artifex Labs Moves Deeper Into Africa’s Mobile Money Sector via Yiksi Limited',
  },
  {
    tag: 'Product',
    date: '4.23.2026',
    title: 'Canton Network Powers First Ever Private Payroll for Institutions',
    href: 'https://www.canton.network/canton-network-press-releases/canton-network-powers-first-ever-private-payroll-for-institutions',
    img: 'https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a0608d81c1e346e1f5c4b37_0f52cc4426a1d7a43cb00bef5631075a_if-non-cover.avif',
    alt: 'Blue icon of five simplified human figures standing in a group, symbolizing a community or team.',
  },
  {
    tag: 'Partnership',
    date: '2.18.2026',
    title: 'EDENA Launches World’s First Autonomic Financial OS for Global Sovereign Wealth',
    href: 'https://www.reuters.com/press-releases/edena-first-autonomic-financial-os-global-sovereign-wealth-2026-02-18/',
    img: 'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a0603c2555097481cdd7855_https___press-release-generator-production.s3.us-west-1.amazonaws.avif',
    alt: 'EDENA Launches World’s First Autonomic Financial OS for Global Sovereign Wealth',
  },
];

export default function NewsroomPage() {
  return (
    <main className="news_page">
      <div className="wrapper_gen news_external">
        <div>
          <h1 className="h1 blue newsrooms_external">Newsroom</h1>
        </div>

        <div className="cms_grid_in">
          <div className="w-dyn-list">
            <div role="list" className="grid_newsroom w-dyn-items">
              {NEWS.map((n) => (
                <div role="listitem" className="newsroom_item w-dyn-item" key={n.href}>
                  <div className="tags_higlight">
                    <div className="news_tag">{n.tag}</div>
                    <div className="news_tag">{n.date}</div>
                  </div>
                  <div className="news_title_outside">
                    <div>{n.title}</div>
                  </div>
                  <div className="wrap_link">
                    <a
                      aria-label="Read Article"
                      href={n.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text_news_link"
                    >
                      Read more
                    </a>
                  </div>
                  <div className="cover_square">
                    <img src={n.img} loading="lazy" alt={n.alt} className="image" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}