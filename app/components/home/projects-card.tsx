import { Arrow, CardLink } from "./card-link";

export default function ProjectsCard() {
  return (
    <CardLink href="/projects" className="projects" id="projects">
      <div className="row">
        <span className="label">ERP · Fintech · Cloud</span>
        <span className="pill label"> 4+ shipped</span>
      </div>
      <div>
        <h2 className="display">Projects</h2>
        <p>Production web, mobile &amp; cloud systems built for scale.</p>
      </div>
      <div className="row"><span>Explore case studies</span><Arrow className="circle" /></div>
    </CardLink>
  );
}
