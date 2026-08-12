import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import styles from "../styles/Navbar.module.css";

function Navbar({
  activeSection,
  isMenuOpen,
  navigationItems,
  onMenuToggle,
  onNavigate,
  onThemeToggle,
  theme
}) {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Primary">
        <button className={styles.brand} onClick={() => onNavigate("home")}>
          <span className={styles.brandMark}>MM</span>
          <span className={styles.brandText}>Munaf Mansuri</span>
        </button>

        <div className={styles.desktopLinks}>
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`${styles.navLink} ${activeSection === item.id ? styles.active : ""}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <button
            type="button"
            className={styles.menuToggle}
            onClick={onMenuToggle}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`${styles.mobilePanel} ${isMenuOpen ? styles.mobilePanelOpen : ""}`}
      >
        {navigationItems.map((item) => (
          <button
            key={item.id}
            className={`${styles.mobileLink} ${activeSection === item.id ? styles.active : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
