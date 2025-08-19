import React from "react";
import projects from '../data/projects'
import ProjectCard from "../components/ProjectCard"


function Projects({ darkMode }) {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">Projects</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj, idx) => (
          <ProjectCard key={idx} {...proj} darkMode={darkMode} />
        ))}
      </div>
    </div>
  );
}

export default Projects;

