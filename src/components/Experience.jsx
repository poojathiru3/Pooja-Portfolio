import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const Experience = () => {
  return (
    <section id="experience" className="py-28 bg-gray-50 px-6 md:px-16">

      {/* Title */}
      <div className="text-center mb-16">

        <p className="text-red-500 font-medium mb-3">
          Experience
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          My Professional <span className="text-red-500">Experience</span>
        </h2>

      </div>

      <div className="max-w-4xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >

          {/* Job Header */}
          <div className="flex items-start gap-4 mb-4">

            <div className="text-red-500 text-xl mt-1">
              <FaBriefcase />
            </div>

            <div>

              <h3 className="text-2xl font-semibold">
                Web Developer Intern
              </h3>

              <p className="text-red-500 font-medium">
                Brushtale Studios
              </p>

              <p className="text-gray-500 text-sm">
                June 2025 – July 2025
              </p>

            </div>

          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed pl-9">
            Worked on <span className="font-semibold">Famshire</span>, a
            UK-based family discovery and event marketing platform built
            using WordPress and Elementor. Implemented location-based
            filtering, coupon systems, and event management tools to
            enhance user engagement and platform usability.
          </p>

        </motion.div>

      </div>

    </section>
  );
};

export default Experience;