import { FiArrowUpRight, FiCode } from "react-icons/fi";
import styles from "../styles/ProjectCard.module.css";

function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <div className={styles.topMeta}>
        <span className={styles.category}>{project.category}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className={styles.tags}>
        {project.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className={styles.actions}>
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.primaryLink}>
          Live Demo
          <FiArrowUpRight />
        </a>
        <a href={project.sourceUrl} target="_blank" rel="noreferrer" className={styles.secondaryLink}>
          Source Code / Details
          <FiCode />
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
