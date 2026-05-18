"use client";

import Image from "next/image";
import { useState } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    "Python",
    "Django",
    "DRF",
    "Go",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
    "Kubernetes",
    "GitLab",
    "Microservices",
    "Payment Gateway",
  ];

  return (
    <main className={darkMode ? "app dark" : "app light"}>
      {/* NAVBAR */}

      <nav className="navbar">
        <h2 className="logo">Robel.</h2>

        <div className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>

          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experience
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* HERO */}

      <section className="hero">
        <div className="hero-left">
          <span className="hero-tag">Software Engineer</span>

          <h1>
            Hi, I'm <span>Robel Hossain</span>
          </h1>

          <p className="hero-description">
            Backend-focused Software Engineer with experience in Fintech,
            Payment Gateway systems and scalable Microservices Architecture.
            Skilled in Python, Django, DRF, PostgreSQL, Docker and Kubernetes.
          </p>

          <div className="hero-buttons">
            <a
  href="/my_resume_porfolio.pdf"
  download="my_resume_porfolio.pdf"
  className="primary-btn"
>
  Download CV
</a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/robelhossain783"
              target="_blank"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/robel-hossain-395528248"
              target="_blank"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* IMAGE SECTION */}

        <div className="hero-right">
          <div className="image-wrapper">
            <Image
              src="/p1.jpg"
              alt="Robel Hossain"
              width={420}
              height={500}
              className="hero-image"
              priority
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section className="section" id="about">
        <div className="section-title">
          <span>About Me</span>

          <h2>Professional Summary</h2>
        </div>

        <div className="glass-card">
          <p>
  Backend-focused Software Engineer with professional experience in
  Fintech, Digital Banking and Payment Gateway systems. Skilled in
  designing, developing and maintaining scalable backend applications
  and microservices using Python, Django and Django REST Framework.
  Experienced in building secure and high-performance REST APIs,
  integrating third-party financial services and implementing
  business-critical features for platforms such as UCB One and
  Backoffice systems. Strong understanding of Microservices
  Architecture, API integration, PostgreSQL database optimization,
  Redis caching, Docker containerization and Kubernetes deployments.
  Also experienced in CI/CD pipeline management using GitLab for
  automated deployment and monitoring. Passionate about writing
  clean, maintainable and efficient code with a strong foundation
  in Object-Oriented Programming (OOP) and scalable backend system design.
</p>
</div>
      </section>

      {/* SKILLS */}

      <section className="section" id="skills">
        <div className="section-title">
          <span>My Expertise</span>

          <h2>Technical Skills</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}

      <section className="section" id="experience">
        <div className="section-title">
          <span>Career Journey</span>

          <h2>Experience</h2>
        </div>

        <div className="timeline">
          <div className="timeline-card">
            <span>2025 - Present</span>

            <h3>Junior Officer</h3>

            <h4>United Commercial Bank LTD.</h4>
            <p>
  Working as a Backend Developer at United Commercial Bank LTD. (UCBL),
  contributing to large-scale fintech and digital banking solutions.
  Responsible for developing and maintaining scalable microservices
  architecture for UCB One and Backoffice systems.

  Developing secure and optimized REST APIs using Django REST Framework,
  integrating third-party financial and payment gateway services, and
  implementing business-critical features for banking operations.

  Managing PostgreSQL database optimization, Redis caching and improving
  application performance for high-traffic systems. Building and deploying
  containerized applications using Docker and Kubernetes while collaborating
  on CI/CD pipelines through GitLab for automated deployment and monitoring.
</p>
          </div>

          <div className="timeline-card">
            <span>2024 - 2025</span>

            <h3>Software Engineer</h3>

            <h4>Upay</h4>
            <p>
  Developed and maintained fintech microservices for digital financial
  solutions including fund transfer, bill payment, transaction limit
  checking and customer-related services. Designed and implemented secure
  REST APIs using Django REST Framework for seamless integration with
  payment gateway and banking systems. Worked on scalable backend
  architecture, optimized database queries using PostgreSQL and ensured
  reliable service communication within microservices environments while
  maintaining performance, security and system stability.
</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section className="section" id="contact">
        <div className="section-title">
          <span>Get In Touch</span>

          <h2>Contact Me</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h4>Email</h4>

            <p>robelhossain783@gmail.com</p>
          </div>

          <div className="contact-card">
            <h4>Phone</h4>

            <p>01303750286</p>
          </div>

          <div className="contact-card">
            <h4>Location</h4>

            <p>Dhaka, Bangladesh</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <p>© 2026 Robel Hossain. All rights reserved.</p>
      </footer>
    </main>
  );
}