import { Arrow, CardLink } from "./card-link";

export default function ExperienceCard() {
  return (
    <CardLink href="/experience" className="experience" id="experience">
      <div>
        <span className="label">Experience</span>
        <h2 className="card-title">Junior Software Engineer</h2>
        <p>Flynest Global PLC</p>
      </div>
      <div className="row"><span className="label dates">Sep 2025 – Oct 2026</span><Arrow className="circle" /></div>
    </CardLink>
  );
}
