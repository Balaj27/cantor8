'use client';

import { useState, useRef } from 'react';

export default function ContactPage() {
  const [formState, setFormState] = useState<'idle' | 'success' | 'error'>('idle');
  const [purposeError, setPurposeError] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const boxes = form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    if (!Array.from(boxes).some((b) => b.checked)) {
      setPurposeError(true);
      return;
    }
    setPurposeError(false);
    setFormState('success');
  };

  const handleEmailCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText('info@ArtifexLabs.tech');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCheckboxChange = () => {
    const form = formRef.current;
    if (!form) return;
    if (Array.from(form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')).some((b) => b.checked)) {
      setPurposeError(false);
    }
  };

  const purposes = ['Partnership', 'Product Inquiry', 'Integration', 'Research', 'Investment', 'General Inquiry', 'Other'];

  return (
    <main className="contact">
      <div className="wrapper_hero contact">
        <div className="heading_contact">
          <h1 className="h1 bigger">Let's Connect</h1>
        </div>

        <div className="contact_row">
          <div className="flex_contact">
            {/* LEFT — sticky info column (35%) */}
            <div className="contact_info">
              <div className="sticky_contacts">
                <div className="title_left">
                  <div className="title_get">Get in Touch</div>
                  <div className="p_get_ch">
                    <div className="p_gen">
                      Tell us what you're building, exploring or looking to solve, and we'll point you in the right direction.
                    </div>
                  </div>
                </div>
                <div className="contacts">
                  <div className="partnership_info">
                    <div className="title_contact">General & Partnership</div>
                    <a href="#" onClick={handleEmailCopy} className="contact_link w-inline-block">
                      <div>{copied ? 'Copied to clipboard' : 'info@Artifex Labs.tech'}</div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — form column (50%, right aligned) */}
            <div className="contact_form">
              <div className="form_box">
                <div className="form_wrapper w-form">
                  {formState === 'success' ? (
                    <div className="message_sent w-form-done">
                      <div>
                        Thanks for reaching out. We've received your message and everything has been successfully submitted. Our team will review your inquiry and get back to you shortly.
                      </div>
                    </div>
                  ) : (
                    <form
                      ref={formRef}
                      id="wf-form-Contact-Form"
                      name="wf-form-Contact-Form"
                      data-name="Contact Form"
                      method="get"
                      className="form_contact"
                      onSubmit={handleSubmit}
                    >
                      <div className="purpose_p">
                        <div className="title_chips">
                          <div className="cube_tag form_spec" />
                          <div className="title_form">Purpose of Inquiry</div>
                        </div>
                        <div>
                          <div className={`checkbox_group ${purposeError ? 'checkbox_group--invalid' : ''}`}>
                            {purposes.map((label) => {
                              const id = label.replace(/\s+/g, '-');
                              return (
                                <label key={label} className="w-checkbox checkbox_form">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom checkbox" />
                                  <input
                                    type="checkbox"
                                    id={id}
                                    name={id}
                                    onChange={handleCheckboxChange}
                                    style={{ opacity: 0, position: 'absolute', zIndex: -1 }}
                                  />
                                  <span className="checkbox_txt w-form-label">
                                    {label}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="contact_details">
                        <div className="title_chips">
                          <div className="cube_tag form_spec" />
                          <div className="title_form">Contact Details</div>
                        </div>
                        <div className="form_grid">
                          <FloatingInput id="First-name" label="First name*" type="text" required />
                          <FloatingInput id="Last-name" label="Last name*" type="text" required />
                          <FloatingInput id="E-mail-address" label="E-mail address*" type="email" required />
                          <FloatingInput id="Phone-number" label="Phone number*" type="tel" required />
                          <FloatingInput id="Company" label="Company name*" type="text" required />
                          <FloatingArea id="Message" label="Message*" required />
                        </div>
                        <div className="pp_submit">
                          <div className="button_wrap">
                            <button type="submit" className="button form_submit_anchor w-inline-block">
                              <div className="flex_button_general">
                                <div>
                                  <span className="line-inner" data-text="Send Message">Send Message</span>
                                </div>
                                <div className="arrow_button">
                                  <div className="arrow_icon" />
                                </div>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  )}
                  {formState === 'error' && (
                    <div className="error_form w-form-fail">
                      <div>Something went wrong. Please try again in a moment or contact us directly if the issue continues.</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

            {/* ===== Animated circuit lines (self-contained) ===== */}
      <div className="contact-lines-wrap" aria-hidden="true">
        <style>{`
          .contact-lines-wrap { position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
          .contact-lines-wrap svg { position: absolute; top: 0; right: 0; width: 100%; height: 100%; display: block; }
          .contact-lines-svg--faint { transform: translate(-10px, 15px); }
          .contact-line-pulse {
            fill: none;
            stroke: #ffffff;
            stroke-width: 1;
            stroke-linecap: round;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
            stroke-dasharray: 0.04 0.96;
            stroke-dashoffset: 0;
            animation: contact-line-pulse 3.2s linear infinite;
            filter: drop-shadow(0 0 6px rgba(255,255,255,0.4));
          }
          @keyframes contact-line-pulse { to { stroke-dashoffset: -1; } }
          @media (prefers-reduced-motion: reduce) { .contact-line-pulse { animation: none; } }
          @media (max-width: 991px) { .contact-lines-wrap { display: none; } }
        `}</style>

        <svg className="contact-lines-svg contact-lines-svg--main" viewBox="0 0 1053 774" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <path fill="none" d="M1053 0.50002H509.903C498.857 0.50002 489.903 9.45433 489.903 20.5V362.129C489.903 373.175 480.948 382.129 469.903 382.129H254.643C243.598 382.129 234.643 391.083 234.643 402.129V578.145C234.643 589.191 225.689 598.145 214.643 598.145H-286.829C-297.875 598.145 -306.829 589.191 -306.829 578.145V501.242C-306.829 490.197 -315.783 481.242 -326.829 481.242H-423.363C-434.409 481.242 -443.363 490.197 -443.363 501.242V753.5C-443.363 764.546 -452.317 773.5 -463.363 773.5H-730" stroke="url(#paint0_main)" strokeOpacity="0.55" />
          <path className="contact-line-pulse" pathLength={1} fill="none" d="M1053 0.50002H509.903C498.857 0.50002 489.903 9.45433 489.903 20.5V362.129C489.903 373.175 480.948 382.129 469.903 382.129H254.643C243.598 382.129 234.643 391.083 234.643 402.129V578.145C234.643 589.191 225.689 598.145 214.643 598.145H-286.829C-297.875 598.145 -306.829 589.191 -306.829 578.145V501.242C-306.829 490.197 -315.783 481.242 -326.829 481.242H-423.363C-434.409 481.242 -443.363 490.197 -443.363 501.242V753.5C-443.363 764.546 -452.317 773.5 -463.363 773.5H-730" stroke="#ffffff" strokeOpacity="0.85" strokeDasharray="0.04 0.96" strokeDashoffset="0" />
          <defs>
            <linearGradient id="paint0_main" x1="-588.802" y1="814.162" x2="1006.89" y2="-21.2455" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity="0" />
              <stop offset="0.5" stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <svg className="contact-lines-svg contact-lines-svg--faint" viewBox="0 0 1028 775" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <path fill="none" d="M1028 0.50002H484.903C473.857 0.50002 464.903 9.45432 464.903 20.5V362.623C464.903 373.668 455.948 382.623 444.903 382.623H229.643C218.598 382.623 209.643 391.577 209.643 402.623V578.919C209.643 589.964 200.689 598.919 189.643 598.919H-311.829C-322.875 598.919 -331.829 589.964 -331.829 578.919V501.864C-331.829 490.819 -340.783 481.864 -351.829 481.864H-448.363C-459.409 481.864 -468.363 490.819 -468.363 501.864V754.5C-468.363 765.546 -477.317 774.5 -488.363 774.5H-755" stroke="url(#paint0_faint)" strokeOpacity="0.15" />
          <path className="contact-line-pulse" pathLength={1} fill="none" d="M1028 0.50002H484.903C473.857 0.50002 464.903 9.45432 464.903 20.5V362.623C464.903 373.668 455.948 382.623 444.903 382.623H229.643C218.598 382.623 209.643 391.577 209.643 402.623V578.919C209.643 589.964 200.689 598.919 189.643 598.919H-311.829C-322.875 598.919 -331.829 589.964 -331.829 578.919V501.864C-331.829 490.819 -340.783 481.864 -351.829 481.864H-448.363C-459.409 481.864 -468.363 490.819 -468.363 501.864V754.5C-468.363 765.546 -477.317 774.5 -488.363 774.5H-755" stroke="#ffffff" strokeOpacity="0.6" strokeDasharray="0.04 0.96" strokeDashoffset="0" />
          <defs>
            <linearGradient id="paint0_faint" x1="-613.802" y1="815.214" x2="982.776" y2="-19.5773" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity="0" />
              <stop offset="0.5" stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </main>
  );
}

function FloatingInput({ id, label, type, required, span2 }: { id: string; label: string; type: string; required?: boolean; span2?: boolean }) {
  return (
    <div className={`form_field_wrap${span2 ? ' span-2' : ''}`}>
      <label htmlFor={id} className="floating_label">{label}</label>
      <input
        className="form_input floating_input w-input"
        maxLength={256}
        name={id}
        placeholder=" "
        type={type}
        id={id}
        required={required}
      />
    </div>
  );
}

function FloatingArea({ id, label, required, span2 }: { id: string; label: string; required?: boolean; span2?: boolean }) {
  return (
    <div className={`form_field_wrap form_field_wrap--area${span2 ? ' span-2' : ''}`}>
      <label htmlFor={id} className="floating_label area_label">{label}</label>
      <textarea
        required={required}
        placeholder=" "
        maxLength={900}
        id={id}
        name={id}
        className="form_input areabox floating_input w-input"
      />
    </div>
  );
}