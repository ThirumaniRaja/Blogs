// Content sourced directly from Thirumani Raja's CV. No fabricated details.

export interface ExperienceEntry {
  role: string
  company: string
  duration: string
  highlights: string[]
  technologies: string[]
}

export interface ProjectEntry {
  title: string
  company: string
  description: string
  contribution: string[]
  technologies: string[]
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface EducationEntry {
  degree: string
  institution: string
  duration: string
  score: string
}

export interface CertificationEntry {
  title: string
  issuer: string
  duration: string
  issuedDate: string
}

export const profile = {
  name: 'Thirumani Raja',
  designation: 'Software Architect | Technical Lead',
  headline: 'Engineering scalable full stack platforms with Java, Spring Boot & React',
  location: 'Mumbai, India',
  email: 'thirumaniraja143@gmail.com',
  phone: '+91 8286873929',
  summary:
    'Senior Software Developer with 9+ years of experience in front-end and full-stack development, specializing in Angular, React, Node.js, Java and PostgreSQL. Proven expertise in delivering scalable solutions, leading teams, and optimizing workflows to enhance performance and user experience.',
  resumeFile: '/Thirumani_Raja_Resume.pdf',
  coreStrengths: ['Team Leadership', 'Agile Methodologies', 'Problem-Solving', 'Fast Learner'],
  heroStats: [
    { label: 'Years of Experience', value: '9+' },
    { label: 'Companies', value: '5' },
    { label: 'Current Role', value: 'Tech Lead' },
    { label: 'Focus', value: 'Full Stack' },
  ],
}

export const aboutPoints = [
  {
    title: 'Full Stack Development',
    description:
      'Eight years of hands-on experience building front-end and full-stack applications across Angular, React, Node.js, Java with Spring Boot, and PostgreSQL.',
  },
  {
    title: 'Architecture & Problem-Solving',
    description:
      'Deeply involved in architecture design and hands-on development, building scalable APIs, designing efficient data models, and implementing complex business logic across the stack.',
  },
  {
    title: 'Technical Ownership & Leadership',
    description:
      'Led and mentored development teams, ensuring timely delivery of high-quality solutions, while collaborating with business and product teams to translate requirements into end-to-end software solutions.',
  },
  {
    title: 'Codebase Optimization',
    description:
      'Proficient in optimizing codebases to reduce errors significantly and enhance scalability for improved system performance.',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend Development',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'Node.js', 'Express.js', 'Apache Kafka'],
  },
  {
    category: 'Frontend Development',
    skills: ['React', 'Redux', 'Axios', 'Angular', 'RxJS', 'NgRx Store', 'TypeScript', 'JavaScript', 'HTML5', 'CSS'],
  },
  {
    category: 'Database',
    skills: ['PostgreSQL', 'MySQL'],
  },
  {
    category: 'Architecture & System Design',
    skills: [
      'Scalable System Design',
      'Scalable API Design',
      'Event-Driven Architecture',
      'Data Modeling',
      'Complex Business Logic',
    ],
  },
  {
    category: 'DevOps & Cloud',
    skills: ['AWS S3', 'AWS CloudWatch', 'AWS Lambda', 'Git', 'Bitbucket'],
  },
  {
    category: 'Tools & Technologies',
    skills: ['Git', 'Confluence', 'GitHub Copilot', 'NX Framework'],
  },
]

export const experience: ExperienceEntry[] = [
  {
    role: 'Assistant Manager - Information Technology',
    company: 'Mahindra Teqo',
    duration: 'April 2025 – Present',
    highlights: [
      'Managing end-to-end full stack development for 4–5 products, working across frontend and backend technologies while contributing to scalable system design and delivery.',
      'Actively involved in architecture design and hands-on development, building scalable APIs, designing efficient data models, and implementing complex business logic across the stack.',
      'Collaborate with business and product teams through regular brainstorming sessions to gather requirements and translate them into end-to-end software solutions.',
      'Ensure seamless coordination between cross-functional teams while driving continuous improvements in development workflows and UI/UX quality.',
    ],
    technologies: ['Angular', 'RxJS', 'Store', 'React', 'Axios', 'Redux', 'TypeScript', 'Node.js', 'Java', 'Spring Boot', 'Kafka', 'PostgreSQL'],
  },
  {
    role: 'Development Team Lead',
    company: 'IBM',
    duration: 'Sep 2022 – April 2025',
    highlights: [
      "Spearheaded development for Nippon India Mutual Fund's platform, catering to investors and distributors.",
      'Led and mentored a team, ensuring timely delivery of high-quality solutions.',
      'Worked on backend services using Node.js and Express.js.',
      'Optimized front-end performance focusing on scalability and developed reusable components in Angular 12.',
    ],
    technologies: ['Angular 12', 'Node.js', 'Express.js', 'AWS CloudWatch', 'AWS Lambda', 'MySQL'],
  },
  {
    role: 'Senior Software Developer',
    company: 'TataClassEdge',
    duration: 'Jul 2020 – Sep 2022',
    highlights: [
      'Designed and developed e-learning solutions for CBSE and state boards.',
      'Collaborated on Agile projects and delegated tasks to vendors.',
      'Delivered robust front-end solutions using Angular 9–12 and TypeScript.',
    ],
    technologies: ['Angular', 'NX Framework', 'SCSS', 'TypeScript'],
  },
  {
    role: 'Senior Software Developer',
    company: 'Xportify Technologies',
    duration: 'Jul 2019 – Feb 2020',
    highlights: ['Delivered client-focused solutions, including data cleansing and transformation tools.'],
    technologies: ['Angular', 'HTML5', 'JavaScript'],
  },
  {
    role: 'Software Developer',
    company: 'Balaji Software',
    duration: 'May 2018 – Jul 2019',
    highlights: ['Designed dynamic e-commerce websites and hybrid mobile apps.'],
    technologies: ['Ionic', 'Cordova', 'Angular'],
  },
]

export const projects: ProjectEntry[] = [
  {
    title: 'Multi-Product Full Stack Platform',
    company: 'Mahindra Teqo',
    description:
      'End-to-end full stack development across 4–5 concurrent products, spanning frontend and backend technologies with a focus on scalable system design.',
    contribution: [
      'Architecture design and hands-on development of scalable APIs and efficient data models.',
      'Implementation of complex business logic across the full stack.',
      'Cross-functional coordination to continuously improve development workflows and UI/UX quality.',
    ],
    technologies: ['Angular', 'React', 'TypeScript', 'Node.js', 'Java', 'Spring Boot', 'Kafka', 'PostgreSQL'],
  },
  {
    title: "Nippon India Mutual Fund Investor & Distributor Platform",
    company: 'IBM',
    description:
      "Platform spearheaded for one of India's leading mutual fund houses, serving both investors and distributors.",
    contribution: [
      'Led and mentored the development team for timely, high-quality delivery.',
      'Built backend services using Node.js and Express.js.',
      'Optimized front-end performance and developed reusable components in Angular 12.',
    ],
    technologies: ['Angular 12', 'Node.js', 'Express.js', 'AWS CloudWatch', 'AWS Lambda', 'MySQL'],
  },
  {
    title: 'CBSE & State Board E-Learning Platform',
    company: 'TataClassEdge',
    description: 'E-learning solutions designed and developed for CBSE and state education boards.',
    contribution: [
      'Delivered robust front-end solutions using Angular 9–12 and TypeScript.',
      'Collaborated on Agile projects, delegating tasks to vendor teams.',
    ],
    technologies: ['Angular', 'NX Framework', 'SCSS', 'TypeScript'],
  },
  {
    title: 'Data Cleansing & Transformation Tools',
    company: 'Xportify Technologies',
    description: 'Client-focused tools built to streamline data cleansing and transformation workflows.',
    contribution: ['Delivered client-focused solutions end-to-end as part of the development team.'],
    technologies: ['Angular', 'HTML5', 'JavaScript'],
  },
]

export const education: EducationEntry[] = [
  {
    degree: 'MIM',
    institution: 'M.E.T, Mumbai University',
    duration: '2018 – 2021',
    score: '64.22%',
  },
  {
    degree: 'B.Sc. IT',
    institution: 'S.I.W.S College, Mumbai University',
    duration: '2013 – 2016',
    score: '63.22%',
  },
]

export const certifications: CertificationEntry[] = [
  {
    title: 'Professional Certificate in AI Software Development',
    issuer: 'GUVI HCL · IITM Pravartak & MongoDB',
    duration: '9 Months',
    issuedDate: 'August 2026',
  },
]
