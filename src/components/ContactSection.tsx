"use client";

import { useState, type FormEvent } from "react";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-inner">
        {/* Left Column */}
        <div className="contact-left">
          <div>
            <h2 id="contact-title" className="contact-headline">
              Ready?
              <br />
              Let&rsquo;s talk
            </h2>

            <div className="contact-direct-stack">
              <div className="contact-direct-row">
                <div className="contact-channel">
                  <span className="contact-channel-label">Call</span>
                  <a href="tel:+918590186881">+918590186881</a>
                </div>

                <div className="contact-channel">
                  <span className="contact-channel-label">Email</span>
                  <a href="mailto:haberrydigital@gmail.com">
                    haberrydigital@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-socials-block">
                <span className="contact-channel-label">Socials</span>
                <div className="contact-socials" aria-label="Social media links">
                  <a
                    href="https://wa.me/918590186881"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    aria-label="WhatsApp"
                  >
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 2.8a7 7 0 0 0-6.1 10.4L3 17l3.9-.9A7 7 0 1 0 10 2.8Z" />
                      <path d="M7.8 7.5c.3-.5.7-.5 1-.1l.6 1c.2.3.1.6-.1.9l-.3.4c.4.8 1.1 1.4 1.9 1.8l.4-.3c.3-.2.6-.3.9-.1l1 .6c.4.3.4.7-.1 1-.6.4-1.5.5-2.4.1a6.6 6.6 0 0 1-3.1-3.1c-.4-.9-.3-1.8.2-2.2Z" />
                    </svg>
                  </a>

                  <a
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    aria-label="Instagram"
                  >
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="3.5" y="3.5" width="13" height="13" rx="3.8" />
                      <circle cx="10" cy="10" r="3.1" />
                      <circle cx="13.8" cy="6.2" r="0.8" fill="currentColor" stroke="none" />
                    </svg>
                  </a>

                  <a
                    href="https://facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    aria-label="Facebook"
                  >
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11.6 17.5v-6.6h2.2l.4-2.6h-2.6V6.7c0-.7.2-1.3 1.3-1.3h1.4V3.1c-.3 0-1.1-.1-2.1-.1-2.1 0-3.4 1.2-3.4 3.5v1.8H6.5v2.6h2.3v6.6h2.8Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-bottom-row">
            <div className="contact-pixels" aria-hidden="true">
              <span className="px p1" />
              <span className="px p2" />
              <span className="px p3" />
              <span className="px p4" />
              <span className="px p5" />
              <span className="px p6" />
              <span className="px p7" />
              <span className="px p8" />
              <span className="px p9" />
              <span className="px p10" />
            </div>
          </div>
        </div>

        {/* Right White Form Card */}
        <div className="contact-form-card">
          <h3>
            Leave your contacts
            <br />
            and we will contact you
          </h3>

          {submitted ? (
            <div className="contact-success" role="status">
              <p>
                Thanks, <strong>{name}</strong>! We received your inquiry for{" "}
                <strong>{email}</strong> and our Kasargode team will get back to
                you shortly.
              </p>
              <button
                type="button"
                className="contact-submit-btn"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setWhatsapp("");
                }}
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <label className="contact-field">
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name*"
                  aria-label="Your Name"
                />
              </label>

              <label className="contact-field">
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email*"
                  aria-label="Email"
                />
              </label>

              <label className="contact-field">
                <input
                  type="tel"
                  name="whatsapp"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="WhatsApp Number"
                  aria-label="WhatsApp Number"
                />
              </label>

              <button type="submit" className="contact-submit-btn">
                <span>Submit Form</span>
                <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.5 3.5H4.8A1.8 1.8 0 0 0 3 5.3v7.9A1.8 1.8 0 0 0 4.8 15h7.9a1.8 1.8 0 0 0 1.8-1.8V7.5" />
                  <path d="M8.5 9.5 15 3M11.5 3H15v3.5" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
