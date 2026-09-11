import PixelTransition from '@/components/PixelTransition';
import type { ProductDetailData } from '@/lib/products-detail';

export default function ProductDetail({ p }: { p: ProductDetailData }) {
  return (
    <>
      {/* --- HERO --- */}
      <main className="hero_section product_template_page">
        <div className="template_product">
          <div className="left_info">
            <div className="heading_template"><h1 className="h1">{p.title}</h1></div>
            <div className="desc_template"><div className="p_gen">{p.heroDesc}</div></div>
            <div className="box_short">
              <div className="left_side_template">
                <div className="left_capt">
                  <div className="title_cap">{p.highlightLeft.title}</div>
                  <div className="text_cap">{p.highlightLeft.text}</div>
                </div>
              </div>
              <div className="right_capt">
                {p.highlightsRight.map((h) => (
                  <div className="left_capt" key={h.title}>
                    <div className="title_cap">{h.title}</div>
                    <div className="text_cap">{h.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="right_visual">
            <div className="video_visual">
              {p.video ? (
                <video autoPlay loop muted playsInline poster={p.poster} className="video" src={p.video} />
              ) : (
                <img src={p.img} alt={p.title} className="video" />
              )}
            </div>
          </div>
        </div>
      </main>

      {/* --- OPERATIONAL CAPABILITIES (black) --- */}
      <section id="second-grid" className="opertional">
        <div className="wrapper_gen operational_wrap">
          <div className="flex_opertional">
            <div className="flex_second">
              <div className="tag_txt"><div className="cube_tag" /><div>{p.sectionTag}</div></div>
              <div className="heading_opertional"><h2 className="h2">Operational<br />Capabilities</h2></div>
            </div>
            <div className="list_opertional">
              <div className="op_p"><div>{p.operationalIntro}</div></div>
              <div className="right_list">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="list_capabilities_cms w-dyn-item">
                      {p.capabilities.map((c) => (
                        <div className="list_capabilities" key={c}>
                          <div><div className="cube_tag" /></div>
                          <div className="list_title"><div>{c}</div></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="transition_cubes">
          <PixelTransition from="#000000" to="#047857" triggerId="second-grid" targetId="properties-section" seed={7} />
        </div>
      </section>

      {/* --- SYSTEM PROPERTIES (emerald, staggered grid) --- */}
      <section id="properties-section" className="properties">
        <div className="wrapper_gen template">
          <div className="middle_properties"><h2 className="h2 properties_heading">System<br />Properties</h2></div>
          <div className="grid_properties">
            <div className="w-dyn-list">
              <div role="list" className="w-dyn-items">
                <div role="listitem" className="grid_system w-dyn-item">
                  {p.properties.map((prop, i) => (
                    <div className="card_box" key={prop.title}>
                      <div className="top_side_card"><div className="number_card">{i + 1}</div></div>
                      <div className="title_desc_card">
                        <div className="title_card_temp">{prop.title}</div>
                        <div className="desc_card_temp">{prop.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}