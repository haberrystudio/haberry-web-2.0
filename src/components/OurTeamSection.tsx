import Image from "next/image";

export function OurTeamSection() {
  return (
    <section className="our-team-section" id="team" aria-labelledby="our-team-title">
      <h2 id="our-team-title" data-reveal="rise">Meet the Team</h2>
      <div className="our-team-stage" data-reveal="next">
        <Image
          src="/our-team-silhouettes.webp"
          alt="An illustrated team lineup with silhouettes of three men and one woman"
          width={1080}
          height={720}
          sizes="(max-width: 760px) 92vw, 700px"
          className="our-team-photo"
        />
      </div>
    </section>
  );
}
