import PropTypes from "prop-types";

export default function Navbar({ dark, setDark }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/50 dark:border-gray-800">
      <nav className="container flex h-16 items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-tight">Vikki</a>
        <ul className="hidden md:flex items-center gap-6">
          <li><a className="hover:underline" href="#home">Home</a></li>
          <li><a className="hover:underline" href="#about">About</a></li>
          <li><a className="hover:underline" href="#projects">Projects</a></li>
          <li><a className="hover:underline" href="#contact">Contact</a></li>
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="/Vignesh_Resume.pdf"
            download
            className="px-3 py-2 rounded-2xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 shadow"
            aria-label="Download Resume"
          >
            Download Resume
          </a>
          <button
            onClick={() => setDark(v => !v)}
            className="px-3 py-2 rounded-2xl text-sm font-medium border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Toggle dark mode"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>
    </header>
  );
}

Navbar.propTypes = {
  dark: PropTypes.bool,
  setDark: PropTypes.func,
};