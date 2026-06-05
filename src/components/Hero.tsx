export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-20 px-6 max-w-5xl mx-auto">
      <p className="text-indigo-600 font-semibold text-sm tracking-widest uppercase mb-4">
        Hey, I&apos;m
      </p>
      <h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-gray-900 leading-tight mb-4">
        Drashy Sesodia
      </h1>
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-500 mb-6">
        Full-Stack Developer
      </h2>
      <p className="text-lg text-gray-600 max-w-xl mb-10 leading-relaxed">
        I build mobile apps, APIs, and voice systems that actually ship —
        across React Native, Django, Kotlin, and Next.js.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          View Work ↓
        </a>
        <a
          href="https://github.com/Drew-drashy"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/drashysesodia/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
