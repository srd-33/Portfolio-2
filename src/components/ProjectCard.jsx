import React from "react";
import { motion } from "framer-motion";


function ProjectCard({ title, desc, link, darkMode }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.05 }}
      className={`rounded-2xl shadow-md p-6 transition hover:shadow-lg ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
      }`}
    >
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
        {desc}
      </p>
    </motion.a>
  );
}

export default ProjectCard;