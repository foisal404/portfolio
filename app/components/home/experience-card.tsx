import experienceData from "../../../data/experience.json";
import { Arrow, CardLink } from "./card-link";

export default function ExperienceCard() {
  const { featuredRole, yearsLabel } = experienceData;

  return (
    <CardLink href="/experience" className="experience" id="experience">
      <div>
        <div className="row">
          <span className="label">Experience</span>
          <span className="pill label">{yearsLabel}</span>
        </div>
        <h2 className="card-title">{featuredRole.title}</h2>
        <p>{featuredRole.company}</p>
      </div>
      <div className="row"><span className="label dates">{featuredRole.dates}</span><Arrow className="circle" /></div>
    </CardLink>
  );
}
