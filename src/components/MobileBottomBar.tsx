"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useConsultModal } from "@/components/ConsultModalContext";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const QUICK_REPLIES = [
  {
    id: "demo",
    label: "Book a Free Demo",
    reply:
      "We'd love to show you what Haberry Studio can build! Tap Contact below or call +918590186881 to book your free strategy & demo call.",
  },
  {
    id: "services",
    label: "Our Services",
    reply:
      "We handle Branding & Identity, Web & App Development, UI/UX, E-commerce Growth, Content Creation, and Performance Marketing under one roof.",
  },
  {
    id: "pricing",
    label: "Pricing & Timeline",
    reply:
      "Brand systems usually launch in 2–3 weeks, and custom Next.js websites or apps ship in 4–6 weeks with clear milestone quotes.",
  },
] as const;

export function MobileBottomBar() {
  const pathname = usePathname();
  const { riaOpen: chatOpen, closeRiaChat, toggleRiaChat } = useConsultModal();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi! I'm Ria from Haberry Studio. How can we help grow your brand?",
    },
  ]);
  const [draft, setDraft] = useState("");
  const chatWrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(0);

  useEffect(() => {
    if (!chatOpen) return;

    if (window.innerWidth > 768) {
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRiaChat();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-ria-trigger]")) return;
      if (
        chatWrapRef.current &&
        !chatWrapRef.current.contains(target)
      ) {
        closeRiaChat();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [chatOpen, closeRiaChat]);

  const sendMessage = (text: string, presetReply?: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    nextIdRef.current += 1;
    const userId = `u-${nextIdRef.current}`;
    nextIdRef.current += 1;
    const botId = `b-${nextIdRef.current}`;

    const userMsg: ChatMessage = {
      id: userId,
      sender: "user",
      text: trimmed,
    };
    const botReply: ChatMessage = {
      id: botId,
      sender: "bot",
      text:
        presetReply ??
        "Thanks for reaching out! Message us directly on WhatsApp (+918590186881) or email haberrydigital@gmail.com and our team will reply right away.",
    };

    setMessages((prev) => [...prev, userMsg, botReply]);
    setDraft("");
  };

  return (
    <>
      {/* Bottom-Left Chatbot Launcher & Popover */}
      <div ref={chatWrapRef} className="mobile-chatbot-wrap">
        {chatOpen && (
          <div
            id="mobile-chatbot-panel"
            className="mobile-chatbot-panel"
            role="dialog"
            aria-label="Ria — Haberry Studio chat assistant"
          >
            <div className="mobile-chatbot-head">
              <div>
                <strong>Ria</strong>
                <span>Haberry Studio Guide &bull; Replies in minutes</span>
              </div>
              <button
                type="button"
                className="mobile-chatbot-close"
                aria-label="Close chat"
                onClick={closeRiaChat}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 5 15 15M15 5 5 15" />
                </svg>
              </button>
            </div>

            <div className="mobile-chatbot-messages">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`mobile-chat-bubble mobile-chat-${msg.sender}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="mobile-chatbot-chips">
              {QUICK_REPLIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="mobile-chat-chip"
                  onClick={() => sendMessage(item.label, item.reply)}
                >
                  {item.label}
                </button>
              ))}
              <Link
                href={pathname === "/" ? "#contact" : "/#contact"}
                className="mobile-chat-chip mobile-chat-chip-cta"
                onClick={closeRiaChat}
              >
                Go to Contact &#8599;
              </Link>
            </div>

            <form
              className="mobile-chatbot-form"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(draft);
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask Ria a quick question..."
                aria-label="Ask Ria"
              />
              <button type="submit" aria-label="Send message">
                &#8593;
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          className={`mobile-fab-btn mobile-fab-chat${chatOpen ? " is-open" : ""}`}
          aria-label={chatOpen ? "Close chat with Ria" : "Chat with Ria"}
          aria-expanded={chatOpen}
          aria-controls="mobile-chatbot-panel"
          onClick={toggleRiaChat}
        >
          {chatOpen ? (
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5 15 15M15 5 5 15" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18.5 10.6a6.9 6.9 0 0 1-10.3 6L4 17.8l1.2-4.1A6.9 6.9 0 1 1 18.5 10.6Z" />
              <circle cx="8.5" cy="10.8" r="0.85" fill="currentColor" stroke="none" />
              <circle cx="11.2" cy="10.8" r="0.85" fill="currentColor" stroke="none" />
              <circle cx="13.9" cy="10.8" r="0.85" fill="currentColor" stroke="none" />
            </svg>
          )}
        </button>
      </div>

      {/* Bottom-Right Fixed Call & WhatsApp Icons */}
      <div className="mobile-fab-right" role="region" aria-label="Quick call and WhatsApp">
        <a
          href="tel:+918590186881"
          className="mobile-fab-btn mobile-fab-call"
          aria-label="Call Haberry Studio"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5.2 3.4h2.5l1.2 3-1.4 1.1a9.2 9.2 0 0 0 5 5l1.1-1.4 3 1.2v2.5a1.6 1.6 0 0 1-1.7 1.6A11.4 11.4 0 0 1 3.6 5.1a1.6 1.6 0 0 1 1.6-1.7Z" />
          </svg>
        </a>

        <a
          href="https://wa.me/918590186881"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-fab-btn mobile-fab-whatsapp"
          aria-label="WhatsApp Haberry Studio"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 2.8a7 7 0 0 0-6.1 10.4L3 17l3.9-.9A7 7 0 1 0 10 2.8Z" />
            <path d="M7.8 7.5c.3-.5.7-.5 1-.1l.6 1c.2.3.1.6-.1.9l-.3.4c.4.8 1.1 1.4 1.9 1.8l.4-.3c.3-.2.6-.3.9-.1l1 .6c.4.3.4.7-.1 1-.6.4-1.5.5-2.4.1a6.6 6.6 0 0 1-3.1-3.1c-.4-.9-.3-1.8.2-2.2Z" />
          </svg>
        </a>
      </div>
    </>
  );
}
