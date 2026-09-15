'use client';
/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';

const TESTIMONIALS = [
  {
    name: 'Wook Lee',
    role: 'CEO at EDENA Capital Partners',
    quote:
      "Artifex Network's unique advantages in compliant privacy were clear to us, and Artifex Labs's positioning as the ecosystem's leading infrastructure provider is unmatched. Working with Philip and the team has been a fantastic experience and we at EDENA look forward to doing more with them in 2026 and beyond",
    photo:
      'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a053c7d21c8dd7f8642719a_images.avif',
  },
  {
    name: 'Evie Bennett',
    role: 'Cambridge University Blockchain Society',
    quote:
      'I really enjoyed working with Artifex Labs. They were proactive, easy to communicate with, and helped turn the idea into a polished experience that felt meaningful!',
    photo:
      'https://cdn.prod.website-files.com/69e8d4ff1e2b0b76c046017e/6a1c2b101f5da43c339e64f6_lance-reis-4rXKVYy-TOk-unsplash.avif',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const go = (delta: number) => {
    const next = ((current + delta) % TESTIMONIALS.length + TESTIMONIALS.length) % TESTIMONIALS.length;
    setCurrent(next);
  };

  return (
    <div className="testimonials" role="region" aria-roledescription="carousel" aria-label="Testimonials">
      <div className="flex_pag_nav">
        <div className="pagination_testimonials">
          {TESTIMONIALS.map((_, i) => (
            <div
              key={i}
              className={`pag_dot ${i === current ? 'active' : 'general_state'}`}
              data-idx={i}
              role="button"
              tabIndex={0}
              aria-current={i === current}
              aria-label={`View testimonial ${i + 1} of ${TESTIMONIALS.length}`}
              onClick={() => setCurrent(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setCurrent(i);
                }
              }}
            />
          ))}
        </div>
        <div className="arrow_testimonials_nav">
          <div
            className="arrow_testimonials left_arrow"
            role="button"
            tabIndex={0}
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                go(-1);
              }
            }}
          >
            <img
              src="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a01f963486bda9dd4d1e27c_arrow-left.png"
              loading="lazy"
              alt="Left arrow"
              className="image"
            />
          </div>
          <div
            className="arrow_testimonials right_arrow"
            role="button"
            tabIndex={0}
            aria-label="Next testimonial"
            onClick={() => go(1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                go(1);
              }
            }}
          >
            <img
              src="https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a01f909797738dc77a28826_5c90ce918ed3e0b7183d6e8e23012664_arrow-slider.png"
              loading="lazy"
              alt="Right arrow"
              className="image"
            />
          </div>
        </div>
      </div>
      <div className="w-dyn-list">
        <div role="list" className="testimonial_list w-dyn-items">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              role="listitem"
              className={`testimonial_item w-dyn-item ${i === current ? 'is-active' : ''}`}
            >
              <div className="flex_testimonial">
                <div className="author_info">
                  <div className="author_photo">
                    <img src={t.photo} loading="lazy" alt="" className="image" />
                  </div>
                  <div className="name_desc">
                    <div>{t.name}</div>
                    <div className="desc_box">
                      <div>{t.role}</div>
                    </div>
                  </div>
                </div>
                <div className="author_quote">
                  {/* Quote symbol removed - no more big blue " */}
                  <div className="quote_testimonial">{t.quote}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}