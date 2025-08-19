import React from "react";
import Sidebar from "../components/Sidebar"
import Hero from "../components/Hero"
import Projects from "../components/Projects"
import Skills from "../components/Skills"
import ContactForm from "../components/Contactform"
import { useState, useEffect } from "react";


export default function Portfolio() {
const [darkMode, setDarkMode] = useState(true);


// Load saved theme from localStorage
useEffect(() => {
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
setDarkMode(savedTheme === "dark");
}
}, []);


// Save theme preference whenever it changes
useEffect(() => {
localStorage.setItem("theme", darkMode ? "dark" : "light");
}, [darkMode]);


return (
<div className={`flex flex-col md:flex-row min-h-screen font-sans ${darkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}>
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
    
      <div className="flex-1 p-6 space-y-12 overflow-y-auto">
          <Hero darkMode={darkMode} />
          <Projects darkMode={darkMode} />
          <Skills darkMode={darkMode} />
          <ContactForm darkMode={darkMode} />
      </div>
</div>
);
}