import { ProjectCard } from "..";
import { mainProjectList, sideProjectList } from "./Project.data";
import "../../styles/projects/Project.sass";

const Project = () => (
  <div className="project-container">
    <span className="page-kicker">Selected work</span>
    <h1>Projects</h1>
    <section aria-labelledby="main-projects">
      <h2 id="main-projects">Main projects</h2>
      <div className="project-grid">
        {mainProjectList.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
    <section aria-labelledby="side-projects">
      <h2 id="side-projects">Side projects</h2>
      <div className="project-grid">
        {sideProjectList.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  </div>
);
export default Project;
