import React from "react";

function ContactForm({ darkMode }) {
return (
<div>
     <h3 className="text-2xl font-bold mb-6">Contact Me</h3>
    
     <form className="space-y-4 max-w-lg">
          <input type="text" placeholder="Your Name" className={`w-full border rounded-lg px-4 py-2 ${darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-gray-900 border-gray-300"}`} />
          <input type="email" placeholder="Your Email" className={`w-full border rounded-lg px-4 py-2 ${darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-gray-900 border-gray-300"}`} />
          <textarea placeholder="Message" rows="4" className={`w-full border rounded-lg px-4 py-2 ${darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-gray-900 border-gray-300"}`}></textarea>
          <button className={`${darkMode ? "bg-gray-200 text-gray-900 hover:bg-white" : "bg-gray-900 text-white hover:bg-gray-700"} px-6 py-2 rounded-lg`}>
              Send
          </button>
     </form>
</div>
);
}

export default ContactForm;