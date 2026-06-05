export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in touch</h2>
      <p className="text-gray-600 mb-10 max-w-md mx-auto">
        Open to full-time roles, freelance projects, and interesting
        conversations. Drop me a line.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href="mailto:drashysesodia110053@gmail.com"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          drashysesodia110053@gmail.com
        </a>
        <a
          href="https://github.com/Drew-drashy"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/drashysesodia/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
        >
          LinkedIn
        </a>
      </div>
      <p className="text-gray-400 text-sm mt-16">
        Built with Next.js · Drashy Sesodia · 2026
      </p>
    </section>
  );
}
