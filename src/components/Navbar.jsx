import React, { useState, useEffect } from "react";
import { portfolioMeta } from "../data/portfolioData";
import SocialLinks from "./SocialLinks";
import { navigateToSection, sectionRoutes } from "../utils/sectionNavigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  // ScrollSpy logic to highlight the active section link on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "contact"];
      const scrollPosition = window.scrollY + 160; // offset for header height

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run initially on mount

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        
        {/* Logo / Brand */}
        <a
          href={sectionRoutes.home}
          className="brand"
          onClick={(event) => navigateToSection(event, "home", closeMenu)}
        >
          <span className="brand-dot" aria-hidden="true"></span>
          {portfolioMeta.name}
        </a>

        {/* Navigation Links */}
        <ul
          id="primary-navigation"
          className={`site-links ${menuOpen ? "active" : ""}`}
        >
          <li>
            <a
              href={sectionRoutes.home}
              className={activeSection === "home" ? "active" : ""}
              onClick={(event) => navigateToSection(event, "home", closeMenu)}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href={sectionRoutes.about}
              className={activeSection === "about" ? "active" : ""}
              onClick={(event) => navigateToSection(event, "about", closeMenu)}
            >
              About
            </a>
          </li>

          <li>
            <a
              href={sectionRoutes.projects}
              className={activeSection === "projects" ? "active" : ""}
              onClick={(event) => navigateToSection(event, "projects", closeMenu)}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href={sectionRoutes.skills}
              className={activeSection === "skills" ? "active" : ""}
              onClick={(event) => navigateToSection(event, "skills", closeMenu)}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href={sectionRoutes.contact}
              className={activeSection === "contact" ? "active" : ""}
              onClick={(event) => navigateToSection(event, "contact", closeMenu)}
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Right side actions */}
        <div className="nav-actions">
          <SocialLinks compact className="nav-socials" />
          <a
            href={sectionRoutes.contact}
            className="nav-cta"
            onClick={(event) => navigateToSection(event, "contact", closeMenu)}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger menu */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span className="burger-bar" aria-hidden="true"></span>
          <span className="burger-bar" aria-hidden="true"></span>
          <span className="burger-bar" aria-hidden="true"></span>
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
