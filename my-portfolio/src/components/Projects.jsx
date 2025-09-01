import projects from "../data/projects.js";

export default function Projects() {
  return (
    <section id="projects" className="container py-20">
      <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="group rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{p.description}</p>
            <div className="mt-4 flex items-center gap-3">
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="text-sm underline">Live Demo</a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className="text-sm underline">GitHub</a>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {p.stack.map((s) => (
                <span key={s} className="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">{s}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}