import thumbInterviewX from '../assets/thumb_interviewx.jpg';
import thumbAero from '../assets/thumb_aero.jpg';
import thumbAgent from '../assets/thumb_agent.jpg';
import thumbBlockchain from '../assets/thumb_blockchain.jpg';

export const portfolioInfo = {
  name: 'Sanjay N V',
  fullName: 'Sanjay N V',
  tagline: 'FULL-STACK DEVELOPER • CSE STUDENT • AI ENTHUSIAST',
  role: 'Full-Stack Developer & AI Enthusiast',
  college: 'Nagarjuna College Of Engg & Tech',
  degree: 'Bachelor of Engineering in Computer Science & Engineering',
  location: 'Bengaluru, Karnataka, India',
  phone: '+91 8496843611',
  email: 'sanjaynvofficial@gmail.com',
  website: 'https://sanjaynv.dev',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  leetcode: 'https://leetcode.com',
  quote:
    'Building intelligent solutions through technology, problem-solving, and innovation. Passionate about Artificial Intelligence, software development, and creating impactful digital experiences.',
  bio:
    'Computer Science Engineering student at Nagarjuna College of Engineering and Technology. Dedicated full-stack developer and AI enthusiast committed to architecting robust enterprise systems, solving complex algorithmic challenges, and building intelligent real-world solutions.',
  stats: [
    {
      value: '91%',
      label: 'PUC Academic Score',
      sub: 'Science & Mathematics Stream'
    },
    {
      value: '7+',
      label: 'Certifications',
      sub: 'AWS, Red Hat, Oracle & Infosys'
    },
    {
      value: '2+',
      label: 'Projects Developed',
      sub: 'Production & AI systems built'
    }
  ]
};

export const journeySteps = [
  {
    step: '01',
    category: 'SCHOOL',
    position: 'top',
    color: '#F97316',
    bgColor: '#FFF7ED',
    badgeBg: '#FFEDD5',
    textColor: '#EA580C',
    icon: 'GraduationCap',
    title: 'School Education',
    subtitle: 'Karnataka Public School, Narasapura',
    badge: 'SSLC Result: 96%',
    description:
      'Beginning of my educational journey. Strong foundation in scientific inquiry, mathematics, and disciplined focus.',
    tags: []
  },
  {
    step: '02',
    category: 'PU COLLEGE',
    position: 'bottom',
    color: '#06B6D4',
    bgColor: '#ECFEFF',
    badgeBg: '#CFFAFE',
    textColor: '#0891B2',
    icon: 'BookOpen',
    title: 'Pre-University Education',
    subtitle: 'SDC Independent PU College, Kolar',
    badge: 'Performance: 91%',
    description:
      'Mastered core sciences and mathematics, developing analytical rigor and problem-solving foundations.',
    tags: []
  },
  {
    step: '03',
    category: 'COLLEGE',
    position: 'top',
    color: '#3B82F6',
    bgColor: '#EFF6FF',
    badgeBg: '#DBEAFE',
    textColor: '#2563EB',
    icon: 'Building2',
    title: 'Higher Education',
    subtitle: 'Nagarjuna College Of Engg & Tech',
    badge: 'Current CGPA: 9.18',
    description:
      'Deep study of algorithms, software architectures, scalable cloud backends, and artificial intelligence systems.',
    tags: []
  },
  {
    step: '04',
    category: 'INTERESTS',
    position: 'bottom',
    color: '#EC4899',
    bgColor: '#FDF2F8',
    badgeBg: '#FCE7F3',
    textColor: '#DB2777',
    icon: 'Code2',
    title: 'Technical Interests',
    subtitle: 'Problem Solving & Systems',
    badge: '600+ Algorithm Problems',
    description:
      'Passionate about full-stack architectures, algorithms, and continuous mastery with modern engineering tools.',
    tags: ['Python', 'Java', 'React', 'Node.js', 'PostgreSQL', 'Tailwind']
  },
  {
    step: '05',
    category: 'PROJECTS',
    position: 'top',
    color: '#8B5CF6',
    bgColor: '#F5F3FF',
    badgeBg: '#EDE9FE',
    textColor: '#7C3AED',
    icon: 'Layers',
    title: 'Projects & Practical Learning',
    subtitle: 'BhoomiSetu — Flagship AI Platform',
    badge: 'Production Deployed',
    description:
      'Engineered BhoomiSetu for intelligent land record digitization. Integrated AI handwritten recognition & OCR extraction.',
    tags: ['BhoomiSetu', 'AI OCR', 'Full-Stack', 'FastAPI']
  },
  {
    step: '06',
    category: 'VISION',
    position: 'bottom',
    color: '#84CC16',
    bgColor: '#F7FEE7',
    badgeBg: '#ECFCCB',
    textColor: '#65A30D',
    icon: 'Compass',
    title: 'Goals & Future Vision',
    subtitle: 'Continuous Growth & Impact',
    badge: 'Lifelong Learner',
    description:
      'Committed to expanding engineering expertise, architecting robust enterprise systems, and driving meaningful impact.',
    tags: ['Distributed Systems', 'AI Agents', 'Cloud']
  }
];

export const projects = [
  {
    id: 'bhoomisetu',
    name: 'BhoomiSetu',
    subtitle: 'Flagship Platform',
    tag: 'Production Deployed AI Platform',
    year: '2025',
    image: thumbInterviewX,
    description:
      'Engineered BhoomiSetu for intelligent land record digitization. Integrated state-of-the-art handwritten document recognition, layout analysis, and automated OCR extraction into scalable government-grade workflows.',
    stack: ['React.js', 'FastAPI', 'AI OCR', 'Python', 'Tailwind', 'PostgreSQL'],
    liveUrl: 'https://bhoomisetu.gov.in',
    githubUrl: 'https://github.com'
  },
  {
    id: 'interviewx',
    name: 'InterViewX',
    subtitle: 'AI Mock Coach',
    tag: 'AI Mock Interview Platform',
    year: '2025',
    image: thumbInterviewX,
    description:
      'An enterprise-grade, full-stack AI interview preparation platform featuring real-time speech evaluation, Web Speech API & Whisper transcription, ATS resume scoring, 1,200+ engineering colleges dataset, and instant feedback. Built as a cross-platform PWA with automated version sync and native notifications.',
    stack: ['React.js', 'FastAPI', 'Web Speech API', 'Whisper AI', 'PWA', 'Tailored CSS'],
    liveUrl: 'https://aiinterviewcoach-3.onrender.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 'aero',
    name: "Aero's Eye View",
    subtitle: '3D Telemetry',
    tag: 'Real-Time Earth Intelligence',
    year: '2024',
    image: thumbAero,
    description:
      'A real-time planetary monitoring and disaster analytics console built with CesiumJS and Google Photorealistic 3D Tiles. Features live global ADS-B flight telemetry, marine vessel AIS tracking, orbital satellite propagation, NASA FIRMS wildfire detection, and an ML-driven Flash Flood Prediction system.',
    stack: ['CesiumJS', 'Google 3D Tiles', 'XGBoost (ML)', 'NASA FIRMS', 'GLSL', 'FastAPI'],
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 'ai-assistant',
    name: 'AI Autonomous Agent',
    subtitle: 'Multimodal',
    tag: 'Autonomous AI Agent',
    year: '2024',
    image: thumbAgent,
    description:
      'An autonomous cross-platform personal AI agent featuring real-time visual awareness, proactive context-aware check-ins, and continuous background monitoring. Built with low-latency voice streaming, persistent memory, and multi-step task planning.',
    stack: ['Python', 'Computer Vision', 'Voice AI', 'Gemini API', 'OS Automation'],
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com'
  }
];

export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: '2024',
    credentialUrl: 'https://aws.amazon.com/verification'
  },
  {
    title: 'Red Hat Certified Enterprise Application Developer',
    issuer: 'Red Hat Academy',
    date: '2024',
    credentialUrl: 'https://www.redhat.com/'
  },
  {
    title: 'Oracle Certified Java Developer',
    issuer: 'Oracle Academy',
    date: '2024',
    credentialUrl: 'https://academy.oracle.com/'
  },
  {
    title: 'Infosys Springboard AI & Python Professional',
    issuer: 'Infosys',
    date: '2024',
    credentialUrl: 'https://infyspringboard.onwingspan.com/'
  },
  {
    title: 'Oracle Database Systems 23ai',
    issuer: 'Oracle Academy',
    date: '2024',
    credentialUrl: 'https://academy.oracle.com/'
  },
  {
    title: 'MongoDB CRUD & Node.js Developer',
    issuer: 'MongoDB Inc',
    date: '2024',
    credentialUrl: 'https://university.mongodb.com/'
  },
  {
    title: 'Google Cloud Generative AI Fundamentals',
    issuer: 'Google Cloud',
    date: '2024',
    credentialUrl: 'https://cloud.google.com/'
  }
];
