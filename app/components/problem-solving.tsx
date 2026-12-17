import { siHackerrank, siLeetcode } from "simple-icons";
import data from "../../data/problem-solving.json";
import BackToHomeLink from "./back-to-home-link";

const platformIcons = new Map([
  ["leetcode", siLeetcode.path],
  ["hackerrank", siHackerrank.path],
]);

const codeIconPath = "M8.7 5.7 2.4 12l6.3 6.3 1.4-1.4L5.2 12l4.9-4.9-1.4-1.4Zm6.6 0-1.4 1.4 4.9 4.9-4.9 4.9 1.4 1.4 6.3-6.3-6.3-6.3Z";

export default function ProblemSolving() {
  return (
    <main className="problem-page" aria-labelledby="problem-page-title">
      <header className="problem-hero">
        <div className="problem-page-inner">
          <BackToHomeLink className="problem-back" />
          <div className="problem-hero-content">
            <h1 id="problem-page-title">{data.title}</h1>
            <div className="problem-affiliation">
              <p className="problem-role">{data.affiliation.role}</p>
              <p>{data.affiliation.organization}</p>
              <p className="muted">{data.affiliation.group}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="problem-page-inner problem-grid">
        <section className="problem-section" aria-labelledby="coding-platforms">
          <h2 id="coding-platforms">Coding platforms</h2>
          <ul className="problem-list">
            {data.platforms.map(({ name, icon, href, detail }) => (
              <li key={href}>
                <a className="platform-link" href={href} target="_blank" rel="noopener noreferrer">
                  <svg className="platform-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                    <path d={platformIcons.get(icon) ?? codeIconPath} />
                  </svg>
                  <span className="platform-label">
                    <strong>{name}</strong>
                    {detail && <span className="problem-detail">{detail}</span>}
                  </span>
                  <span className="problem-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="problem-section" aria-labelledby="awards">
          <h2 id="awards">Awards &amp; Achievements</h2>
          {data.awards.length > 0 ? (
            <ul className="problem-list">
              {data.awards.map(({ name, detail, href, tooltip }, index) => (
                <li className="problem-award" key={name}>
                  {href ? (
                    <div className="problem-award-source">
                      <a
                        href={href}
                        className="problem-award-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-describedby={tooltip ? `award-tooltip-${index}` : undefined}
                      >
                        {name} <span className="problem-arrow" aria-hidden="true">↗</span>
                      </a>
                      {tooltip && (
                        <span className="problem-award-tooltip" id={`award-tooltip-${index}`} role="tooltip">
                          {tooltip}
                        </span>
                      )}
                    </div>
                  ) : <strong>{name}</strong>}
                  <p className="problem-detail">{detail}</p>
                </li>
              ))}
            </ul>
          ) : <p className="muted">No awards have been added yet.</p>}
        </section>
      </div>
    </main>
  );
}
