'use client';

export default function CareerPositions() {
  return (
    <section id="positions">
      <div className="wrapper_general positions_spec">
        <div className="flex_positions">
          <div className="heading_open">
            <h1 className="h2 blue">Current Opportunities</h1>
          </div>
        </div>
        <div className="cms_positions">
          <div className="w-dyn-list">
            <div className="position_item w-dyn-empty">
              <div className="wrapper_position">
                <div className="position_title">
                  <div>No open positions at the moment</div>
                </div>
                <div className="rest_info">
                  <div className="location no_position">
                    <div>
                      If you believe you could contribute to the future of Artifex Labs, please send your CV and a short introduction to{' '}
                      <a href="mailto:reni@Artifex Labs.tech">reni@Artifex Labs.tech</a>.
                    </div>
                  </div>
                  <a
                    href="mailto:reni@Artifex Labs.tech?subject=Career"
                    className="arrow_link no_positions w-inline-block"
                  >
                    <img
                      src="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/69e8bba2ff6df15b4a373bec_arrow-diagonal.svg"
                      loading="lazy"
                      alt="Arrow diagonal pixelated, white, svg"
                      className="image gen_arrow"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}