"use client";

import Image from "next/image";
import { useState } from "react";
import { useConsultModal } from "@/components/ConsultModalContext";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "services",
    question: "What services does Haberry Studio offer?",
    answer:
      "Brand identity, packaging, UI/UX design, Next.js web and software development, and performance marketing — all handled under one roof from our Kasargode studio.",
  },
  {
    id: "timeline",
    question: "How long does a typical project take?",
    answer:
      "Brand identities usually ship in 2 to 3 weeks, while custom websites, e-commerce stores, and web applications typically launch within 4 to 6 weeks.",
  },
  {
    id: "location",
    question: "Do you work outside Kasargode and Kerala?",
    answer:
      "Yes. While our studio is based in Kasargode, Kerala, we partner seamlessly with startups and growing brands across India, the UAE, Europe, and beyond.",
  },
  {
    id: "handoff",
    question: "Can you handle both design and development?",
    answer:
      "Absolutely. Every brand and interface we design moves directly into clean, fast production code in Next.js, React, or Shopify with zero handoff friction.",
  },
  {
    id: "pricing",
    question: "How do pricing and onboarding work?",
    answer:
      "After a quick discovery call, we share a clear milestone plan, timeline, and fixed project or monthly retainer quote tailored to your goals.",
  },
  {
    id: "support",
    question: "What happens after launch?",
    answer:
      "We stick around to monitor performance, ship ongoing improvements, and run SEO and digital marketing campaigns that keep compounding growth.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);
  const { openRiaChat } = useConsultModal();

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-inner">
        {/* Left Column: Heading + Warm Chat Card */}
        <div className="faq-left" data-reveal="rise">
          <div className="faq-heading-block">
            <p className="faq-eyebrow">
              FAQ
            </p>
            <h2 id="faq-title" className="faq-subtitle">
              Questions,
              <span>answered.</span>
            </h2>
            <p className="faq-subtext">
              Still unsure? Our Kasargode studio team replies within one
              business day.
            </p>
          </div>

          <div className="faq-chat-card">
            <div className="faq-chat-top">
              <span className="faq-chat-avatar">
                <Image
                  src="/avatar-2.webp"
                  alt="Haberry Studio advisor"
                  width={72}
                  height={72}
                />
              </span>
              <span className="faq-chat-spark" aria-hidden="true">
                &#10022;
              </span>
            </div>

            <h3>Ask Haberry</h3>
            <p>
              Our studio guide answers in minutes, and connects you directly
              with our creative leads.
            </p>

            <button
              type="button"
              className="faq-chat-btn"
              data-ria-trigger="true"
              onClick={openRiaChat}
            >
              Start a chat <span aria-hidden="true">&rsaquo;</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Accordion */}
        <div className="faq-list" data-reveal="next" role="region" aria-label="Frequently asked questions">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? "\u2212" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div id={`faq-panel-${item.id}`} className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
