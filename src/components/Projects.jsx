import ProjectCard from "./ProjectCard";
import styles from "../styles/Projects.module.css";

function Projects({ categories, filteredProjects, onCategoryChange, selectedCategory }) {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.topRow}>
        <div className={styles.headingBlock}>
          <span className={styles.kicker}>Projects</span>
          <h2>Selected work focused on product clarity, maintainable systems, and strong frontend execution.</h2>
        </div>
        <div className={styles.filters} role="tablist" aria-label="Project categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${selectedCategory === category ? styles.filterActive : ""}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
