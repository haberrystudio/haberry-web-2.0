import { site } from "@/lib/site";

export function StudioMapSection() {
  return (
    <section className="map-section" aria-labelledby="haberry-map-title">
      <div className="map-inner" data-reveal="rise">
        <div className="map-head">
          <div>
            <p className="map-eyebrow">Visit Our Studio</p>
            <h2 id="haberry-map-title" className="map-title">
              Haberry Studio &mdash; Kasaragod, Kerala
            </h2>
          </div>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-open-link"
          >
            Open in Maps <span aria-hidden="true">&#8599;</span>
          </a>
        </div>

        <div className="map-frame">
          <iframe
            src={site.mapsEmbedUrl}
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Haberry Studio location map in Kasaragod"
          />
        </div>
      </div>
    </section>
  );
}
