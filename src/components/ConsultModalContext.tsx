"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

export type ConsultModalVariant = "project" | "strategy";

interface ConsultModalContextValue {
  openConsultModal: (variant?: ConsultModalVariant) => void;
  closeConsultModal: () => void;
  riaOpen: boolean;
  openRiaChat: () => void;
  closeRiaChat: () => void;
  toggleRiaChat: () => void;
}

const ConsultModalContext = createContext<ConsultModalContextValue | null>(
  null,
);

export function useConsultModal() {
  const ctx = useContext(ConsultModalContext);
  if (!ctx) {
    throw new Error("useConsultModal must be used inside ConsultModalProvider");
  }
  return ctx;
}

interface OpenConsultModalButtonProps {
  variant?: ConsultModalVariant;
  className?: string;
  children: ReactNode;
}

export function OpenConsultModalButton({
  variant = "project",
  className,
  children,
}: OpenConsultModalButtonProps) {
  const { openConsultModal } = useConsultModal();

  return (
    <button
      type="button"
      className={
        className ? `consult-trigger-btn ${className}` : "consult-trigger-btn"
      }
      onClick={() => openConsultModal(variant)}
    >
      {children}
    </button>
  );
}

export function OpenRiaChatButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { openRiaChat } = useConsultModal();

  return (
    <button
      type="button"
      data-ria-trigger="true"
      className={
        className ? `consult-trigger-btn ${className}` : "consult-trigger-btn"
      }
      onClick={openRiaChat}
    >
      {children}
    </button>
  );
}

const VARIANT_COPY: Record<
  ConsultModalVariant,
  { badge: string; subtitle: string }
> = {
  project: {
    badge: "FREE CONSULTATION",
    subtitle: "Leave your number and our team will call you back.",
  },
  strategy: {
    badge: "FREE STRATEGY CALL",
    subtitle: "Leave your number and our strategy team will call you back.",
  },
};

export function ConsultModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [riaOpen, setRiaOpen] = useState(false);
  const [variant, setVariant] = useState<ConsultModalVariant>("project");
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const openConsultModal = useCallback(
    (nextVariant: ConsultModalVariant = "project") => {
      setVariant(nextVariant);
      setError("");
      setSubmitted(false);
      setOpen(true);
    },
    [],
  );

  const closeConsultModal = useCallback(() => {
    setOpen(false);
  }, []);

  const openRiaChat = useCallback(() => {
    setRiaOpen(true);
  }, []);

  const closeRiaChat = useCallback(() => {
    setRiaOpen(false);
  }, []);

  const toggleRiaChat = useCallback(() => {
    setRiaOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const formattedNumber = `${countryCode.trim() || "+91"} ${phone.trim()}`;
  const whatsappText = encodeURIComponent(
    `Hi Haberry Studio!${name.trim() ? ` I'm ${name.trim()}.` : ""} Please call me back at ${formattedNumber} for a ${variant === "strategy" ? "free strategy call" : "project consultation"}.`,
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    setError("");
    window.open(
      `https://wa.me/918590186881?text=${whatsappText}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setCountryCode("+91");
    setError("");
    setOpen(false);
  };

  const copy = VARIANT_COPY[variant];

  return (
    <ConsultModalContext.Provider
      value={{
        openConsultModal,
        closeConsultModal,
        riaOpen,
        openRiaChat,
        closeRiaChat,
        toggleRiaChat,
      }}
    >
      {children}

      {open && (
        <div
          className="consult-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeConsultModal();
          }}
        >
          <div
            className="consult-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="consult-modal-title"
          >
            <div className="consult-modal-top">
              <span className="consult-modal-badge">{copy.badge}</span>
              <button
                type="button"
                className="consult-modal-close"
                aria-label="Close modal"
                onClick={closeConsultModal}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 5l10 10M15 5 5 15" />
                </svg>
              </button>
            </div>

            <h2 id="consult-modal-title" className="consult-modal-heading">
              LET&rsquo;S GROW YOUR
              <br />
              BRAND
            </h2>

            <p className="consult-modal-subtitle">{copy.subtitle}</p>

            {submitted ? (
              <div className="consult-modal-success" role="status">
                <p>
                  Thanks{name.trim() ? `, ${name.trim()}` : ""}! Our Kasaragod
                  team received your request and will call{" "}
                  <strong>{formattedNumber}</strong> shortly.
                </p>
                <div className="consult-modal-success-actions">
                  <a
                    href={`https://wa.me/918590186881?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="consult-modal-submit"
                  >
                    Chat on WhatsApp <span aria-hidden="true">&#8599;</span>
                  </a>
                  <button
                    type="button"
                    className="consult-modal-done-btn"
                    onClick={resetAndClose}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form className="consult-modal-form" onSubmit={handleSubmit}>
                <input
                  ref={nameInputRef}
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="consult-modal-input"
                />

                <div className="consult-modal-phone-row">
                  <input
                    type="text"
                    name="countryCode"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country code"
                    className="consult-modal-input consult-modal-code"
                  />
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Phone number"
                    aria-label="Phone number"
                    className="consult-modal-input consult-modal-phone"
                  />
                </div>

                {error && (
                  <p className="consult-modal-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="consult-modal-submit-wrap">
                  <button type="submit" className="consult-modal-submit">
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </ConsultModalContext.Provider>
  );
}
