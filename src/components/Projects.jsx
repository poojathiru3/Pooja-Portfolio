import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {

  const projects = [

  {
    title: "AI Chatbot",
  desc: "Dual-language AI chatbot with voice interaction built using Gemini API and Flask.",
  tech: "Python • Flask • Gemini API • Speech Recognition",
  img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
  github: "#",
  demo: "#"
  },

  {
    title: "Smart Bin",
    desc: "IoT smart waste monitoring system that detects bin levels and optimizes garbage collection.",
    tech: "Python • Flask • MQTT • MySQL",
    img: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=900&q=80",
    github: "#",
    demo: "#"
  },

  {
    title: "Car Showcase Website",
    desc: "Responsive car showcase platform with search, filters, and modern UI design.",
    tech: "HTML • CSS • JavaScript",
    img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80",
    github: "#",
    demo: "#"
  }

];
  return (
    <section id="projects" className="py-28 bg-gray-50 px-6 md:px-16">

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >

        <p className="text-red-500 font-medium mb-3">
          Portfolio
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          My Recent <span className="text-red-500">Projects</span>
        </h2>

      </motion.div>


      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden group"
          >

            {/* Image */}
            <div className="overflow-hidden relative">

              <img
                src={project.img}
                alt={project.title}
                className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition"></div>

            </div>


            {/* Content */}
            <div className="p-6">

              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                {project.title}
              </h3>

              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {project.desc}
              </p>

              <p className="text-red-500 text-sm font-medium mb-5">
                {project.tech}
              </p>


              {/* Buttons */}
              <div className="flex gap-3">

                <a
                  href={project.github}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-black text-white rounded-lg hover:bg-gray-800 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  className="flex items-center gap-2 px-4 py-2 text-sm border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
};

export default Projects;