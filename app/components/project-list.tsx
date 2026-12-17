import projects from "../../data/projects.json";

export default function ProjectList() {
  return (
    <ul className="project-list">
      {projects.map(({ id, name, category, technologies, highlights, links }) => (
        <li className="project-entry" key={id}>
          <div className="project-entry-heading">
            <div>
              <h2 className="project-title">{name}</h2>
              <p>{category}</p>
            </div>
            <div className="project-links">
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  className="project-link tile"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} for ${name}`}
                >
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <ul className="project-highlights">
            {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>

          <ul className="project-technologies" aria-label={`Technologies used in ${name}`}>
            {technologies.map((technology) => (
              <li className="pill project-technology" key={technology}>{technology}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
