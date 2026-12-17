import experienceData from "../../data/experience.json";

type Experience = {
  company: string;
  companyUrl: string;
  title: string;
  dates: string;
  arrangement: string;
  highlights?: string[];
  skills?: string;
};

const experiences: Experience[] = [experienceData.featuredRole, ...experienceData.roles];

export default function ExperienceList() {
  return (
    <ul className="experience-list">
      {experiences.map(({ company, companyUrl, title, dates, arrangement, highlights, skills }) => (
        <li className="experience-entry" key={company}>
          <div className="experience-entry-heading">
            <div>
              <h2 className="card-title">{title}</h2>
              <a className="experience-company" href={companyUrl}>{company}</a>
            </div>
            <span className="label dates">{dates}</span>
          </div>
          <p>{arrangement}</p>
          {highlights && (
            <ul className="experience-highlights">
              {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          )}
          {skills && <p>{skills}</p>}
        </li>
      ))}
    </ul>
  );
}
