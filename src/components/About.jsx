import { stats } from "../data/portfolioData";
import styles from "../styles/About.module.css";

function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.headingBlock}>
        <span className={styles.kicker}>About Me</span>
        <h2>Engineering digital products that balance scale, speed, and UX quality.</h2>
      </div>
      <div className={styles.content}>
        <p>
          I’m a developer focused on building scalable web applications with a strong frontend foundation. My work spans
          React-based architectures, state management, backend integrations, and the details that make interfaces fast,
          dependable, and easy for teams to evolve.
        </p>
        <div className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat} className={styles.statPill}>
              {stat}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
