import Image from "next/image";

export function Navbar() {
  return (
    <header className="studio-header">
      <a className="studio-logo" href="#home" aria-label="Haberry Studio home">
        <Image
          src="/logos/Bold Black Haberry Wordmark-Photoroom.png"
          alt="haberry"
          width={2057}
          height={765}
          preload
          className="studio-wordmark-img"
        />
      </a>

      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#works">Works</a>
        <a href="#contact">Contact</a>
      </nav>

      <a className="studio-contact" href="mailto:hello@haberrystudio.com">
        Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
      </a>
    </header>
  );
}
