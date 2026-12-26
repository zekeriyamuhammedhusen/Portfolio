import React, { useState, useEffect, useMemo } from "react";
import { portfolioMeta } from "../data/portfolioData";
import Reveal from "./Reveal";
import zakImage from "../resource/zak.jpg";
import { navigateToSection, sectionRoutes } from "../utils/sectionNavigation";

const Home = () => {
  const words = useMemo(() => [
    `Hi, I'm ${portfolioMeta.name.trim()}`,
    "MERN stack developer"
  ], []);

  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer;
    const currentWordIndex = loopNum % words.length;
    const currentFullWord = words[currentWordIndex];
    
    const handleType = () => {
      if (!isDeleting) {
        // Typing letters
        if (displayText.length < currentFullWord.length) {
          setDisplayText(currentFullWord.substring(0, displayText.length + 1));
        } else {
          // Finished typing, wait before starting deletion
          timer = setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        // Deleting letters
        if (displayText.length > 0) {
          setDisplayText(currentFullWord.substring(0, displayText.length - 1));
        } else {
          // Finished deleting, switch to next word
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
      }
    };

    const delta = isDeleting ? 40 : 100;
    
    timer = setTimeout(handleType, delta);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, words]);

  return (
    <section className="hero-section section-wrap" id="home">
      <div className="hero-container">

        <Reveal className="hero-right-reveal">
          <div className="hero-right">
            <div className="hero-image-frame">
              <span className="hero-image-glow" aria-hidden="true" />
              <img
                src={zakImage}
                alt={portfolioMeta.name}
                className="hero-photo"
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="hero-left-reveal" delay={120}>
          <div className="hero-left">

            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              Open to junior developer opportunities
            </div>

            {/* Alternating Typewriter Header */}
            <h1 className="hero-name">
              <span>{displayText}</span>
              <span className="typewriter-caret"></span>
            </h1>

            <p className="hero-location" style={{ marginTop: '1rem' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginRight: '4px', color: 'var(--brand-light)' }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              {portfolioMeta.location}
            </p>

            <p className="hero-summary">
              {portfolioMeta.summary}
            </p>

            <div className="hero-buttons">
              <a
                href={sectionRoutes.projects}
                className="btn-primary"
                onClick={(event) => navigateToSection(event, "projects")}
              >
                View Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>

              <a
                href={sectionRoutes.contact}
                className="btn-secondary"
                onClick={(event) => navigateToSection(event, "contact")}
              >
                Contact Me
              </a>

              <a
                href={`${process.env.PUBLIC_URL}/Zekeriya_Muhammedhusen_CV.pdf`}
                className="btn-secondary"
                download="Zekeriya_Muhammedhusen_CV.pdf"
              >
                Download CV
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              </a>
            </div>

            {/* Interactive Stats Cards */}
            <div className="hero-stats">
              <div className="hero-stat-card">
                <span className="hero-stat-num">MERN</span>
                <span className="hero-stat-label">Full-stack development</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-num">6</span>
                <span className="hero-stat-label">Featured projects</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-num">CS</span>
                <span className="hero-stat-label">Computer Science graduate</span>
              </div>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Home;
