/**
 * Consolidated Portfolio Data for Dhiresh Sanjay Margaj
 * Merged cleanly from legacy portfolio HTML files and DevFolio template structure.
 */

export const PERSONAL_INFO = {
  brandName: 'Dhiresh.dev',
  fullName: 'Dhiresh Sanjay Margaj',
  shortName: 'Dhiresh Margaj',
  firstName: 'Dhiresh',
  lastName: 'Margaj',
  degree: 'B.E. Computer Engineering',
  institution: 'Rajiv Gandhi Institute of Technology',
  location: 'Mumbai, India',
  availability: 'Open to Software Engineering & AI Internships / Roles',
  email: 'dhireshmargaj@gmail.com',
  github: 'https://github.com/Dhiresh3',
  linkedin: 'https://www.linkedin.com/in/dhiresh-margaj-191530357/',
  profileImage: '/media/profile-dhiresh.jpg',
  typedRoles: [
    'Full-Stack Software Engineer',
    'AI & Computer Vision Builder',
    'Python & Automation Developer',
    'IoT & Robotics Prototyper',
  ],
};

// ============================================================================
// [EDITABLE ABOUT ME STATEMENT START]
// Easily customize your recruiter-focused About Me paragraphs right below.
// ============================================================================
export const ABOUT_ME_STATEMENT = {
  eyebrow: 'Learn About Me',
  headline: 'Engineering scalable systems at the intersection of Full-Stack, AI & Robotics',
  paragraphs: [
    "I'm Dhiresh Sanjay Margaj, a Computer Engineering undergraduate at Rajiv Gandhi Institute of Technology driven by a deep passion for building scalable full-stack applications, AI and computer vision systems, and clean, modular software architecture.",
    'With a strong foundation in coding, mathematics, and robotics, I approach engineering challenges with strategic problem-solving—translating complex workflows into responsive interfaces, intelligent voice/vision pipelines, and resilient backend services.',
    'From crafting Python/Flask desktop automation assistants and interactive FinTech portals with camera-based face verification to designing multi-sensor Arduino robotics circuits, I focus on practical, real-world projects that combine solid engineering fundamentals with modern user experiences.',
  ],
  quickFacts: [
    { label: 'Education', value: 'B.E. Computer Engineering' },
    { label: 'Institution', value: 'Rajiv Gandhi Institute of Technology' },
    { label: 'Core Focus', value: 'Full-Stack · Website Developer · Modular Systems' },
    { label: 'Interests', value: 'Coding · Robotics · Mathematics' },
  ],
};
// ============================================================================
// [EDITABLE ABOUT ME STATEMENT END]
// ============================================================================

export const TECH_STACK_GROUPS = [
  {
    group: 'Languages',
    items: ['Python', 'Java', 'C', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    group: 'Frameworks & 3D Web',
    items: ['React', 'Three.js / R3F', 'Flask', 'Framer Motion', 'GSAP', 'Tailwind CSS'],
  },
  {
    group: 'AI, Vision & Hardware',
    items: ['Speech Recognition', 'Camera / Face Verification', 'Arduino & Tinkercad', 'Spark AR', 'Google Cloud Data Analytics'],
  },
];

export const CAPABILITIES = [
  {
    id: 'fullstack',
    icon: 'Code2',
    title: 'Full-Stack Web Engineering',
    subtitle: 'Modular Frontend & Backend Systems',
    description:
      'Designing responsive, high-contrast interfaces in HTML, CSS, JavaScript, and React backed by structured Python/Flask APIs and clean component architecture.',
    tags: ['React', 'Flask', 'JavaScript', 'REST APIs'],
  },
  {
    id: 'ai-vision',
    icon: 'Cpu',
    title: 'AI, Voice & Computer Vision',
    subtitle: 'Intelligent Assistants & Verification',
    description:
      'Building practical AI workflows—from desktop voice command routers with synonym matching to browser camera face-verification pipelines and prompt engineering.',
    tags: ['Python', 'Voice AI', 'Face Verification', 'GenAI'],
  },
  {
    id: 'iot-robotics',
    icon: 'Bot',
    title: 'IoT, Robotics & Hardware Lab',
    subtitle: 'Sensors, Actuators & Control Logic',
    description:
      'Simulating and programming embedded hardware prototypes in Autodesk Tinkercad, including line-follower robots, PIR motion detectors, and sensor displays.',
    tags: ['Arduino', 'C / Embedded', 'Tinkercad', 'Sensors'],
  },
  {
    id: 'architecture',
    icon: 'Layers',
    title: 'Problem Solving & Data Analytics',
    subtitle: 'Algorithmic & Cloud Foundations',
    description:
      'Applying mathematics, OOP design in Java, memory-conscious C programming, and Google Cloud Data Analytics practices to deliver reliable, maintainable software.',
    tags: ['Java', 'C', 'Google Cloud', 'Mathematics'],
  },
];

export const JOURNEY_TIMELINE = [
  {
    period: 'Present · Undergraduate',
    role: 'B.E. Computer Engineering',
    organization: 'Rajiv Gandhi Institute of Technology',
    side: 'left',
    description:
      'Pursuing Computer Engineering with a core emphasis on software architecture, data structures, mathematics, robotics, and full-stack project execution across C, Java, Python, and modern web technologies.',
    badges: ['Computer Engineering', 'Mathematics', 'Robotics'],
  },
  {
    period: 'May 2026',
    role: 'AI Tools Mastery & Generative AI Mastermind',
    organization: 'Clapingo & Outskill',
    side: 'right',
    description:
      'Completed intensive hands-on workshops focused on prompt engineering, AI workflow automation, and practical generative AI orchestration.',
    badges: ['Clapingo Certified', 'Outskill Mastermind', 'Prompt Engineering'],
  },
  {
    period: 'April 2026',
    role: 'Full-Stack & AI Systems Prototyping',
    organization: 'BE10x · Lily AI · Skiller SmartBank 3D',
    side: 'left',
    description:
      'Engineered Lily AI (Flask + voice command automation) and Skiller SmartBank 3D (virtual banking portal with camera face verification and SmartBot), alongside completing the BE10x AI Tools Workshop.',
    badges: ['Flask', 'SmartBank 3D', 'BE10x Verified'],
  },
  {
    period: 'January 2026',
    role: 'Introduction to Spark AR by Meta',
    organization: 'Simplilearn SkillUP',
    side: 'right',
    description:
      'Explored spatial computing, interactive augmented reality effects, and real-time visual pipeline design through Meta’s Spark AR curriculum.',
    badges: ['Spark AR', 'Meta AR', 'Spatial Design'],
  },
  {
    period: 'December 2025',
    role: 'Google Cloud Career Launchpad — Data Analytics',
    organization: 'Google Cloud Learning Services',
    side: 'left',
    description:
      'Completed all courses and hands-on labs in the Google Cloud Data Analytics track, strengthening cloud data pipelines and analytical modeling skills.',
    badges: ['Google Cloud', 'Data Analytics', 'Cloud Labs'],
  },
  {
    period: 'July 2025',
    role: 'Internet of Things & Robotics',
    organization: 'Adverk · Autodesk Tinkercad',
    side: 'right',
    description:
      'Completed the IoT & Robotics certification and built 12+ interactive Arduino & sensor circuit simulations including line-following robotics and automated sensor controllers.',
    badges: ['IoT & Robotics', 'Arduino', 'Circuit Design'],
  },
];

export const PROJECTS = [
  {
    id: 'lily-ai',
    title: 'Lily AI — Voice & Desktop Command Assistant',
    category: 'AI & Full-Stack',
    tagline: 'Python + Flask intelligent assistant with voice & synonym command routing',
    videoSrc: '/media/project-lily-ai.mp4',
    accent: 'from-cyan-500 to-blue-600',
    metrics: [
      { label: 'Runtime', value: 'Flask :5000' },
      { label: 'Input Modes', value: 'Voice + Text' },
      { label: 'Automation', value: 'OS + Web Apps' },
    ],
    techStack: ['Python', 'Flask', 'Speech Recognition', 'OS Automation', 'HTML/CSS/JS'],
    summary:
      'A local-first intelligent desktop voice assistant powered by a Python Flask backend (web.py) and an animated 3D orb web interface. Accepts both natural text queries and live microphone voice commands.',
    highlights: [
      'Built a synonym-normalization engine mapping varied phrases (e.g., "open my word", "open chrome", "open whatsapp") to native Windows executables and web URLs.',
      'Integrated real-time desktop microphone listening mode alongside instant text command execution at 127.0.0.1:5000.',
      'Designed an interactive glowing gradient orb HUD with live status feedback ("Listening on desktop microphone... Speak now") and terminal logging.',
    ],
    githubUrl: 'https://github.com/Dhiresh3',
  },
  {
    id: 'smartbank-3d',
    title: 'Skiller SmartBank 3D — Virtual Banking Portal',
    category: '3D & FinTech',
    tagline: '3D-styled digital banking platform with face verification, EMI calculator & SmartBot',
    videoSrc: '/media/project-smartbank-3d.mp4',
    accent: 'from-sky-500 to-indigo-600',
    metrics: [
      { label: 'Modules', value: '10 Banking' },
      { label: 'Security', value: 'Face Verify' },
      { label: 'Support', value: 'SmartBot AI' },
    ],
    techStack: ['JavaScript', '3D Particle UI', 'WebRTC Camera API', 'HTML5', 'CSS3'],
    summary:
      'A full-featured virtual banking experience ("SmartBank 3D — Created with passion by Dhiresh") featuring a floating 3D particle login/signup portal, account generation, financial tools, and device camera verification.',
    highlights: [
      'Engineered secure account onboarding with age validation (18+), password confirmation, masked auto-generated account numbers, and one-click copy.',
      'Built a 10-tab banking suite covering Home, Loans & Schemes (Home, Personal, Car, Gold loans + interactive compound interest/EMI calculator), Open Account, Deposit, Withdraw, Check Balance, Passbook, History, Close Account, and Customer Support.',
      'Integrated device camera permission prompts for face-capture verification during sensitive banking flows and an embedded SmartBot conversational support widget.',
    ],
    githubUrl: 'https://github.com/Dhiresh3',
  },
  {
    id: 'tinkercad-iot',
    title: 'IoT & Robotics Circuit Simulation Lab',
    category: 'IoT & Robotics',
    tagline: '12+ Autodesk Tinkercad Arduino robotics, sensor & display builds',
    videoSrc: '/media/project-tinkercad-iot.mp4',
    accent: 'from-teal-500 to-emerald-600',
    metrics: [
      { label: 'Circuits', value: '12+ Designs' },
      { label: 'Platform', value: 'Tinkercad' },
      { label: 'Focus', value: 'Arduino IoT' },
    ],
    techStack: ['Arduino C', 'Autodesk Tinkercad', 'PIR & Temp Sensors', 'DC Motors', 'LCD / 7-Segment'],
    summary:
      'A hardware-software prototyping suite designed on Autodesk Tinkercad demonstrating embedded control logic, robotics locomotion, environmental sensing, and digital display interfacing.',
    highlights: [
      'Designed autonomous and sensor-triggered systems including line_follower_robo, face_system, and PIR motion detection (pir sensor!!).',
      'Built actuator & power circuits (DC with switch, DC MOTOR) alongside analog sensor reads (potentiometer and temp_sensor, photoresistor).',
      'Implemented output & diagnostic modules spanning LCD interfaces, 7-segment displays, LED signal arrays, piezo buzzers, and virtual oscilloscope testing.',
    ],
    githubUrl: 'https://github.com/Dhiresh3',
  },
];

export const PROJECT_CATEGORIES = ['All', 'AI & Full-Stack', '3D & FinTech', 'IoT & Robotics'];

export const CERTIFICATES = [
  {
    id: 'outskill',
    title: 'Generative AI Mastermind',
    issuer: 'Outskill',
    date: '2026',
    credentialId: 'LinkedIn Verified Post',
    image: '/media/cert-outskill.jpeg',
    description: '2-day AI webinar & Generative AI Mastermind led by Vaibhav Sisinty.',
    verifyUrl:
      'https://www.linkedin.com/posts/share-7465788164931117056-oVLI/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFjjn_0BKSZ2dsiVAR8oEv1gGTb-496J53M',
    category: 'Generative AI',
  },
  {
    id: 'clapingo',
    title: 'AI Tools Mastery Workshop',
    issuer: 'Clapingo',
    date: '03 May 2026',
    credentialId: 'E7670C54',
    image: '/media/cert-clapingo.jpeg',
    description:
      'Completed an AI Tools Workshop by Clapingo covering workflow automation, prompt engineering, and modern AI productivity tools.',
    verifyUrl: 'https://clapingo.com/verify-certificate/E7670C54',
    category: 'AI Productivity',
  },
  {
    id: 'be10x',
    title: 'AI Tools & ChatGPT Workshop',
    issuer: 'BE10x',
    date: '19 April 2026',
    credentialId: '0270772f-3809',
    image: '/media/cert-be10x.jpeg',
    description:
      'Successfully completed the BE10x Certification on AI-assisted coding, debugging, data analysis, and workflow acceleration.',
    verifyUrl: 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971238870',
    category: 'AI Engineering',
  },
  {
    id: 'spark-ar',
    title: 'Introduction to Spark AR Course by Meta',
    issuer: 'Simplilearn SkillUP · Meta',
    date: '12 January 2026',
    credentialId: 'Code: 9709692',
    image: '/media/cert-spark-ar.jpeg',
    description: 'Completed Introduction to Spark AR Course by Meta via Simplilearn SkillUP.',
    verifyUrl:
      'https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIyNTAwIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvOTcwOTY5Ml85OTI0Njc1XzE3NjgyMzg5MjA0NzMucG5nIiwidXNlcm5hbWUiOiJESElSRVNIIE1BUkdBSiJ9&utm_source=shared-certificate&utm_medium=app_lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Fcertificates.simplicdn.net%2Fshare%2F9709692_9924675_1768238920473.png&_branch_match_id=1602633573118391837&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1g%2F2cwrMicxJDY5Ksq8rSk1LLSrKzEuPTyrKLy9OLbL1AapJTfHMAwCm2iJtPwAAAA%3D%3D',
    category: 'AR / 3D',
  },
  {
    id: 'google-cloud',
    title: 'Google Cloud Career Launchpad — Data Analytics',
    issuer: 'Google Cloud',
    date: '07 Dec 2025',
    credentialId: 'ID: IiQaHQI7',
    image: '/media/cert-google-cloud.jpeg',
    description:
      'Successfully completed all courses and labs in the Google Cloud Career Launchpad Data Analytics track.',
    verifyUrl:
      'https://www.linkedin.com/posts/activity-7403358034925850624-dH1K?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFjjn_0BKSZ2dsiVAR8oEv1gGTb-496J53M',
    category: 'Cloud & Data',
  },
  {
    id: 'adverk',
    title: 'Internet of Things & Robotics',
    issuer: 'Adverk',
    date: '09 July 2025',
    credentialId: 'Course Completion',
    image: '/media/cert-adverk-iot.jpeg',
    description:
      'Successfully participated in and completed the Internet of Things & Robotics course at Adverk.',
    verifyUrl:
      'https://www.linkedin.com/posts/activity-7349807513262870528-VA8Q?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFjjn_0BKSZ2dsiVAR8oEv1gGTb-496J53M',
    category: 'IoT & Robotics',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    code: '01 // MODULAR_ARCHITECTURE',
    title: 'Clean, Maintainable Codebases',
    statement:
      'Every system is structured around single-responsibility components, explicit state boundaries, and reusable helpers—making code easy to audit, scale, and extend.',
  },
  {
    code: '02 // PRACTICAL_AI_AND_VISION',
    title: 'Human-Centered Intelligence',
    statement:
      'From synonym-aware voice command routing in Lily AI to browser-side camera face verification in SmartBank 3D, AI should reduce friction and solve concrete workflow bottlenecks.',
  },
  {
    code: '03 // HARDWARE_TO_CLOUD',
    title: 'Full-Stack & Systems Mindset',
    statement:
      'Combining low-level C/Arduino sensor reasoning with Python/Flask backends, React/Three.js frontends, and Google Cloud data fundamentals.',
  },
];
