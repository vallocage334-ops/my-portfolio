import { useState } from 'react';
import { Code2, Cpu, FileCode2, Layers, Palette } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

const SKILL_CATEGORIES = ['All', 'Programming', 'Web Development'] as const;
type SkillCategory = (typeof SKILL_CATEGORIES)[number];

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  python: Cpu,
  java: Code2,
  html: FileCode2,
  css: Palette,
  react: Layers,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const { skills } = portfolioData;

  const visibleSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#0A1124] border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">Technical Skills</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
              Core programming languages &amp; web technologies
            </h2>
          </div>

          {/* Interactive Filter Control */}
          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg border border-slate-800 bg-[#060B18] self-start"
          >
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {category === 'All' ? 'All Skills' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {visibleSkills.map((skill, index) => {
            const Icon = SKILL_ICON_MAP[skill.id] || Code2;

            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-slate-800 bg-[#0F172A] hover:border-blue-500/50 transition-colors p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-lg border border-slate-800 bg-[#0A1124] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-medium text-blue-400">
                    {skill.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-50">
                    {skill.name}
                  </h3>
                </div>

                <p className="mt-4 pt-4 border-t border-slate-800/80 text-sm text-slate-300 leading-relaxed">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
