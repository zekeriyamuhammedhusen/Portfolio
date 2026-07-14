import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { pathSections, scrollToSection, sectionRoutes } from "./utils/sectionNavigation";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    const handleRouteScroll = () => {
      const hashSection = window.location.hash.replace("#", "");
      const currentSection = hashSection || pathSections[window.location.pathname] || "home";

      if (hashSection && sectionRoutes[hashSection]) {
        window.history.replaceState({}, "", sectionRoutes[hashSection]);
      }

      window.requestAnimationFrame(() => {
        scrollToSection(currentSection, { behavior: "auto" });
      });
    };

    handleRouteScroll();
    window.addEventListener("popstate", handleRouteScroll);

    return () => {
      window.removeEventListener("popstate", handleRouteScroll);
    };
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Home />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
