import { motion } from "framer-motion";
import { FaPython, FaJsSquare, FaWordpress } from "react-icons/fa";
import { SiFlask, SiMysql, SiTensorflow } from "react-icons/si";
import { MdDesignServices } from "react-icons/md";
import { BsRobot } from "react-icons/bs";

const Skills = () => {

  const skills = [
    { name: "Python", icon: <FaPython className="text-yellow-500" /> },
    { name: "Flask", icon: <SiFlask /> },
    { name: "Responsive Design", icon: <MdDesignServices className="text-blue-500" /> },
    { name: "Machine Learning", icon: <SiTensorflow className="text-orange-500" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
    { name: "WordPress", icon: <FaWordpress className="text-blue-700" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" /> },
    { name: "AI Chatbot Development", icon: <BsRobot className="text-gray-700" /> }
  ];

  return (
    <section id="skills" className="py-28 bg-white px-6 md:px-16">

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >

        <p className="text-red-500 font-medium mb-3">
          My Skills
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Technologies I <span className="text-red-500">Work With</span>
        </h2>

      </motion.div>


      {/* Skills */}
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">

        {skills.map((skill, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.15 }}
            className="flex flex-col items-center gap-3 cursor-pointer"
          >

            <div className="text-4xl">
              {skill.icon}
            </div>

            <p className="font-medium text-gray-700 text-center">
              {skill.name}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
};

export default Skills;