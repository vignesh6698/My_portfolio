import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="container min-h-[80vh] flex flex-col items-center justify-center text-center gap-6">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-extrabold"
      >
        Hi, I'm Vikki 👋
      </motion.h1>
      <p className="max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-300">
        Full‑Stack Developer specializing in React, Redux, Node.js, and FastAPI. I build fast, accessible web apps.
      </p>
      <div className="flex items-center gap-3">
        <a href="#projects" className="px-5 py-3 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow">View Projects</a>
        <a href="/Vignesh_Resume.pdf" download className="px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">Download Resume</a>
      </div>
    </section>
  );
}