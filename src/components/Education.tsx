import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 sm:py-24 bg-[#060B18] border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-400">Education</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
            Academic background in Artificial Intelligence &amp; Machine Learning
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-xl border border-slate-800 bg-[#0A1124] overflow-hidden"
        >
          {/* Institution Header */}
          <div className="p-6 sm:p-8 border-b border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg border border-slate-800 bg-[#0F172A] flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
                  {education.collegeName}
                </h3>
                <p className="mt-1 text-base text-blue-300 font-medium">
                  {education.degree}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  {education.course}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-4 md:pt-0 border-t md:border-t-0 border-slate-800 shrink-0">
              <div>
                <p className="text-xs font-medium text-slate-400">Academic Year</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-slate-100 tabular-nums">
                  {education.currentYear}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Graduation Year</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-slate-100 tabular-nums">
                  {education.graduationYear}
                </p>
              </div>
            </div>
          </div>

          {/* Coursework (if provided) & Editable Achievements Placeholder */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {education.coursework.length > 0 && (
              <div className="lg:col-span-6">
                <h4 className="font-display text-base font-semibold text-slate-100">
                  Relevant Coursework
                </h4>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {education.coursework.map((course) => (
                    <li
                      key={course}
                      className="py-2.5 px-3.5 rounded-lg border border-slate-800/90 bg-[#0F172A] text-sm text-slate-200"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={education.coursework.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <h4 className="font-display text-base font-semibold text-slate-100">
                Academic Milestones &amp; Notes
              </h4>
              <ul className="mt-4 divide-y divide-slate-800/80">
                {education.achievements.map((item, idx) => (
                  <li
                    key={item}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-blue-400 pt-1 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
