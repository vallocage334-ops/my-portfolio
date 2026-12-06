import { useEffect } from 'react';
import { ExternalLink, Github, Link2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl.trim().length > 0);
  const hasExternalDemo = Boolean(project.liveDemoUrl && project.liveDemoUrl.trim().length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#040711]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0A1124] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0A1124]/95 backdrop-blur-md border-b border-slate-800">
          <div className="min-w-0">
            <p className="text-xs font-medium text-blue-400">
              {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-50 truncate"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0F172A] text-slate-300 hover:text-white hover:border-slate-700 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Showcase */}
        <div className="aspect-[16/9] w-full bg-[#0F172A] border-b border-slate-800 overflow-hidden">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="font-display text-base font-semibold text-slate-100">
              Project Concept
            </h4>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.highlights.length > 0 && (
            <div>
              <h4 className="font-display text-base font-semibold text-slate-100">
                Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-blue-400 pt-1 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.technologies.length > 0 && (
            <div className="pt-4 border-t border-slate-800/80">
              <p className="text-xs font-medium text-slate-400">Technologies</p>
              <p className="mt-1.5 font-mono text-sm text-blue-300">
                {project.technologies.join(' · ')}
              </p>
            </div>
          )}

          <div className="p-4 rounded-lg border border-slate-800 bg-[#0F172A] space-y-1.5">
            <p className="text-xs font-medium text-slate-400 flex items-center gap-2">
              <Link2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Project Link</span>
            </p>
            <p className="font-mono text-xs sm:text-sm text-slate-200">
              {hasExternalDemo ? project.liveDemoUrl : project.projectLinkPlaceholder}
            </p>
            {!hasExternalDemo && (
              <p className="text-xs text-slate-400 leading-relaxed">
                Update <code className="font-mono text-blue-300">liveDemoUrl</code> or{' '}
                <code className="font-mono text-blue-300">githubUrl</code> in{' '}
                <code className="font-mono text-blue-300">src/data/portfolioData.ts</code> whenever
                your repository or live deployment URL is ready.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {hasGithubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-100 bg-[#0F172A] hover:bg-[#131E36] border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4 text-blue-400" />
                <span>View GitHub Repository</span>
              </a>
            )}

            {hasExternalDemo ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Project Link</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close Preview
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
