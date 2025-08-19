import React from "react";
import { motion } from "framer-motion";


function Hero({ darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold mb-2">Hello 👋</h2>
      <p
        className={`${darkMode ? "text-gray-300" : "text-gray-600"} max-w-2xl`}
      >
        Final-year AI & ML engineering student with hands-on experience in
        machine learning, full-stack (MERN) development, and problem-solving.
        Eager to apply technical skills and innovative thinking in impactful
        projects.
      </p>
    </motion.div>
  );
}

export default Hero;
