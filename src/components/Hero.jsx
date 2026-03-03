import React from "react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  // Your rotating words
  const roles = [
  { text: "Backend Developer", color: "#ff5733" },
  { text: "Frontend Developer", color: "#0abde3" },
  { text: "QA Engineer", color: "#9b59b6" }
];

  const [index, setIndex] = useState(0);

  // Auto-change every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="h-screen flex items-center">
      <div className="container flex flex-col md:flex-row items-center gap-10">

        <motion.img
          src="/profile.jpg"
          alt="Sadini"
          className="w-44 h-44 rounded-full border-4 border-primary object-cover"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        />

        <div>
          <motion.h1
            className="text-4xl md:text-5xl font-bold"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I'm <span className="text-primary">Sadini Nipunika</span>
          </motion.h1>

          {/* Rotating roles */}
          <motion.p
        key={index}
            className="mt-3 text-lg font-semibold"
            style={{ color: roles[index].color }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
  {roles[index].text}
</motion.p>
          

          <motion.p
            className="mt-2 text-lg text-muted-foreground max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            ICT Student | Web & Software Developer | Tech Enthusiast
          </motion.p>

          <div className="mt-6 flex gap-3 items-center">
            <a
              href="/SADININIPUNIKA_CV.pdf"
              download
              className="px-5 py-2 rounded-lg font-medium bg-primary text-black"
            >
              Download CV
            </a>
            <a href="#projects" className="text-sm hover:text-primary">
              View Projects →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
