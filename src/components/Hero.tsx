import { useState } from 'react';
import { ArrowDownRight, Download, User } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const { personal, education, skills } = portfolioData;

  const handleViewProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = async () => {
    setDownloading(true);
    try {
      const { generateResumePdf } = await import('../utils/generateResumePdf');
      generateResumePdf(portfolioData);
    } finally {
      setTimeout(() => setDownloading(false), 700);
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 border-b border-slate-800/80 bg-[#060B18]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Primary Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-blue-400 mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{education.degree}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400">{education.collegeName}</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-50 leading-[1.12] text-balance">
              {personal.fullName}
            </h1>

            <p className="mt-3 font-display text-xl sm:text-2xl font-medium text-blue-300">
              {personal.headline}
            </p>

            <p className="mt-6 text-base sm:text-[1.0625rem] text-slate-300 leading-relaxed max-w-2xl">
              {personal.shortIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleViewProjects}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B18]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-100 bg-[#0F172A] hover:bg-[#131E36] border border-slate-700/80 hover:border-blue-500/60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B18]"
              >
                <Download className="w-4 h-4 text-blue-400" />
                <span>{downloading ? 'Preparing PDF...' : 'Download Resume'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Profile Photograph Frame */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-stretch"
          >
            <div className="w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#0A1124] flex flex-col">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] lg:min-h-[430px] bg-[#0F172A]">
                {!imageError ? (
                  <img
                    src={personal.profileImage}
                    alt={personal.profileImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0A1124] via-[#0F172A] to-[#131E36]">
                    <div className="w-20 h-20 rounded-full border border-slate-700 bg-[#060B18] flex items-center justify-center mb-4">
                      <User className="w-9 h-9 text-blue-400" />
                    </div>
                    <p className="font-display text-base font-semibold text-slate-200">
                      {personal.fullName}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs">
                      Update personal.profileImage in src/data/portfolioData.ts
                    </p>
                  </div>
                )}
              </div>

              <div className="px-5 py-4 border-t border-slate-800/90 bg-[#0A1124] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400 truncate">
                    {personal.headline}
                  </p>
                  <p className="text-sm font-semibold text-slate-100 truncate mt-0.5">
                    {personal.availability}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Focus Strip Below Split */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div>
            <p className="text-xs font-medium text-slate-400">University &amp; Degree</p>
            <p className="mt-1 text-base font-semibold text-slate-100">
              {education.collegeName} · B.Tech AIML
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Technical Skills</p>
            <p className="mt-1 text-base font-semibold text-slate-100">
              {skills.map((s) => s.name).join(' · ')}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Academic Year</p>
            <p className="mt-1 text-base font-semibold text-slate-100 tabular-nums">
              {education.currentYear}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
