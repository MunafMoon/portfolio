import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { navigationItems, projectCategories, projects, skills } from "./data/portfolioData";
import styles from "./styles/App.module.css";

const sectionIds = navigationItems.map((item) => item.id);

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 140;
      let nextActiveSection = sectionIds[0];

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          nextActiveSection = id;
        }
      });

      setActiveSection(nextActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return projects;
    }
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handleNavClick = (id) => {
    setIsMenuOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <div className={styles.appShell}>
      <Navbar
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        navigationItems={navigationItems}
        onMenuToggle={() => setIsMenuOpen((open) => !open)}
        onNavigate={handleNavClick}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      <main className={styles.main}>
        <Hero onPrimaryAction={() => handleNavClick("projects")} onSecondaryAction={() => handleNavClick("contact")} />
        <About />
        <Skills skills={skills} />
        <Projects
          categories={projectCategories}
          filteredProjects={filteredProjects}
          onCategoryChange={setSelectedCategory}
          selectedCategory={selectedCategory}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
