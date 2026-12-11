
/**
 * ============================================================================
 * EDITABLE PORTFOLIO DATA FILE — SYED MAAZ
 * ============================================================================
 */

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveDemoUrl: string;
  projectLinkPlaceholder: string;
}

export interface SkillCardItem {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface EducationEntry {
  collegeName: string;
  location: string;
  degree: string;
  course: string;
  currentYear: string;
  graduationYear: string;
  coursework: string[];
  achievements: string[];
}

export interface PortfolioData {
  personal: {
    brandWordmark: string;
    fullName: string;
    headline: string;
    shortIntro: string;
    location: string;
    availability: string;
    profileImage: string;
    profileImageAlt: string;
  };
  about: {
    intro: string;
    learningFocus: string;
    technicalInterests: string[];
    coreStrengths: {
      title: string;
      detail: string;
    }[];
  };
  education: EducationEntry;
  skills: SkillCardItem[];
  projects: ProjectItem[];
  contact: {
    email: string;
    isEmailPlaceholder: boolean;
    githubHandle: string;
    githubUrl: string;
    linkedinHandle: string;
    linkedinUrl: string;
  };
  resumeMeta: {
    fileName: string;
    lastUpdated: string;
    summaryLine: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    brandWordmark: 'Syed Maaz',
    fullName: 'Syed Maaz',
    headline: 'Computer Science Student',
    shortIntro:
      'Pursuing a B.Tech in Artificial Intelligence and Machine Learning (AIML) at REVA University. Enthusiastic learner focused on programming, web development, and artificial intelligence.',
    location: 'REVA University',
    availability: 'B.Tech in AIML · REVA University',
    profileImage: '/src/assets/images/profile_developer_portrait_1796477709792.jpg',
    profileImageAlt: 'Profile photograph for Syed Maaz, Computer Science Student',
  },

  about: {
    intro:
      'I am Syed Maaz, a Computer Science student pursuing a B.Tech in Artificial Intelligence and Machine Learning (AIML) at REVA University. As an enthusiastic learner, I enjoy exploring how core programming concepts, modern web development, and artificial intelligence come together to build meaningful software.',
    learningFocus:
      'I am dedicated to strengthening my foundations across Python, Java, HTML, CSS, and React while exploring practical web application concepts and foundational AI topics through academic study and personal projects.',
    technicalInterests: [
      'Programming Fundamentals (Python & Java)',
      'Web Development (HTML, CSS & React)',
      'Artificial Intelligence & Machine Learning',
    ],
    coreStrengths: [
      {
        title: 'Enthusiastic Learner',
        detail:
          'Continuously exploring new concepts across Computer Science, AIML, and frontend web development.',
      },
      {
        title: 'Programming Foundations',
        detail:
          'Practicing clean problem solving and structured coding in Python and Java.',
      },
      {
        title: 'Web Interface Craft',
        detail:
          'Building clean, responsive layouts and interactive components with HTML, CSS, and React.',
      },
    ],
  },

  education: {
    collegeName: 'REVA University',
    location: 'B.Tech in Artificial Intelligence and Machine Learning (AIML)',
    degree: 'B.Tech in Artificial Intelligence and Machine Learning (AIML)',
    course: 'Computer Science (AIML)',
    currentYear: '[Academic Year — Placeholder]',
    graduationYear: '[Graduation Year — Placeholder]',
    coursework: [],
    achievements: [
      '[Academic achievements placeholder — update in src/data/portfolioData.ts when ready]',
    ],
  },

  skills: [
    {
      id: 'python',
      name: 'Python',
      category: 'Programming',
      description: 'Core programming, scripting, and foundational AI & Machine Learning exploration.',
    },
    {
      id: 'java',
      name: 'Java',
      category: 'Programming',
      description: 'Object-oriented programming fundamentals and structured problem solving.',
    },
    {
      id: 'html',
      name: 'HTML',
      category: 'Web Development',
      description: 'Semantic document structure and accessible web page markup.',
    },
    {
      id: 'css',
      name: 'CSS',
      category: 'Web Development',
      description: 'Responsive layouts, clean styling, and modern visual presentation.',
    },
    {
      id: 'react',
      name: 'React',
      category: 'Web Development',
      description: 'Reusable UI components and interactive single-page web interfaces.',
    },
  ],

  projects: [
    {
      id: 'ipl-booking-website',
      title: 'IPL Booking Website',
      category: 'Website Concept',
      summary:
        'A website concept for browsing IPL matches and booking tickets.',
      description:
        'An IPL-themed website concept focused on browsing upcoming IPL matches and booking match tickets through a clean, intuitive interface.',
      highlights: [],
      technologies: [],
      image: '/src/assets/images/project_ipl_booking_1796555434309.jpg',
      imageAlt: 'IPL Booking Website concept displaying match schedule and ticket booking screen',
      githubUrl: '',
      liveDemoUrl: '',
      projectLinkPlaceholder: '[Project Link — Placeholder until provided]',
    },

    {
      id: 'smart-message-security-analyzer',
      title: 'Smart Message Security Analyzer',
      category: 'Machine Learning / Cybersecurity',
      summary:
        'A machine learning-based application that analyzes text messages and detects potential phishing attempts.',
      description:
        'A Python Flask web application that combines rule-based security checks and machine learning to identify suspicious messages, calculate phishing risk levels, and explain detection results.',
      highlights: [
        'Detects suspicious phrases, URLs, payment requests, and sensitive information requests.',
        'Uses TF-IDF and a Linear Support Vector Machine (SVM) model.',
        'Combines rule-based scoring with machine learning predictions.',
        'Classifies messages into Low, Medium, and High risk levels.',
        'Provides explanations for detected security risks.',
        'Stores analysis history using SQLite.',
        'Includes a dashboard with statistics, charts, and CSV export.',
      ],
      technologies: [
        'Python',
        'Flask',
        'Machine Learning',
        'Scikit-learn',
        'TF-IDF',
        'SQLite',
        'Pandas',
        'HTML',
        'CSS',
        'JavaScript',
      ],
      image: '',
      imageAlt: 'Smart Message Security Analyzer project',
      githubUrl:
        'https://github.com/vallocage334-ops/my-portfolio/tree/main/projects/Smart_Message_Security_Analyzer',
      liveDemoUrl: '',
      projectLinkPlaceholder: 'Live demo coming soon',
    },
  ],

  contact: {
    email: '[Email — Placeholder until provided]',
    isEmailPlaceholder: true,
    githubHandle: 'github.com/vallocage334-ops',
    githubUrl: 'https://github.com/vallocage334-ops',
    linkedinHandle: '[LinkedIn — Placeholder until provided]',
    linkedinUrl: '',
  },

  resumeMeta: {
    fileName: 'Syed_Maaz_Resume.pdf',
    lastUpdated: 'Editable Resume — Update placeholders in src/data/portfolioData.ts',
    summaryLine:
      'Computer Science student pursuing B.Tech in Artificial Intelligence and Machine Learning (AIML) at REVA University, with an interest in programming, web development, and artificial intelligence.',
  },
};
