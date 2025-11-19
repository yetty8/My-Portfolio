// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaSun, FaMoon } from "react-icons/fa";
import { motion } from "framer-motion";
import "../App.css";

// ----------------------
// Projects Data
// ----------------------
export const projects = [
  {
    title: "Task Manager App",
    desc: "A full-stack task management app using React, Node.js, and MongoDB. Users can create, edit, and track tasks with real-time updates.",
    code: "https://github.com/yetty8/Task-Manager1",
    live: "https://statuesque-fairy-411f1a.netlify.app/",
    img: "/src/assets/task-manager.jpg",
  },
  {
    title: "Blog Platform",
    desc: "A full-stack blogging platform using Node.js, Express, MongoDB, and React. Users can create accounts, post articles, and comment.",
    code: "https://github.com/yetty8/MyBlog/tree/main/backend",
    live: "https://691cb92455d90605bd6ba323--grand-begonia-6a7b20.netlify.app/",
    img: "/src/assets/blog-platform.jpg",
  },
  {
    title: "E-commerce Store",
    desc: "An online store built with React, Redux, and Stripe integration for payments. Features product listing, cart, and checkout.",
    code: "https://github.com/yetty8/ecommerce-store",
    live: "https://691da651d7d1dc18ed447776--effulgent-panda-c40a11.netlify.app/",
    img: "/src/assets/ecommerce-store.jpg",
  },
  {
    title: "Portfolio Website",
    desc: "My personal portfolio site built with React and Tailwind CSS, showcasing my projects and skills.",
    code: "https://github.com/yetty8/portfolio-view",
    live: "https://691d973b2492f6e0e7da2b50--radiant-manatee-aca22a.netlify.app/",
    img: "/src/assets/portfolio.jpg",
  },
];

// ----------------------
// Animation Variants
// ----------------------
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// ----------------------
// Project Card Component
// ----------------------
const ProjectCard = ({ project, alt, theme }) => {
  const cardBg =
    theme === "dark"
      ? "border-white/6 bg-gradient-to-br from-[#070707]/30 to-[#0a0a0a]/20"
      : "border-gray-200 bg-white/60";

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
      className={`flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl border ${cardBg} shadow-lg`}
    >
      {/* Image */}
      <div className={`md:w-1/2 ${alt ? "md:order-2" : ""} flex justify-center`}>
        <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-xl overflow-hidden group">
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 ring-1 ring-transparent group-hover:ring-[#00ff88]/60 transition-all duration-300 pointer-events-none" />
        </div>
      </div>

      {/* Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h4 className={`text-xl font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
          {project.title}
        </h4>
        <p className={`mt-3 ${theme === "dark" ? "text-green-100" : "text-gray-700"}`}>{project.desc}</p>

        <div className="mt-4 flex flex-wrap gap-3 justify-center md:justify-start">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#001f12] text-[#00ff88] border border-[#00ff88]/10 hover:shadow-[0_6px_30px_rgba(0,255,136,0.12)] transition-all duration-300"
          >
            Live
          </a>

          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-white/10 text-sm transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/5"
          >
            Code
          </a>
        </div>
      </div>
    </motion.article>
  );
};

// ----------------------
// Theme Toggle Component
// ----------------------
const ThemeToggle = ({ theme, setTheme }) => {
  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className={`relative w-14 h-7 flex items-center rounded-full transition-colors duration-300 focus:outline-none
          ${theme === "dark" ? "bg-gray-700" : "bg-yellow-400"}
        `}
        aria-label="Toggle Dark Mode"
      >
        {/* Sliding circle */}
        <span
          className={`absolute left-1 w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300
            ${theme === "dark" ? "translate-x-7" : "translate-x-0"}
          `}
        />
        {/* Sun & Moon icons */}
        <FaSun
          className={`absolute left-1 text-yellow-400 w-4 h-4 transition-opacity duration-300 ${
            theme === "dark" ? "opacity-0" : "opacity-100"
          }`}
        />
        <FaMoon
          className={`absolute right-1 text-gray-700 w-4 h-4 transition-opacity duration-300 ${
            theme === "dark" ? "opacity-100" : "opacity-0"
          }`}
        />
      </button>
    </div>
  );
};

// ----------------------
// Home Component
// ----------------------
export default function Home() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href"))?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }, []);

  const sectionBg = theme === "dark"
    ? "bg-gradient-to-br from-[#0f0f0f] via-[#0f1010] to-[#111111]"
    : "bg-gradient-to-br from-gray-50 to-gray-100";
  const textPrimary = theme === "dark" ? "text-white" : "text-gray-900";
  const subText = theme === "dark" ? "text-green-100" : "text-gray-700";
  const subtleCard = theme === "dark" ? "bg-white/5 border-white/10" : "bg-white/60 border-gray-200";

  return (
    <div className={`min-h-screen transition-colors duration-700 ease-in-out ${sectionBg}`}>
      {/* Scroll Progress */}
      <div className="fixed top-0 left-0 w-full h-1 z-50">
        <div
          className="h-1 origin-left transition-all duration-200"
          style={{ width: `${progress}%`, background: "linear-gradient(90deg,#00ff88,#00c86b)", boxShadow: "0 0 12px rgba(0,255,136,0.25)" }}
        />
      </div>

      {/* Theme Toggle */}
      <ThemeToggle theme={theme} setTheme={setTheme} />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <div className="text-center md:text-left">
            <h1 className={`text-xl md:text-2xl font-semibold tracking-tight ${textPrimary}`}>
              Yetbarek Temesgen <span className="ml-1 text-xs md:text-sm text-gray-400">— Full-Stack Developer</span>
            </h1>
            <p className={`mt-1 text-sm ${subText}`}>
              Building robust web apps, debugging integrations, and shipping reliable MVPs.
            </p>
          </div>
          <div className="flex items-center gap-4 mt-2 md:mt-0">
            <a
              href="https://github.com/yetty8"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00ff88] transition-colors hover-spin"
            >
              <FaGithub className="w-7 h-7 md:w-8 md:h-8" />
            </a>
            <a
              href="https://www.linkedin.com/in/yetbarek-temesgen-b195526a/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00ff88] transition-colors hover-spin"
            >
              <FaLinkedin className="w-7 h-7 md:w-8 md:h-8" />
            </a>
          </div>
        </header>

        {/* Hero Section */}
        <motion.section className="relative mt-10 md:mt-16 grid md:grid-cols-2 gap-12 items-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <div className="relative flex justify-center md:justify-start">
            <div className="relative flex items-center justify-center w-fit">
              <div className="absolute inset-0 flex items-center justify-center z-0">
                <div className="w-52 h-52 md:w-72 md:h-72 rounded-full border-2 border-green-400/20 blur-[2px]" />
                <div className="w-60 h-60 md:w-80 md:h-80 rounded-full bg-green-400/10 blur-3xl opacity-40 absolute inset-0" />
                <div className="w-40 h-40 md:w-56 md:h-56 rounded-full border border-green-300/20 absolute inset-0" />
              </div>
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: "easeOut" }} className="relative z-10 w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden shadow-[0_0_30px_rgba(0,255,140,0.45)] border-4 border-green-400/30 transition-all duration-700">
                <img src="/src/assets/hero.jpg" alt="Yetbarek portrait" className="w-full h-full object-cover object-center" />
              </motion.div>
            </div>
          </div>
          <div className="relative z-10 space-y-6 text-center md:text-left">
            <h2 className={`text-4xl md:text-5xl font-extrabold leading-tight ${textPrimary}`}>
              Hi — I’m <span className="text-green-400 drop-shadow-[0_0_5px_rgba(0,255,140,0.7)]">Yetbarek</span>.
            </h2>
            <p className={`text-base md:text-lg max-w-xl ${subText}`}>
              I create bold, scalable digital experiences. Full-stack developer with a focus on <span className="text-green-400">React</span>, <span className="text-green-400">Node.js</span>, and <span className="text-green-400">MongoDB</span>.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-4">
              <Link
                to="/resume"
                className={`px-6 py-3 rounded-full font-medium border transition-all hover:scale-[1.05] active:scale-95 ${
                  theme === "dark"
                    ? "border-green-400 text-green-300 hover:bg-green-400/10 hover:shadow-[0_0_20px_rgba(0,255,140,0.4)] hover:text-green-200"
                    : "border-green-600 text-green-700 hover:bg-green-100 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:text-green-900"
                }`}
              >
                Resume
              </Link>

              <a
                href="https://691d973b2492f6e0e7da2b50--radiant-manatee-aca22a.netlify.app/"
                className={`px-6 py-3 rounded-full font-medium border transition-all hover:scale-[1.05] active:scale-95 ${
                  theme === "dark"
                    ? "border-green-400 text-green-300 hover:bg-green-400/10 hover:shadow-[0_0_20px_rgba(0,255,140,0.4)] hover:text-green-200"
                    : "border-green-600 text-green-700 hover:bg-green-100 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:text-green-900"
                }`}
              >
                View Live Portfolio
              </a>
            </div>
          </div>
        </motion.section>

        {/* ABOUT */}
        <section id="about" className="mt-10">
          <div className={`rounded-2xl p-8 shadow-xl border ${subtleCard} backdrop-blur-sm transition-colors duration-500`}>
            <h3 className={`text-2xl font-semibold mb-3 ${textPrimary}`}>About</h3>
            <p className={`${subText} leading-relaxed`}>
              I’m a practical full-stack developer focused on creating scalable
              web products. I collaborate end-to-end — from idea and architecture
              to testing and deployment. I care about performance, developer
              experience, and shipping reliable code that’s easy to maintain.
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mt-12">
          <h3 className={`text-3xl font-bold mb-6 text-center ${textPrimary}`}>Recent Work</h3>
          <div className="flex flex-col gap-12">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} alt={i % 2 === 1} theme={theme} />
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-12">
          <div className={`rounded-2xl p-8 shadow-xl border ${subtleCard} backdrop-blur-sm transition-colors duration-500`}>
            <h3 className={`text-2xl font-semibold mb-3 ${textPrimary}`}>Contact</h3>
            <p className={`${subText} mb-4`}>
              I’m open to collaborations, freelance projects, or full-time
              opportunities in web development.
            </p>
            <ul className={`${subText} space-y-2`}>
              <li>📍 Toronto, Canada</li>
              <li>
                ✉️{" "}
                <a href="mailto:yetbarek.tech@gmail.com" className="underline hover:text-[#00ff88]">
                  yetbarek.tech@gmail.com
                </a>
              </li>
              <li>📞 647-712-2233</li>
            </ul>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 text-center text-sm text-gray-400">
          <div className="flex justify-center gap-4 mb-3">
            <a
              href="https://github.com/yetty8"
              className="hover:text-[#00ff88] transition-colors hover-spin"
            >
              <FaGithub className="w-7 h-7 md:w-8 md:h-8" />
            </a>
            <a
              href="https://linkedin.com/in/yetbarektemesgen"
              className="hover:text-[#00ff88] transition-colors hover-spin"
            >
              <FaLinkedin className="w-7 h-7 md:w-8 md:h-8" />
            </a>
          </div>
          <div className="text-xs text-gray-500">
            © {new Date().getFullYear()} Yetbarek Temesgen — Built with React + Tailwind
          </div>
        </footer>
      </div>
    </div>
  );
}
