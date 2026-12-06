import { useState } from 'react';
import { Check, Download, Printer } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export default function Resume() {
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const { personal, education, skills, projects, contact, resumeMeta } = portfolioData;

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      const { generateResumePdf } = await import('../utils/generateResumePdf');
      generateResumePdf(portfolioData);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2500);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-20 sm:py-24 bg-[#0A1124] border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">Resume</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
              Curriculum Vitae &amp; PDF export
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Generated directly from <code className="font-mono text-blue-300">src/data/portfolioData.ts</code> so your preview and downloaded PDF stay synchronized.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#0F172A] hover:bg-[#131E36] border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-400" />
              <span>Print View</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-70 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1124]"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>PDF Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>{downloading ? 'Preparing PDF...' : 'Download Resume PDF'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Resume Document Sheet Preview */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-xl border border-slate-800 bg-[#0F172A] p-6 sm:p-10 lg:p-12"
        >
          {/* Resume Header */}
          <div className="pb-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                {personal.fullName}
              </h3>
              <p className="mt-1 text-base font-medium text-blue-400">
                {personal.headline} · {education.collegeName}
              </p>
            </div>
            <div className="text-xs sm:text-sm text-slate-300 space-y-1 sm:text-right font-mono">
              <p>{contact.email}</p>
              <p>{contact.githubHandle}</p>
              <p>{contact.linkedinHandle}</p>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            {/* Summary */}
            <div>
              <h4 className="font-display text-sm font-semibold text-blue-400 tracking-wide">
                About
              </h4>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {resumeMeta.summaryLine}
              </p>
            </div>

            {/* Education Block */}
            <div className="pt-6 border-t border-slate-800/80">
              <h4 className="font-display text-sm font-semibold text-blue-400 tracking-wide">
                Education
              </h4>
              <div className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <p className="text-base font-semibold text-slate-100">
                  {education.collegeName}
                </p>
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  {education.currentYear}
                </p>
              </div>
              <p className="mt-0.5 text-sm text-slate-300">
                {education.degree}
              </p>
              {education.coursework.length > 0 && (
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Coursework: {education.coursework.join(' · ')}
                </p>
              )}
            </div>

            {/* Technical Skills Block */}
            <div className="pt-6 border-t border-slate-800/80">
              <h4 className="font-display text-sm font-semibold text-blue-400 tracking-wide">
                Technical Skills
              </h4>
              <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                {skills.map((skill) => skill.name).join(' · ')}
              </p>
            </div>

            {/* Projects Block */}
            <div className="pt-6 border-t border-slate-800/80">
              <h4 className="font-display text-sm font-semibold text-blue-400 tracking-wide">
                Projects
              </h4>
              <div className="mt-4 space-y-5">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <p className="text-sm sm:text-base font-semibold text-slate-100">
                        {project.title}
                      </p>
                      <p className="font-mono text-xs text-slate-400">
                        {project.technologies.length > 0
                          ? project.technologies.join(' · ')
                          : project.category}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
            <span>{resumeMeta.lastUpdated}</span>
            <span className="font-mono">{resumeMeta.fileName}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
