import reactLogo from '../assets/logos/react3.webp';
import jsLogo from '../assets/logos/js1.webp';
import tailwindLogo from '../assets/logos/tailwind1.jpg';
import nodeLogo from '../assets/logos/nodejs2.webp';
import nextLogo from '../assets/logos/nextjs1.png';
import gitLogo from '../assets/logos/icons8-git-logo-50.png';
import figmaLogo from '../assets/logos/icons8-figma-50.png';
import mongoLogo from '../assets/logos/icons8-mongodb-50.png';

export default function About() {
  const skills = [
    { name: 'React', icon: reactLogo },
    { name: 'JavaScript', icon: jsLogo },
    { name: 'Tailwind CSS', icon: tailwindLogo },
    { name: 'Node.js', icon: nodeLogo },
    { name: 'Next.js', icon: nextLogo },
    { name: 'Git', icon: gitLogo },
    { name: 'Figma', icon: figmaLogo },
    { name: 'MongoDB', icon: mongoLogo },
  ];

  return (
    <section id="about" className="py-20 bg-white min-h-screen ">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
          <p className="text-lg text-gray-600 leading-relaxed">
  I'm a dedicated frontend developer with over 3 years of experience building responsive and user-friendly web applications. I enjoy transforming complex ideas into clean, intuitive interfaces using modern technologies.
</p>
<p className="text-lg text-gray-600 leading-relaxed mt-4">
  Outside of coding, I’m always exploring new tools, contributing to open-source, or sketching creative concepts over a good cup of coffee.
</p>

            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Problem Solver
              </span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Team Player
              </span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                Creative Thinker
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Skills & Technologies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="group p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 hover:scale-105 transition-all duration-200 cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-16 h-16 mx-auto mb-2 group-hover:scale-110 transition-transform duration-200"
                  />
                  <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600">
                    {skill.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
