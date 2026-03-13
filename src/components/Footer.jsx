import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-10">

      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Name */}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Pooja Thirupathi
        </h3>

        <p className="text-gray-600 mb-6">
          Full-Stack Developer • AI Enthusiast
        </p>

        {/* Social Links */}
        <div className="flex justify-center gap-6 text-xl mb-6">

          <a
            href="https://github.com/poojathiru3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-red-500 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/pooja-thirupathi-4860ab315"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-red-500 transition"
          >
            <FaLinkedin />
          </a>

        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © 2026 Pooja Thirupathi. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;