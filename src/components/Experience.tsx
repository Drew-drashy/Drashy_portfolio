import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-12">Experience</h2>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200 ml-4 hidden sm:block" />
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.role + exp.period}
              className="sm:pl-12 relative"
            >
              <div className="absolute left-0 top-1 w-8 h-8 bg-indigo-600 rounded-full hidden sm:flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-gray-500">{exp.type}</p>
                  </div>
                  <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{exp.description}</p>
                <ul className="space-y-1">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-indigo-500 mt-0.5">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
