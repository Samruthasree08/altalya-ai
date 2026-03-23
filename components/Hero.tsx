"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT SIDE */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold neon-text leading-tight"
          >
            Altalya Solutions
          </motion.h1>

          <p className="mt-6 text-gray-400 text-lg">
            A DPIIT-recognized Social Enterprise building impactful digital
            solutions and empowering future innovators.
          </p>

          <div className="flex gap-4 mt-8">
  
  <a href="#training">
    <button className="px-6 py-3 bg-purple-600 rounded-xl hover:scale-105 transition">
      Explore Programs
    </button>
  </a>

  <a href="#contact">
    <button className="px-6 py-3 border border-gray-600 rounded-xl hover:bg-white/10 transition">
      Contact Us
    </button>
  </a>

</div>
        </div>

        {/* RIGHT SIDE (Visual / Glow) */}
        <div className="relative hidden md:block">
          <div className="w-[350px] h-[350px] bg-cyan-500 rounded-full blur-[120px] opacity-30"></div>
          <div className="absolute top-10 left-10 w-[250px] h-[250px] bg-purple-500 rounded-full blur-[100px] opacity-30"></div>
        </div>

      </div>
    </section>
  );
}