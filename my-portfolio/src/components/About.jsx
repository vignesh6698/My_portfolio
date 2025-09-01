export default function About() {
  return (
    <section id="about" className="container py-20">
      <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
      <p className="mt-4 max-w-3xl text-gray-600 dark:text-gray-300">
        I have 4+ years of experience crafting responsive, maintainable UIs with React and modern tooling.
        I enjoy turning ideas into products, optimizing performance, and mentoring teammates.
      </p>
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <Skill>React</Skill>
        <Skill>Redux</Skill>
        <Skill>TypeScript</Skill>
        <Skill>Tailwind CSS</Skill>
        <Skill>Node.js</Skill>
        <Skill>FastAPI</Skill>
        <Skill>MongoDB</Skill>
        <Skill>Vite</Skill>
      </div>
    </section>
  );
}

function Skill({ children }) {
  return (
    <span className="inline-flex items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 px-3 py-2 bg-white dark:bg-gray-800">
      {children}
    </span>
  );
}