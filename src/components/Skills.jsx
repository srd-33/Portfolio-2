import React from "react";
import skills from "../data/skills"


function Skills({ darkMode }) {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">Skills</h3>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className={`${
              darkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-gray-900"
            } px-3 py-1 rounded-full text-sm font-medium hover:opacity-80`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;