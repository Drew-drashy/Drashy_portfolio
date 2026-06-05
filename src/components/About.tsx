const stack = [
  "React Native",
  "Expo",
  "Django",
  "DRF",
  "Kotlin",
  "Jetpack Compose",
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Redis",
  "Celery",
  "WebSockets",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">About</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            I&apos;m a full-stack developer with a focus on shipping real
            products — mobile apps, REST APIs, and voice-powered systems.
            I work across the entire stack, from Jetpack Compose on Android
            to Django backends and React Native cross-platform apps.
          </p>
          <p>
            I&apos;m currently building voice call agent systems and CRM
            tooling for a California-based real estate startup. I also
            take on freelance projects — community platforms, learning
            apps, and scholarship portals — delivered end to end.
          </p>
          <p>
            I care about code that&apos;s modular, tested, and deployable
            without heroics. I&apos;ve published an open-source npm package
            and maintain Jumpfast, a production-ready Django starter kit
            used across my projects.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
