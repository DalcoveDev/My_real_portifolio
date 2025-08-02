import { TypeAnimation } from 'react-type-animation';



export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-thin text-gray-900 dark:text-white mb-6 text-center">
        <TypeAnimation
          sequence={[
            "Hi, my name is ", 1000,
            "Hi, my name is Dalcove", 2000,
            "", 500,
          ]}
          wrapper="span"
          speed={60}
          repeat={Infinity}
          className="text-blue-600"
        />
      </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
          Full-Stack Developer | UI/UX Enthusiast | Tech Entrepreneur
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
          Full-stack developer and entrepreneur passionate about building clean,
           responsive apps that solve real-world problems through great 
          UI/UX and efficient backend systems..
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('projects')}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              View My Projects
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transform hover:scale-105 transition-all duration-200"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
