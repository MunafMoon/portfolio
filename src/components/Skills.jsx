import styles from "../styles/Skills.module.css";

function Skills({ skills }) {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.headingBlock}>
        <span className={styles.kicker}>Tech Stack</span>
        <h2>Tools and technologies I use to deliver production-ready experiences.</h2>
      </div>

      <div className={styles.grid}>
        {skills.map((group) => (
          <article key={group.title} className={styles.card}>
            <h3>{group.title}</h3>
            <div className={styles.badges}>
              {group.items.map((skill) => (
                <span key={skill} className={styles.badge}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
