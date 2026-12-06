import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { personal, contact } = portfolioData;
  const hasLinkedInUrl = Boolean(contact.linkedinUrl && contact.linkedinUrl.trim().length > 0);

  return (
    <footer className="bg-[#060B18] border-t border-slate-800/80 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-slate-200">
            &copy; {currentYear} {personal.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Computer Science (AIML) · REVA University
          </p>
        </div>

        <div className="flex items-center gap-4">
          {!contact.isEmailPlaceholder && (
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email"
              className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0A1124] text-slate-300 hover:text-white hover:border-blue-500/60 flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0A1124] text-slate-300 hover:text-white hover:border-blue-500/60 flex items-center justify-center transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          {hasLinkedInUrl && (
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0A1124] text-slate-300 hover:text-white hover:border-blue-500/60 flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
