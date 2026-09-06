import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import profile from "../data/profile";
import profileImage from "../assets/profile/profile.png";

import "./Hero.css";

function Hero() {
  /* =========================
     MENU
  ========================= */

  const [menuOpen, setMenuOpen] = useState(false);

  /* =========================
     TYPING EFFECT
  ========================= */

  const roles = [
    "Data Analytics Enthusiast",
    "Aspiring Software Tester",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const typingSpeed = isDeleting ? 50 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(
          currentRole.substring(0, displayText.length + 1)
        );

        if (displayText === currentRole) {
          setIsDeleting(true);
        }
      } else {
        setDisplayText(
          currentRole.substring(0, displayText.length - 1)
        );

        if (displayText === "") {
          setIsDeleting(false);

          setRoleIndex(
            (prevIndex) => (prevIndex + 1) % roles.length
          );
        }
      }
    }, displayText === currentRole && !isDeleting ? 1400 : typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  /* =========================
     CONTACT MENU
  ========================= */

  const handleContact = () => {
    setMenuOpen(false);

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* =================================
            LEFT SIDE
        ================================= */}

        <motion.div
          className="hero-content"
          initial={{
            opacity: 0,
            x: -35,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >

          <p className="hero-introduction">
            Hello, I'm
          </p>

          <h1 className="hero-name">
            Nurain
            <br />
            <span>Batrissya</span>
          </h1>

          {/* TYPING ROLE */}

          <p className="hero-role">
            {displayText}
            <span className="typing-cursor">|</span>
          </p>

          <p className="hero-description">
            Driven by a passion for continuous learning
            and problem-solving, focused on delivering
            high quality, reliable results.
          </p>

          {/* SKILLS */}

          <div className="hero-skills">

            <span className="hero-skill">
              Power BI
            </span>

            <span className="hero-skill">
              SQL
            </span>

            <span className="hero-skill">
              Data Visualization
            </span>

            <span className="hero-skill">
              Manual Testing
            </span>

            <span className="hero-skill">
              React
            </span>

          </div>

          {/* BUTTONS */}

          <div className="hero-actions">

            <a
              href="#projects"
              className="hero-button hero-button-primary"
            >
              View My Projects
              <span>→</span>
            </a>

            <a
              href={profile.resumeFile}
              download
              className="hero-button hero-button-secondary"
            >
              Download Resume
            </a>

          </div>

          {/* SOCIAL */}

          <div className="hero-socials">

            <p>
              Let's connect
            </p>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
            <span>GH</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
            <span>IN</span>
            </a>

          </div>

        </motion.div>


        {/* =================================
            RIGHT SIDE
        ================================= */}

        <div className="hero-visual">

          <motion.div
            className="hero-profile-card"

            /* Card entrance */

            initial={{
              opacity: 0,
              x: 60,
              y: 25,
              scale: 0.95,
            }}

            /* Card floating animation */

            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
              y: [0, -10, 0, 6, 0],
            }}

            transition={{
              opacity: {
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              },

              x: {
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              },

              scale: {
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              },

              y: {
                duration: 8,
                delay: 1,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}

            whileHover={{
              y: -12,
              scale: 1.015,
            }}
          >

            {/* =================================
                CARD TOP
            ================================= */}

            <div className="hero-card-top">

              <div className="hero-card-top-left">

                <span></span>

                <p>
                  Available for Internship
                </p>

              </div>

              {/* THREE DOT MENU */}

              <div className="hero-card-menu-wrapper">

                <AnimatePresence>

                  {menuOpen && (

                    <motion.button
                      type="button"
                      className="hero-contact-menu"
                      onClick={handleContact}

                      initial={{
                        opacity: 0,
                        y: -8,
                        scale: 0.95,
                      }}

                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}

                      exit={{
                        opacity: 0,
                        y: -8,
                        scale: 0.95,
                      }}

                      transition={{
                        duration: 0.2,
                      }}
                    >
                      
                    </motion.button>

                  )}

                </AnimatePresence>

              </div>

            </div>


            {/* =================================
                PROFILE IMAGE
            ================================= */}

            <div className="hero-avatar-wrapper">

              <img
                src={profileImage}
                alt="Nurain Batrissya"
                className="hero-avatar"
              />

            </div>


            {/* =================================
                NAME
            ================================= */}

            <h2 className="hero-signature">
              Nurain Batrissya Yahya
            </h2>


            {/* =================================
                DIVIDER
            ================================= */}

            <div className="hero-card-divider"></div>


            {/* =================================
                CARD INFORMATION
            ================================= */}

            <div className="hero-card-footer">

              {/* EDUCATION */}

              <div className="hero-card-item">

                <div className="hero-card-icon">
                  🎓
                </div>

                <div>

                  <p>
                    Education
                  </p>

                  <strong>
                    Bachelor of
                    <br />
                    Software
                    <br />
                    Engineering
                  </strong>

                </div>

              </div>


              {/* UNIVERSITY */}

              <div className="hero-card-item">

                <div className="hero-card-icon">
                  📍
                </div>

                <div>

                  <p>
                    University
                  </p>

                  <strong>
                    Universiti
                    <br />
                    Pendidikan
                    <br />
                    Sultan Idris
                  </strong>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Hero;