import type { ProjectItem } from "./Project.data";
import "../../styles/projects/ProjectCard.sass";

// A screenshot on top, then the name, one line about it, tech tags and a link
const ProjectCard = ({
  title,
  summary,
  tags,
  image,
  href,
  status,
}: ProjectItem) => (
  <article className="project-card">
    <div className="project-shot">
      <img src={image} alt={`Screenshot of ${title}`} loading="lazy" />
    </div>
    <div className="project-body">
      <h3>{title}</h3>
      <p>{summary}</p>
      <ul className="project-tags" aria-label="Built with">
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {href ? (
        <a
          className="project-link"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          Visit site ↗
        </a>
      ) : (
        <span className="project-status">{status}</span>
      )}
    </div>
  </article>
);
export default ProjectCard;
