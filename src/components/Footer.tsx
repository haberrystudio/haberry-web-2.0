import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <Image
        src="/footer-sky.webp"
        alt=""
        fill
        sizes="100vw"
        className="footer-sky"
      />
      <a className="footer-wordmark" href="#home" aria-label="Haberry Studio home">
        Haberry Studio<span aria-hidden="true">✦</span>
      </a>
      <Image
        src="/footer-foreground.png"
        alt=""
        fill
        sizes="100vw"
        className="footer-foreground"
      />
      <div className="footer-dark-layer" aria-hidden="true" />
    </footer>
  );
}
