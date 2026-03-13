import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaGraduationCap } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="py-28 bg-gray-50 px-6 md:px-16">

      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-red-500 font-medium mb-3">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Passionate Developer Building
            <span className="text-red-500"> Smart Solutions</span>
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I am a Computer Science & Engineering student and a passionate
            Full-Stack Developer who enjoys building modern web applications
            and AI-powered solutions. I specialize in React, Python, and
            intelligent automation tools that solve real-world problems and
            improve digital experiences.
          </p>
        </motion.div>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-3 gap-6 mt-12"
        >

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <FaMapMarkerAlt className="text-red-500 text-xl mb-3 mx-auto" />
            <h3 className="font-semibold">Location</h3>
            <p className="text-gray-600 text-sm">India</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <FaEnvelope className="text-red-500 text-xl mb-3 mx-auto" />
            <h3 className="font-semibold">Email</h3>
            <p className="text-gray-600 text-sm">
              poojarajapushpam@gmail.com
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <FaGraduationCap className="text-red-500 text-xl mb-3 mx-auto" />
            <h3 className="font-semibold">Education</h3>
            <p className="text-gray-600 text-sm">
              B.E. Computer Science
            </p>
          </div>

        </motion.div>


        {/* Skills Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
          >
            <h3 className="font-semibold mb-2 text-red-500">
              Full Stack Development
            </h3>
            <p className="text-sm text-gray-600">
              Building scalable web applications using React and modern
              technologies.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
          >
            <h3 className="font-semibold mb-2 text-red-500">
              Frontend Development
            </h3>
            <p className="text-sm text-gray-600">
              Creating responsive UI with React.js, Tailwind CSS and modern UX.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
          >
            <h3 className="font-semibold mb-2 text-red-500">
              Backend Development
            </h3>
            <p className="text-sm text-gray-600">
              Developing backend services using Python, Flask and APIs.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
          >
            <h3 className="font-semibold mb-2 text-red-500">
              AI Solutions
            </h3>
            <p className="text-sm text-gray-600">
              Building AI chatbots and intelligent automation tools.
            </p>
          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default About;