"use client";

import { useState, type FormEvent } from "react";

function buildContactWhatsAppUrl(name: string, email: string, whatsapp: string) {
  const details = [
    name.trim() ? `Name: ${name.trim()}` : "",
    email.trim() ? `Email: ${email.trim()}` : "",
    whatsapp.trim() ? `WhatsApp: ${whatsapp.trim()}` : "",
  ].filter(Boolean);

  const message =
    details.length > 0
      ? `Hi Haberry Studio!\n${details.join("\n")}`
      : "Hi Haberry Studio! I'd like to discuss a project.";

  return `https://wa.me/918590186881?text=${encodeURIComponent(message)}`;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildContactWhatsAppUrl(name, email, whatsapp);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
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
        <div className="contact-left" data-reveal="rise">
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
        <div className="contact-form-card" data-reveal="next">
          <h3>
            Leave your contacts
            <br />
            and we will contact you
          </h3>

          {submitted ? (
            <div className="contact-success" role="status">
              <p>
                Opening WhatsApp{name.trim() ? ` for ${name.trim()}` : ""} with
                your details. Our Kasaragod team will reply right away!
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-submit-btn"
              >
                Open WhatsApp
              </a>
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  aria-label="Your Name"
                />
              </label>

              <label className="contact-field">
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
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
