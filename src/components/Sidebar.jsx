import React from "react";
import { Github, Linkedin, Mail, Sun, Moon } from "lucide-react";
import skanda from "../assets/skanda.jpg";

function Sidebar({ darkMode, setDarkMode }) {
  return (
    <div
      className={`${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      } w-full md:w-1/4 p-6 flex flex-col items-center sticky top-0 h-auto md:h-screen`}
    >
      <div className="flex flex-col items-center space-y-4">
        <div
          className={`w-24 h-24 rounded-full ${
            darkMode ? "bg-gray-700" : "bg-gray-300"
          }`}
        >
          <img
            src={skanda}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-gray-500"
          />
        </div>
        <h1 className="text-xl font-bold">Skanda R. Dixit</h1>
        <p className="text-sm text-center opacity-80">
          AI & ML Engineer | Full Stack Developer
        </p>
        <div className="flex space-x-4 mt-2">
          <a href="https://github.com/srd-33" target="_blank" rel="noreferrer">
            <Github className="hover:opacity-70" />
          </a>
          <a
            href="https://www.linkedin.com/in/skandadixit33"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin className="hover:opacity-70" />
          </a>
          <a href="mailto:skanda.learn@gmail.com">
            <Mail className="hover:opacity-70" />
          </a>
        </div>

        {/* Dark/Light Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mt-6 flex items-center space-x-2 border px-4 py-2 rounded-lg hover:opacity-80"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
