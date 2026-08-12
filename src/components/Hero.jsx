import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { socialLinks } from "../data/portfolioData";
import styles from "../styles/Hero.module.css";

const iconMap = {
  LinkedIn: FiLinkedin,
  GitHub: FiGithub,
  Email: FiMail
};

function Hero({ onPrimaryAction, onSecondaryAction }) {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.heroCopy}>
        <div className={styles.eyebrow}>Full Stack Engineer
           {/* | Frontend Focused */}
           </div>
        <h2 className={styles.title}>
          I don&apos;t assemble pages;
          <span className={styles.titleAccent}> I architect high-speed web engines.</span>
        </h2>
        <p className={styles.subtitle}>
          Frontend performance, scalable full-stack systems, and thoughtful UI engineering are at the center of how I ship.
        </p>

        <div className={styles.actions}>
          <button className={styles.primaryButton} onClick={onPrimaryAction}>
            View My Work
            <FiArrowRight />
          </button>
          <button className={styles.secondaryButton} onClick={onSecondaryAction}>
            Get in Touch
          </button>
        </div>

        <div className={styles.socialBar} aria-label="Social links">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.label];
            return (
              <a
                key={link.label}
                className={styles.socialLink}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
              >
                <Icon />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      <div className={styles.heroPanel}>
        <div className={styles.panelGlow} />
        <div className={styles.metricCard}>
          <span>Shipping focus</span>
          <strong>UI speed + system clarity</strong>
          <p>Building interfaces that feel sharp, stable, and easy to maintain as products grow.</p>
        </div>
        <div className={styles.codeCard}>
          <div className={styles.codeHeader}>
            <span />
            <span />
            <span />
          </div>
          <pre className={styles.codeBlock}>
            <code>{`const engineer = {
  frontend: "React ecosystem",
  backend: "Node + APIs",
  approach: "Clean, scalable, accessible"
};`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

export default Hero;
