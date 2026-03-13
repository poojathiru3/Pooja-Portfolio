import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center px-6 md:px-16">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-red-500 font-medium mb-3">
Full-Stack Developer
</p>

<h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
Hi, I'm <span className="text-red-500">Pooja Thirupathi</span>
</h1>

<p className="text-gray-600 mt-6 max-w-lg leading-relaxed">
I build modern, scalable web applications and intelligent solutions
using React, Python, and AI technologies. I focus on creating
high-performance, user-friendly digital experiences while continuously
learning new technologies to develop impactful software.
</p>

<div className="flex gap-4 mt-8">
  <a
    href="/pooja-resume.pdf"
    target="_blank"
    className="bg-red-500 text-white px-7 py-3 rounded-full shadow hover:bg-red-600 transition"
  >
    View Resume
  </a>

  <a
    href="/pooja-resume.pdf"
    download
    className="border border-red-500 text-red-500 px-7 py-3 rounded-full hover:bg-red-500 hover:text-white transition"
  >
    Download CV
  </a>
</div>
        </motion.div>

        {/* RIGHT IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >

          {/* background shape */}
          <div className="absolute w-80 h-96 bg-red-200 rounded-full blur-2xl opacity-70"></div>

          <img
            src="/Profile.png"
            alt="Pooja"
            className="relative z-10 w-72 md:w-80 object-cover"
          />

          {/* floating tech icons */}
          <div className="absolute top-10 right-10 bg-white shadow-md rounded-full p-3">
            <span className="text-red-500 font-bold">{`</>`}</span>
          </div>

          <div className="absolute bottom-16 right-4 bg-white shadow-md rounded-full p-3">
            <span className="text-red-500 font-bold">{`{}`}</span>
          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;