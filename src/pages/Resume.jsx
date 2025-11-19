import React from "react";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Resume({ theme }) {
  const sectionBg =
    theme === "dark"
      ? "bg-gradient-to-br from-[#0f0f0f] via-[#0f1010] to-[#111111]"
      : "bg-gradient-to-br from-gray-50 to-gray-100";

  const textPrimary = theme === "dark" ? "text-white" : "text-gray-900";
  const subText = theme === "dark" ? "text-green-100" : "text-gray-700";
  const cardBg =
    theme === "dark"
      ? "bg-white/5 border-white/10"
      : "bg-white/60 border-gray-200";

  return (
    <div className={`min-h-screen py-12 px-6 ${sectionBg} transition-colors duration-700`}>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center"
        >
          <h1 className={`text-4xl font-bold ${textPrimary}`}>Resume</h1>
          <p className={`mt-2 text-lg ${subText}`}>
            Full-Stack Developer | React, Node.js, MongoDB
          </p>
          <a
            href="/Yetbarek_Resume.pdf"
            download
            className={`mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium border transition-all hover:scale-[1.05] active:scale-95 
             ${theme === "dark"
               ? "border-green-400 text-green-300 hover:bg-green-400/10 hover:shadow-[0_0_20px_rgba(0,255,140,0.4)] hover:text-green-200"
               : "border-green-600 text-green-700 hover:bg-green-100 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:text-green-900"
             }`}
          >
            <FaDownload /> Download PDF
          </a>
        </motion.div>

        {/* Education */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className={`rounded-2xl p-6 shadow-lg border ${cardBg} transition-colors duration-500`}
        >
          <h2 className={`text-2xl font-semibold mb-4 ${textPrimary}`}>Education</h2>
          <ul className={`${subText} space-y-3`}>
            <li>
              <strong>Canadian Business College</strong> — Full Stack Web Development, 2024
            </li>
            <li>
              <strong>Self-learning / Online Courses</strong> — React, Node.js, MongoDB, Tailwind
            </li>
          </ul>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className={`rounded-2xl p-6 shadow-lg border ${cardBg} transition-colors duration-500`}
        >
          <h2 className={`text-2xl font-semibold mb-4 ${textPrimary}`}>Experience</h2>
          <ul className={`${subText} space-y-3`}>
            <li>
              <strong>Full Stack Projects</strong> — Built scalable web apps using React, Node.js, and MongoDB. Developed task management, e-commerce, and blogging platforms.
            </li>
            <li>
              <strong>Intern / Freelance Work</strong> — Assisted clients with web solutions, API integration, and responsive design.
            </li>
          </ul>
        </motion.section>

        {/* Skills */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className={`rounded-2xl p-6 shadow-lg border ${cardBg} transition-colors duration-500`}
        >
          <h2 className={`text-2xl font-semibold mb-4 ${textPrimary}`}>Technical Skills</h2>
          <div className="flex flex-wrap gap-3">
            {[
              "React",
              "Node.js",
              "MongoDB",
              "Express",
              "Tailwind CSS",
              "JavaScript",
              "HTML",
              "CSS",
              "Git",
              "REST APIs",
            ].map((skill) => (
              <span
                key={skill}
                className={`px-3 py-1 rounded-full text-sm font-medium border ${
                  theme === "dark"
                    ? "border-green-400 text-green-300"
                    : "border-green-600 text-green-700"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center text-sm text-gray-400 mt-8"
        >
          © {new Date().getFullYear()} Yetbarek Temesgen — Built with React + Tailwind
        </motion.footer>
      </div>
    </div>
  );
}
