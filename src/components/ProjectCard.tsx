import { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          View on GitHub →
        </a>
      )}
    </div>
  );
}
