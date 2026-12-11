import Image from "next/image";

interface TeamTaskPill {
  id: string;
  label: string;
  tone: "red" | "indigo" | "amber" | "teal";
  layer: "front" | "back";
  left: string;
  top: string;
}

const TEAM_PILLS: TeamTaskPill[] = [
  {
    id: "social-campaign",
    label: "Add Social Campaign",
    tone: "red",
    layer: "back",
    left: "0.5%",
    top: "52%",
  },
  {
    id: "brand-system",
    label: "Design Brand System",
    tone: "indigo",
    layer: "front",
    left: "1%",
    top: "68%",
  },
  {
    id: "user-flow",
    label: "Audit User Flow",
    tone: "teal",
    layer: "back",
    left: "2%",
    top: "83%",
  },
  {
    id: "strategic-planning",
    label: "Kick Off Strategic Planning",
    tone: "amber",
    layer: "front",
    left: "19%",
    top: "56%",
  },
  {
    id: "brainstorm-campaign",
    label: "Brainstorm New Campaign",
    tone: "indigo",
    layer: "back",
    left: "16%",
    top: "71.5%",
  },
  {
    id: "design-workshop",
    label: "Kick Off Design Workshop",
    tone: "teal",
    layer: "front",
    left: "13%",
    top: "84%",
  },
  {
    id: "launch-identity",
    label: "Launch Brand Identity",
    tone: "amber",
    layer: "front",
    left: "39%",
    top: "60%",
  },
  {
    id: "content-reels",
    label: "Create Content Reels",
    tone: "teal",
    layer: "back",
    left: "44.5%",
    top: "73%",
  },
  {
    id: "production-build",
    label: "Ship Production Build",
    tone: "red",
    layer: "front",
    left: "36%",
    top: "84.5%",
  },
  {
    id: "systems-processes",
    label: "Combine Systems And Processes",
    tone: "indigo",
    layer: "front",
    left: "75.5%",
    top: "61.5%",
  },
  {
    id: "sprint-review",
    label: "Design Sprint Review",
    tone: "red",
    layer: "back",
    left: "67.5%",
    top: "74%",
  },
  {
    id: "growth-funnel",
    label: "Create Launch Playbook",
    tone: "red",
    layer: "front",
    left: "60.5%",
    top: "85%",
  },
];

function CheckCircleIcon() {
  return (
    <span className="our-team-pill-check" aria-hidden="true">
      <svg viewBox="0 0 18 18" fill="none">
        <circle
          cx="9"
          cy="9"
          r="7.25"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="m5.7 9.15 2.15 2.15 4.45-4.5"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function OurTeamSection() {
  return (
    <section
      className="our-team-section"
      id="team"
      aria-labelledby="our-team-title"
    >
      <div className="our-team-header">
        <span className="our-team-eyebrow">Our Team</span>
        <h2 id="our-team-title">We stand for teams</h2>
      </div>

      <div className="our-team-stage">
        <div className="our-team-photo-wrap">
          <Image
            src="/our-team-lineup.webp"
            alt="Haberry Studio creative, engineering, and strategy team"
            width={1277}
            height={578}
            className="our-team-photo"
          />
        </div>

        <ul className="our-team-pills" aria-label="Team workflow highlights">
          {TEAM_PILLS.map((pill) => (
            <li
              key={pill.id}
              className={`our-team-pill our-team-pill-${pill.tone} our-team-pill-${pill.layer}`}
              style={{ left: pill.left, top: pill.top }}
            >
              <CheckCircleIcon />
              <span>{pill.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="our-team-bottom-bar" aria-hidden="true" />
    </section>
  );
}
