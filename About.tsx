import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-24 bg-[#0A1124] border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-400">About Me</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
            Computer Science &amp; AIML student building strong programming fundamentals
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Personal Intro & Learning Focus */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Personal Introduction
              </h3>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                {about.intro}
              </p>
            </div>

            <div className="pt-8 border-t border-slate-800/80">
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Learning Focus
              </h3>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                {about.learningFocus}
              </p>
            </div>

            <div className="pt-8 border-t border-slate-800/80">
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Areas of Interest
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {about.technicalInterests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-blue-400 pt-1 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Learning Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Mindset &amp; Approach
              </h3>
              <div className="mt-6 divide-y divide-slate-800/90">
                {about.coreStrengths.map((strength) => (
                  <div key={strength.title} className="py-5 first:pt-0 last:pb-0">
                    <h4 className="text-base font-semibold text-blue-300">
                      {strength.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {strength.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
