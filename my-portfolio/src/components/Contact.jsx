export default function Contact() {
  return (
    <section id="contact" className="container py-20">
      <h2 className="text-3xl md:text-4xl font-bold">Contact</h2>
      <p className="mt-4 text-gray-600 dark:text-gray-300">Feel free to reach out for freelance or full‑time roles.</p>

      {/* Simple email card */}
      <div className="mt-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 p-6">
        <p className="text-sm">Email</p>
        <a className="text-lg underline" href="mailto:vignesh.k060698@gmail.com">vignesh.k060698@gmail.com</a>
      </div>

      {/* Optional: mailto form (kept minimal to avoid backend) */}
      <form className="mt-8 grid gap-4 max-w-xl" action="mailto:vignesh.k060698@gmail.com" method="post" encType="text/plain">
        <input required name="name" placeholder="Your name" className="px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" />
        <input required type="email" name="email" placeholder="Your email" className="px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" />
        <textarea required name="message" rows="5" placeholder="Your message" className="px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" />
        <button type="submit" className="px-5 py-3 rounded-2xl bg-blue-600 text-white hover:bg-blue-700">Send</button>
      </form>
    </section>
  );
}