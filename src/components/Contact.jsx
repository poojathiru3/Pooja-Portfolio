import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {

      // Send Email
      await emailjs.send(
        "service_shy08yq",
        "template_vayp4yr",
        formData,
        "mKCjvm4ljIIu1hKYx"
      );

      // Save to Google Sheet
      await fetch(
        "https://script.google.com/macros/s/AKfycbyuAuYGOwD1nUIrVH9O4KccBbWTlDpBzyHVninxQklt0E14hCAZQN2bQSMpaqcRUkLfrA/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData),
          mode: "no-cors"
        }
      );

      alert("✅ Message Sent Successfully!");

      setFormData({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {

      alert("❌ Something went wrong");
      console.log(error);

    }

    setLoading(false);
  };

  return (
    <section id="contact" className="py-28 bg-gray-50 px-6 md:px-16">

      {/* Title */}
      <div className="text-center mb-16">
        <p className="text-red-500 font-medium mb-3">Contact</p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Let's Work <span className="text-red-500">Together</span>
        </h2>
      </div>


      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >

          <h3 className="text-2xl font-semibold mb-6">
            Get In Touch
          </h3>

          <p className="text-gray-600 mb-10">
            I'm currently open to internships and full-time opportunities.
            If you have a project idea or want to collaborate, feel free to contact me.
          </p>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-red-500" />
              <span className="text-gray-700">
                poojarajapushpam@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-red-500" />
              <span className="text-gray-700">
                +91 6374932682
              </span>
            </div>

          </div>

          {/* Social */}
          <div className="flex gap-6 mt-8 text-2xl text-gray-700">

            <a
              href="https://github.com/poojathiru3"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/pooja-thirupathi-4860ab315"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500 transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </motion.div>


        {/* RIGHT SIDE FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:border-red-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:border-red-500"
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:border-red-500"
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            className="bg-red-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-red-600 transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>

        </motion.form>

      </div>

    </section>
  );
};

export default Contact;