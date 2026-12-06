import { useState } from 'react';
import { Code2, ExternalLink, Github, Link2 } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 sm:py-24 bg-[#060B18] border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-400">Projects</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
            Featured project concept
          </h2>
        </div>

        <div
          className={`mt-12 ${
            projects.length === 1
              ? 'max-w-5xl'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          }`}
        >
          {projects.map((project, idx) => {
            const hasBrokenImage = brokenImages[project.id];
            const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl.trim().length > 0);
            const hasExternalDemo = Boolean(
              project.liveDemoUrl && project.liveDemoUrl.trim().length > 0
            );
            const isSingleFeatured = projects.length === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-xl border border-slate-800 bg-[#0A1124] overflow-hidden transition-colors hover:border-slate-700 ${
                  isSingleFeatured
                    ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch'
                    : 'flex flex-col justify-between'
                }`}
              >
                {/* 4:3 Media Container */}
                <div
                  className={`${
                    isSingleFeatured
                      ? 'lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[320px] border-b lg:border-b-0 lg:border-r'
                      : 'aspect-[4/3] border-b'
                  } w-full bg-[#0F172A] border-slate-800 overflow-hidden`}
                >
                  {!hasBrokenImage ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0A1124] via-[#0F172A] to-[#131E36]">
                      <Code2 className="w-8 h-8 text-blue-400 mb-2" />
                      <p className="text-sm font-medium text-slate-200">{project.title}</p>
                    </div>
                  )}
                </div>

                {/* Card Body & Actions */}
                <div
                  className={`${
                    isSingleFeatured ? 'lg:col-span-6 p-6 sm:p-8' : 'p-6'
                  } flex flex-col justify-between`}
                >
                  <div>
                    <p className="text-xs font-medium text-blue-400">
                      {project.category}
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-bold text-slate-50 leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>

                    {project.technologies.length > 0 && (
                      <p className="mt-4 pt-4 border-t border-slate-800/80 font-mono text-xs text-slate-400 leading-relaxed">
                        {project.technologies.join(' · ')}
                      </p>
                    )}

                    {/* Project Link Placeholder */}
                    <div className="mt-6 pt-5 border-t border-slate-800/80">
                      <p className="text-xs font-medium text-slate-400">Project Link</p>
                      <p className="mt-1 text-sm font-mono text-slate-300 flex items-center gap-2">
                        <Link2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span>
                          {hasExternalDemo
                            ? project.liveDemoUrl
                            : project.projectLinkPlaceholder}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 pt-2 flex flex-wrap items-center gap-3">
                    {hasGithubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-100 bg-[#0F172A] hover:bg-[#131E36] border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5 text-blue-400" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {hasExternalDemo ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open Project Link</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>View Project Details</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
