import React from 'react';
import Chatbot from '../assets/logos/icons8-chatbot-48.png';
import Faceanlysis from '../assets/logos/icons8-face-analysis-50.png';
import Tourism from '../assets/logos/icons8-wise-old-man-50.png';

export default function Projects() {
  const projects = [
    {
      title: "AI Face Recognition App",
      description: "A web application that uses AI to recognize faces in images and videos, providing real-time analysis and insights.",
      techStack: ["React", "Node.js", "TensorFlow", "Express"],
      image: Faceanlysis,
      liveDemo: "#",
      github: "#"
    },
    {
      title: "AI-Powered Chatbot",
      description: "An intelligent chatbot application that uses natural language processing to provide customer support and answer queries.",
      techStack: ["React", "Node.js", "TensorFlow", "Express"],
      image: Chatbot,
      liveDemo: "#",
      github: "#"
    },
    {
      title: "Tourism Web App",
      description: "A beautiful AI-powered web app bridging the gap between tourism and technology.",
      techStack: ["React", "OpenWeather API", "USSD API", "AI", "Mapbox", "CSS Modules"],
      image: Tourism,
      liveDemo: "#",
      github: ""
    }
  ];

  return (
    <section id="projects" className="min-h-screen py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for creating amazing user experiences.
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="p-6">
                <div className="mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={project.image}
                    alt={`${project.title} icon`}
                    className="w-12 h-12 mx-auto"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-center leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-center gap-3">
                  <a
                    href={project.liveDemo}
                    className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="px-4 py-2 border-2 border-gray-300 text-sm text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 font-medium"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

