import { Arrow, CardLink } from "./card-link";

export default function AboutCard() {
  return (
    <CardLink href="/about-me" className="about" id="about">
      <div>
        <h2 className="label muted">About</h2>
        <p className="card-title">Passionate about software engineering and solving real-world problems through technology.</p>
      </div>
      <div className="row"><span className="muted">Read full bio</span><Arrow className="circle" /></div>
    </CardLink>
  );
}
